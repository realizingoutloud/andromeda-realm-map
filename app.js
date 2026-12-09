(function () {
  const config = window.MAP_CONFIG;
  const MAP_SIZE = config.mapSize || 2048;
  const MIN_SCALE = config.minScale || 0.2;
  const MAX_SCALE = config.maxScale || 5;
  const REGION_FADE_SCALE = config.regionFadeScale || 2.2;
  const LOCAL_MIN_SCALE = config.localMinScale != null ? config.localMinScale : 2.0;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const DEV_STORAGE_KEY = 'andromeda_map_dev_mode';

  const cal = Object.assign({
    scale: 1,
    originX: MAP_SIZE / 2,
    originY: null,
    originZ: MAP_SIZE / 2,
    skewX: 0,
    skewZ: 0
  }, config.coordCalibration || {});
  const originZ = cal.originZ != null ? cal.originZ : (cal.originY != null ? cal.originY : MAP_SIZE / 2);

  const spriteSvg = document.getElementById('svg-sprite');
  const viewport = document.getElementById('viewport');
  const stage = document.getElementById('map-stage');
  const controls = document.getElementById('controls');
  const menuToggle = document.getElementById('menu-toggle');
  const layerGroupsContainer = document.getElementById('layer-groups');
  const waypointListContainer = document.getElementById('waypoint-list');
  const compass = document.getElementById('compass');
  const coordToast = document.getElementById('coord-toast');

  // Dev Mode controls
  const devModeToggle = document.getElementById('dev-mode-toggle');
  const devToolsMenu = document.getElementById('dev-tools-menu');

  // Marker Creator controls
  const creatorPanel = document.getElementById('marker-creator');
  const openCreatorBtn = document.getElementById('open-creator-btn');
  const closeCreatorBtn = document.getElementById('close-creator-btn');
  const markerForm = document.getElementById('marker-form');
  const poiLabelInput = document.getElementById('poi-label');
  const poiWorldXInput = document.getElementById('poi-world-x');
  const poiWorldZInput = document.getElementById('poi-world-z');
  const poiWorldYInput = document.getElementById('poi-world-y');
  const pickOnMapBtn = document.getElementById('pick-on-map-btn');
  const pickStatus = document.getElementById('pick-status');
  const poiTierSelect = document.getElementById('poi-tier');
  const poiIconSelect = document.getElementById('poi-icon');
  const poiOwnerSelect = document.getElementById('poi-owner');
  const poiJumpToInput = document.getElementById('poi-jump-to');
  const poiNoteInput = document.getElementById('poi-note');
  const copySnippetBtn = document.getElementById('copy-snippet-btn');
  const snippetOutput = document.getElementById('poi-snippet-output');

  // Rail Tracer controls
  const tracerPanel = document.getElementById('rail-tracer');
  const openTracerBtn = document.getElementById('open-tracer-btn');
  const closeTracerBtn = document.getElementById('close-tracer-btn');
  const railForm = document.getElementById('rail-form');
  const railNameInput = document.getElementById('rail-name');
  const railStatusSelect = document.getElementById('rail-status');
  const railColorDisplay = document.getElementById('rail-color-display');
  const woolSwatchesContainer = document.getElementById('wool-swatches');
  const traceToggleBtn = document.getElementById('trace-toggle-btn');
  const traceUndoBtn = document.getElementById('trace-undo-btn');
  const traceClearBtn = document.getElementById('trace-clear-btn');
  const traceSnapOctoInput = document.getElementById('trace-snap-octo');
  const traceElbowFlipInput = document.getElementById('trace-elbow-flip');
  const traceStatus = document.getElementById('trace-status');
  const railNoteInput = document.getElementById('rail-note');
  const copyRailSnippetBtn = document.getElementById('copy-rail-snippet-btn');
  const railSnippetOutput = document.getElementById('rail-snippet-output');

  stage.style.width = `${MAP_SIZE}px`;
  stage.style.height = `${MAP_SIZE}px`;

  // Floating tooltip for clicked rail lines
  const railTooltip = document.createElement('div');
  railTooltip.id = 'rail-tooltip';
  railTooltip.className = 'hidden';
  document.body.appendChild(railTooltip);

  let scale = 1;
  let panX = 0;
  let panY = 0;
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let lastPinchDist = 0;
  let wheelTimer = null;
  let toastTimer = null;
  let isPickingCoords = false;
  let isTracingRail = false;
  let tracedPoints = [];
  let hoverMapPoint = null;
  let selectedWool = (config.woolColors && config.woolColors[6]) || { id: 'orange', label: 'Orange', hex: '#F07613' };
  let previewSvg = null;

  // Translate in-game (x, z, optional y altitude) -> stage pixels (pxX, pxY)
  function worldToMap(worldX, worldZ, worldY = null) {
    const pxX = cal.originX + worldX * cal.scale + worldZ * (cal.skewX || 0);
    const pxY = originZ + worldZ * cal.scale + worldX * (cal.skewZ || 0);
    return {
      x: Math.round(pxX * 10) / 10,
      y: Math.round(pxY * 10) / 10,
      altitude: worldY != null && worldY !== '' ? Number(worldY) : null
    };
  }

  function mapToWorld(pxX, pxY) {
    const worldX = Math.round((pxX - cal.originX) / cal.scale);
    const worldZ = Math.round((pxY - originZ) / cal.scale);
    return { x: worldX, z: worldZ };
  }

  function getPoiCoords(poi) {
    if (poi.world && typeof poi.world.x === 'number' && typeof poi.world.z === 'number') {
      const alt = poi.world.y != null ? poi.world.y : (poi.y != null ? poi.y : null);
      const translated = worldToMap(poi.world.x, poi.world.z, alt);
      return {
        x: translated.x,
        y: translated.y,
        worldX: poi.world.x,
        worldZ: poi.world.z,
        altitude: translated.altitude
      };
    }
    const fallbackWorld = mapToWorld(poi.x || 0, poi.y || 0);
    return {
      x: poi.x || 0,
      y: poi.y || 0,
      worldX: fallbackWorld.x,
      worldZ: fallbackWorld.z,
      altitude: poi.altitude != null ? poi.altitude : null
    };
  }

  function getPointWorld(pt) {
    if (pt.poiId) {
      const match = (config.pois || []).find(p => p.id === pt.poiId);
      if (match) {
        const c = getPoiCoords(match);
        return { x: c.worldX, z: c.worldZ };
      }
    }
    if (pt.world) return { x: pt.world.x, z: pt.world.z };
    return mapToWorld(pt.x || 0, pt.y || 0);
  }

  // Snap target world {x, z} to the nearest 45-degree ray from origin world {x, z}
  function snapWorldOctilinear(originWorld, targetWorld) {
    const dx = targetWorld.x - originWorld.x;
    const dz = targetWorld.z - originWorld.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 1) return { x: targetWorld.x, z: targetWorld.z };

    const angle = Math.atan2(dz, dx);
    const stepIndex = Math.round(angle / (Math.PI / 4));
    const snappedAngle = stepIndex * (Math.PI / 4);
    const cos = Math.cos(snappedAngle);
    const sin = Math.sin(snappedAngle);

    const proj = dx * cos + dz * sin;
    const isDiagonal = Math.abs(stepIndex) % 2 === 1;

    if (isDiagonal) {
      const step = Math.round(proj / Math.SQRT2);
      return {
        x: Math.round(originWorld.x + Math.sign(cos) * Math.abs(step)),
        z: Math.round(originWorld.z + Math.sign(sin) * Math.abs(step))
      };
    }

    return {
      x: Math.round(originWorld.x + cos * proj),
      z: Math.round(originWorld.z + sin * proj)
    };
  }

  // Compute an octilinear 45° + 90° bend point between two world coordinates
  function computeOctilinearElbow(a, b, flip = false) {
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const adx = Math.abs(dx);
    const adz = Math.abs(dz);

    // Already purely cardinal (0°/90°) or purely 45° diagonal
    if (adx === 0 || adz === 0 || adx === adz) return null;

    const diag = Math.min(adx, adz);
    const sx = Math.sign(dx);
    const sz = Math.sign(dz);

    if (!flip) {
      // 45° diagonal leg first from A, then cardinal leg into B
      return { x: a.x + sx * diag, z: a.z + sz * diag };
    }
    // Cardinal leg first from A, then 45° diagonal leg into B
    return { x: b.x - sx * diag, z: b.z - sz * diag };
  }

  function resolveRailPoint(pt) {
    if (pt.poiId) {
      const match = (config.pois || []).find(p => p.id === pt.poiId);
      if (match) {
        const c = getPoiCoords(match);
        return { x: c.x, y: c.y, label: (match.label || '').trim() || match.id };
      }
    }
    if (pt.world && typeof pt.world.x === 'number' && typeof pt.world.z === 'number') {
      const c = worldToMap(pt.world.x, pt.world.z);
      return { x: c.x, y: c.y, label: `(${pt.world.x}, ${pt.world.z})` };
    }
    return { x: pt.x || 0, y: pt.y || 0, label: '' };
  }

  function setInteracting(active) {
    stage.classList.toggle('is-interacting', active);
  }

  function updateZoomTierVisibility() {
    const fadeRegions = scale >= REGION_FADE_SCALE;
    document.querySelectorAll('.poi-marker.poi-region').forEach(marker => {
      marker.classList.toggle('zoom-faded', fadeRegions);
    });

    const hideLocal = scale < LOCAL_MIN_SCALE;
    document.querySelectorAll('.poi-marker.poi-local').forEach(marker => {
      marker.classList.toggle('zoom-hidden', hideLocal);
    });
  }

  function updateTransform() {
    stage.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
    document.documentElement.style.setProperty('--map-scale', scale);
    updateZoomTierVisibility();
    hideRailTooltip();
  }

  function showToast(message) {
    coordToast.textContent = message;
    coordToast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => coordToast.classList.add('hidden'), 2600);
  }

  function hideRailTooltip() {
    railTooltip.classList.add('hidden');
    document.querySelectorAll('.rail-group.active').forEach(g => g.classList.remove('active'));
  }

  // Build shared <symbol> definitions from config.icons
  function buildIconSprite() {
    const icons = config.icons || {};
    Object.entries(icons).forEach(([key, innerMarkup]) => {
      const symbol = document.createElementNS(SVG_NS, 'symbol');
      symbol.setAttribute('id', `icon-${key}`);
      symbol.setAttribute('viewBox', '0 0 24 24');
      symbol.innerHTML = innerMarkup;
      spriteSvg.appendChild(symbol);
    });
  }

  function createImageLayer(layer) {
    const img = document.createElement('img');
    img.src = layer.src;
    img.id = layer.id;
    img.alt = layer.alt || layer.label || layer.id;
    img.className = 'map-layer';
    if (layer.visible === false) img.classList.add('hidden');
    return img;
  }

  function buildPathData(resolvedPoints) {
    if (!resolvedPoints.length) return '';
    return resolvedPoints
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
      .join(' ');
  }

  function createRailGroupElement(rail) {
    const resolved = (rail.points || []).map(resolveRailPoint);
    if (resolved.length < 2) return null;

    const d = buildPathData(resolved);
    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('class', 'rail-group');
    g.dataset.railId = rail.id;

    const casing = document.createElementNS(SVG_NS, 'path');
    casing.setAttribute('class', 'rail-casing');
    casing.setAttribute('d', d);

    const core = document.createElementNS(SVG_NS, 'path');
    core.setAttribute('class', 'rail-core');
    core.setAttribute('d', d);
    core.setAttribute('stroke', rail.color || '#F07613');

    const hit = document.createElementNS(SVG_NS, 'path');
    hit.setAttribute('class', 'rail-hit');
    hit.setAttribute('d', d);

    hit.addEventListener('click', e => {
      if (isTracingRail || isPickingCoords) return;
      e.stopPropagation();
      document.querySelectorAll('.poi-marker.active').forEach(el => el.classList.remove('active'));
      const wasActive = g.classList.contains('active');
      hideRailTooltip();
      if (!wasActive) {
        g.classList.add('active');
        const stops = resolved.map(r => r.label).filter(Boolean).join(' → ');
        railTooltip.innerHTML = `
          <div class="poi-tooltip-title">${rail.name || rail.id}</div>
          <div class="poi-tooltip-meta">${stops || `${resolved.length} waypoints`}</div>
          ${rail.note ? `<div class="poi-tooltip-note">${rail.note}</div>` : ''}
        `;
        railTooltip.style.left = `${e.clientX}px`;
        railTooltip.style.top = `${e.clientY}px`;
        railTooltip.classList.remove('hidden');
      }
    });

    g.append(casing, core, hit);
    return g;
  }

  function createRailLayer(layer) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.id = layer.id;
    svg.setAttribute('class', 'rail-layer');
    svg.setAttribute('viewBox', `0 0 ${MAP_SIZE} ${MAP_SIZE}`);
    svg.dataset.status = layer.status || 'current';
    if (layer.visible === false) svg.classList.add('hidden');

    const matchingRails = (config.rails || []).filter(r => (r.status || 'current') === layer.status);
    matchingRails.forEach(rail => {
      const groupEl = createRailGroupElement(rail);
      if (groupEl) svg.appendChild(groupEl);
    });

    return svg;
  }

  function ensurePreviewSvg() {
    if (!previewSvg) {
      previewSvg = document.createElementNS(SVG_NS, 'svg');
      previewSvg.id = 'rail-preview-layer';
      previewSvg.setAttribute('class', 'rail-layer');
      previewSvg.setAttribute('viewBox', `0 0 ${MAP_SIZE} ${MAP_SIZE}`);
      stage.appendChild(previewSvg);
    }
    return previewSvg;
  }

  function renderTracePreview() {
    const svg = ensurePreviewSvg();
    svg.innerHTML = '';
    if (!tracedPoints.length) return;

    const resolved = tracedPoints.map(resolveRailPoint);
    if (isTracingRail && hoverMapPoint && resolved.length >= 1) {
      resolved.push(hoverMapPoint);
    }

    if (resolved.length >= 2) {
      const d = buildPathData(resolved);
      const casing = document.createElementNS(SVG_NS, 'path');
      casing.setAttribute('class', 'rail-casing');
      casing.setAttribute('d', d);

      const core = document.createElementNS(SVG_NS, 'path');
      core.setAttribute('class', 'rail-core');
      core.setAttribute('d', d);
      core.setAttribute('stroke', selectedWool.hex);
      core.setAttribute('stroke-dasharray', '6 4');
      svg.append(casing, core);
    }

    const nodeCount = (isTracingRail && hoverMapPoint) ? resolved.length - 1 : resolved.length;
    for (let i = 0; i < nodeCount; i++) {
      const pt = resolved[i];
      const circle = document.createElementNS(SVG_NS, 'circle');
      circle.setAttribute('class', 'rail-preview-node');
      circle.setAttribute('cx', pt.x);
      circle.setAttribute('cy', pt.y);
      circle.setAttribute('r', '4');
      svg.appendChild(circle);
    }
  }

  function resolvePoiColor(poi) {
    if (poi.owner && config.colors && config.colors[poi.owner]) {
      return config.colors[poi.owner];
    }
    if (poi.color) {
      return poi.color;
    }
    return null;
  }

  function createPoiMarker(poi) {
    const coords = getPoiCoords(poi);
    const marker = document.createElement('div');
    marker.className = `poi-marker poi-${poi.tier || 'minor'}`;
    marker.style.left = `${coords.x}px`;
    marker.style.top = `${coords.y}px`;
    marker.dataset.poiId = poi.id;

    const resolvedColor = resolvePoiColor(poi);
    if (resolvedColor) {
      marker.style.color = resolvedColor;
    }

    const iconWrap = document.createElement('div');
    iconWrap.className = 'poi-icon-wrap';

    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'poi-icon');
    svg.setAttribute('aria-hidden', 'true');

    const use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', `#icon-${poi.icon || 'landmark'}`);
    svg.appendChild(use);
    iconWrap.appendChild(svg);

    const trimmedLabel = (poi.label || '').trim();
    const altText = coords.altitude != null ? ` · Y ${coords.altitude}` : '';
    const metaLine = `Game (${coords.worldX}, ${coords.worldZ}${altText}) · Map (${coords.x}, ${coords.y})`;

    const tooltip = document.createElement('div');
    tooltip.className = 'poi-tooltip';
    tooltip.innerHTML = `
      <div class="poi-tooltip-title">${trimmedLabel || poi.id}</div>
      <div class="poi-tooltip-meta">${metaLine}</div>
      ${poi.note ? `<div class="poi-tooltip-note">${poi.note}</div>` : ''}
    `;

    marker.append(tooltip, iconWrap);

    if (trimmedLabel) {
      const label = document.createElement('span');
      label.className = 'poi-label';
      label.textContent = trimmedLabel;
      marker.appendChild(label);
    }

    marker.addEventListener('click', e => {
      if (isTracingRail) {
        e.stopPropagation();
        addTracedPoint({ poiId: poi.id }, e.shiftKey);
        return;
      }
      e.stopPropagation();
      hideRailTooltip();
      const wasActive = marker.classList.contains('active');
      document.querySelectorAll('.poi-marker.active').forEach(el => el.classList.remove('active'));
      if (!wasActive) marker.classList.add('active');
    });

    return marker;
  }

  function createPoiLayer(layer) {
    const container = document.createElement('div');
    container.id = layer.id;
    container.className = 'poi-layer';
    if (layer.visible === false) container.classList.add('hidden');

    const matchingPois = (config.pois || []).filter(p => (p.tier || 'minor') === layer.tier);
    matchingPois.forEach(poi => {
      container.appendChild(createPoiMarker(poi));
    });

    return container;
  }

  function addJumpToButton(poi) {
    if (!poi.jumpTo) return;
    const coords = getPoiCoords(poi);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = (poi.label || '').trim() || poi.id;
    btn.addEventListener('click', () => {
      focusPoint(coords.x, coords.y, poi.jumpScale || 3);
      document.querySelectorAll('.poi-marker.active').forEach(el => el.classList.remove('active'));
      const marker = document.querySelector(`.poi-marker[data-poi-id="${poi.id}"]`);
      if (marker) marker.classList.add('active');
    });
    waypointListContainer.appendChild(btn);
  }

  function appendPoiToMap(poi) {
    config.pois = config.pois || [];
    config.pois.push(poi);
    const tier = poi.tier || 'minor';
    const layerEl = document.getElementById(`layer-landmarks-${tier}`);
    if (layerEl) {
      layerEl.appendChild(createPoiMarker(poi));
    }
    addJumpToButton(poi);
    updateZoomTierVisibility();
  }

  function appendRailToMap(rail) {
    config.rails = config.rails || [];
    config.rails.push(rail);
    const status = rail.status || 'current';
    const layerId = status === 'current' ? 'layer-rails' : `layer-rails-${status}`;
    const svgLayer = document.getElementById(layerId);
    if (svgLayer) {
      const groupEl = createRailGroupElement(rail);
      if (groupEl) svgLayer.appendChild(groupEl);
      svgLayer.classList.remove('hidden');
      const cb = document.querySelector(`.layer-cb[data-target="${layerId}"]`);
      if (cb && !cb.checked) {
        cb.checked = true;
        cb.dispatchEvent(new Event('change'));
      }
    }
  }

  function renderMapAndControls() {
    if (config.baseLayer) {
      stage.appendChild(createImageLayer({ ...config.baseLayer, visible: true }));
    }

    config.layerGroups.forEach(group => {
      const groupEl = document.createElement('div');
      groupEl.className = `layer-group${group.collapsed ? ' collapsed' : ''}`;
      groupEl.dataset.group = group.id;

      const headerEl = document.createElement('div');
      headerEl.className = 'group-header';

      const masterLabel = document.createElement('label');
      masterLabel.className = 'group-master';

      const groupCb = document.createElement('input');
      groupCb.type = 'checkbox';
      groupCb.className = 'group-toggle';

      masterLabel.append(groupCb, document.createTextNode(` ${group.label}`));

      const collapseBtn = document.createElement('button');
      collapseBtn.type = 'button';
      collapseBtn.className = 'collapse-btn';
      collapseBtn.setAttribute('aria-label', `Toggle ${group.label} group`);
      collapseBtn.title = 'Expand/Collapse';
      collapseBtn.textContent = '▾';

      headerEl.append(masterLabel, collapseBtn);

      const childrenEl = document.createElement('div');
      childrenEl.className = 'group-children';

      const childCbs = [];

      group.layers.forEach(layer => {
        let stageLayer;
        if (layer.type === 'poi') {
          stageLayer = createPoiLayer(layer);
        } else if (layer.type === 'rail') {
          stageLayer = createRailLayer(layer);
        } else {
          stageLayer = createImageLayer(layer);
        }
        stage.appendChild(stageLayer);

        const rowLabel = document.createElement('label');
        rowLabel.className = 'toggle-row';

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'layer-cb';
        cb.dataset.target = layer.id;
        cb.checked = layer.visible !== false;

        rowLabel.append(cb, document.createTextNode(` ${layer.label}`));
        childrenEl.appendChild(rowLabel);
        childCbs.push(cb);

        cb.addEventListener('change', () => {
          const targetEl = document.getElementById(layer.id);
          if (targetEl) targetEl.classList.toggle('hidden', !cb.checked);
          syncGroupState(groupCb, childCbs);
        });
      });

      groupCb.addEventListener('change', () => {
        childCbs.forEach(cb => {
          cb.checked = groupCb.checked;
          const targetEl = document.getElementById(cb.dataset.target);
          if (targetEl) targetEl.classList.toggle('hidden', !cb.checked);
        });
        groupCb.indeterminate = false;
      });

      collapseBtn.addEventListener('click', () => {
        groupEl.classList.toggle('collapsed');
      });

      syncGroupState(groupCb, childCbs);
      groupEl.append(headerEl, childrenEl);
      layerGroupsContainer.appendChild(groupEl);
    });

    (config.pois || [])
      .filter(poi => poi.jumpTo)
      .forEach(addJumpToButton);
  }

  function setTracingMode(active) {
    isTracingRail = active;
    if (active) {
      isPickingCoords = false;
      pickStatus.textContent = '';
    } else {
      hoverMapPoint = null;
      renderTracePreview();
    }
    viewport.classList.toggle('picking-coords', isTracingRail || isPickingCoords);
    traceToggleBtn.classList.toggle('is-active', isTracingRail);
    traceToggleBtn.textContent = isTracingRail ? 'Stop Tracing' : 'Start Tracing';
    traceStatus.textContent = isTracingRail
      ? `Tracing (${tracedPoints.length} pts) — Shift+click for free angle`
      : `${tracedPoints.length} point${tracedPoints.length === 1 ? '' : 's'} recorded.`;
  }

  function addTracedPoint(pointObj, bypassSnap = false) {
    const snapEnabled = (!traceSnapOctoInput || traceSnapOctoInput.checked) && !bypassSnap;

    if (snapEnabled && tracedPoints.length > 0) {
      const prevWorld = getPointWorld(tracedPoints[tracedPoints.length - 1]);

      if (pointObj.poiId) {
        const stationWorld = getPointWorld(pointObj);
        const flip = !!(traceElbowFlipInput && traceElbowFlipInput.checked);
        const elbow = computeOctilinearElbow(prevWorld, stationWorld, flip);
        if (elbow) {
          tracedPoints.push({ world: elbow });
        }
      } else if (pointObj.world) {
        pointObj = { world: snapWorldOctilinear(prevWorld, pointObj.world) };
      }
    }

    tracedPoints.push(pointObj);
    hoverMapPoint = null;
    renderTracePreview();
    railSnippetOutput.value = formatRailSnippet(buildRailFromForm());
    traceStatus.textContent = `Tracing (${tracedPoints.length} pts) — Shift+click for free angle`;
  }

  function buildRailFromForm() {
    const name = railNameInput.value.trim() || 'New Rail Line';
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || `rail-${Date.now()}`;
    return {
      id: slug,
      name,
      status: railStatusSelect.value || 'current',
      color: selectedWool.hex,
      note: railNoteInput.value.trim(),
      points: tracedPoints.slice()
    };
  }

  function formatRailSnippet(rail) {
    const ptsLines = rail.points.map(pt => {
      if (pt.poiId) return `      { poiId: '${pt.poiId}' }`;
      return `      { world: { x: ${pt.world.x}, z: ${pt.world.z} } }`;
    }).join(',\n');

    return [
      `  {`,
      `    id: '${rail.id}',`,
      `    name: '${rail.name.replace(/'/g, "\\'")}',`,
      `    status: '${rail.status}',`,
      `    color: '${rail.color}', // ${selectedWool.label} Wool`,
      `    note: '${rail.note.replace(/'/g, "\\'")}',`,
      `    points: [`,
      ptsLines,
      `    ]`,
      `  },`
    ].join('\n');
  }

  function initDevTools() {
    const urlDev = new URLSearchParams(window.location.search).get('dev') === '1';
    const savedDev = localStorage.getItem(DEV_STORAGE_KEY) === 'true';
    const initialDev = urlDev || savedDev;

    function applyDevMode(enabled) {
      devModeToggle.checked = enabled;
      devToolsMenu.classList.toggle('hidden', !enabled);
      localStorage.setItem(DEV_STORAGE_KEY, String(enabled));
      if (!enabled) {
        isPickingCoords = false;
        setTracingMode(false);
        viewport.classList.remove('picking-coords');
        creatorPanel.classList.add('hidden');
        tracerPanel.classList.add('hidden');
      }
    }

    devModeToggle.addEventListener('change', () => {
      applyDevMode(devModeToggle.checked);
    });

    applyDevMode(initialDev);

    // Populate Marker Creator dropdowns
    Object.keys(config.icons || {}).forEach(iconKey => {
      const opt = document.createElement('option');
      opt.value = iconKey;
      opt.textContent = iconKey;
      if (iconKey === 'landmark') opt.selected = true;
      poiIconSelect.appendChild(opt);
    });

    const noneOpt = document.createElement('option');
    noneOpt.value = '';
    noneOpt.textContent = '(Tier default)';
    poiOwnerSelect.appendChild(noneOpt);

    Object.keys(config.colors || {}).forEach(ownerKey => {
      const opt = document.createElement('option');
      opt.value = ownerKey;
      opt.textContent = ownerKey;
      poiOwnerSelect.appendChild(opt);
    });

    openCreatorBtn.addEventListener('click', () => {
      tracerPanel.classList.add('hidden');
      setTracingMode(false);
      creatorPanel.classList.remove('hidden');
      if (window.innerWidth <= 680) setMenuOpen(false);
    });

    closeCreatorBtn.addEventListener('click', () => {
      isPickingCoords = false;
      viewport.classList.remove('picking-coords');
      pickStatus.textContent = '';
      creatorPanel.classList.add('hidden');
    });

    pickOnMapBtn.addEventListener('click', () => {
      isPickingCoords = !isPickingCoords;
      if (isPickingCoords) setTracingMode(false);
      viewport.classList.toggle('picking-coords', isPickingCoords);
      pickStatus.textContent = isPickingCoords ? 'Click map...' : '';
    });

    function buildPoiFromForm() {
      const label = poiLabelInput.value.trim();
      const slug = (label || `poi-${Date.now()}`)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || `poi-${Date.now()}`;

      const worldX = Number(poiWorldXInput.value || 0);
      const worldZ = Number(poiWorldZInput.value || 0);
      const rawY = poiWorldYInput.value.trim();
      const worldY = rawY !== '' ? Number(rawY) : null;
      const tier = poiTierSelect.value;
      const icon = poiIconSelect.value || 'landmark';
      const owner = poiOwnerSelect.value;
      const jumpTo = poiJumpToInput.checked;
      const note = poiNoteInput.value.trim();

      return {
        id: slug,
        label,
        world: worldY != null ? { x: worldX, z: worldZ, y: worldY } : { x: worldX, z: worldZ },
        icon,
        ...(owner ? { owner } : {}),
        tier,
        jumpTo,
        jumpScale: tier === 'region' ? 3 : 4,
        note
      };
    }

    function formatPoiSnippet(poi) {
      const worldStr = poi.world.y != null
        ? `{ x: ${poi.world.x}, z: ${poi.world.z}, y: ${poi.world.y} }`
        : `{ x: ${poi.world.x}, z: ${poi.world.z} }`;
      const lines = [
        `  {`,
        `    id: '${poi.id}',`,
        `    label: '${poi.label.replace(/'/g, "\\'")}',`,
        `    world: ${worldStr},`,
        `    icon: '${poi.icon}',`
      ];
      if (poi.owner) lines.push(`    owner: '${poi.owner}',`);
      lines.push(`    tier: '${poi.tier}',`);
      lines.push(`    jumpTo: ${poi.jumpTo},`);
      lines.push(`    jumpScale: ${poi.jumpScale},`);
      lines.push(`    note: '${poi.note.replace(/'/g, "\\'")}'`);
      lines.push(`  },`);
      return lines.join('\n');
    }

    markerForm.addEventListener('submit', e => {
      e.preventDefault();
      const poi = buildPoiFromForm();
      appendPoiToMap(poi);
      snippetOutput.value = formatPoiSnippet(poi);
      showToast(`Added "${poi.label || poi.id}" to map`);
    });

    copySnippetBtn.addEventListener('click', () => {
      const text = formatPoiSnippet(buildPoiFromForm());
      snippetOutput.value = text;
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
      showToast('Copied POI config snippet');
    });

    // Populate 16 Minecraft Wool Color Swatches
    (config.woolColors || []).forEach(wool => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wool-swatch';
      btn.style.backgroundColor = wool.hex;
      btn.title = `${wool.label} (${wool.hex})`;
      btn.setAttribute('aria-label', `${wool.label} wool`);
      if (wool.id === selectedWool.id) {
        btn.classList.add('selected');
        railColorDisplay.value = `${wool.label} (${wool.hex})`;
      }
      btn.addEventListener('click', () => {
        selectedWool = wool;
        railColorDisplay.value = `${wool.label} (${wool.hex})`;
        woolSwatchesContainer.querySelectorAll('.wool-swatch').forEach(s => s.classList.remove('selected'));
        btn.classList.add('selected');
        renderTracePreview();
        if (tracedPoints.length) {
          railSnippetOutput.value = formatRailSnippet(buildRailFromForm());
        }
      });
      woolSwatchesContainer.appendChild(btn);
    });

    openTracerBtn.addEventListener('click', () => {
      creatorPanel.classList.add('hidden');
      isPickingCoords = false;
      viewport.classList.remove('picking-coords');
      tracerPanel.classList.remove('hidden');
      if (window.innerWidth <= 680) setMenuOpen(false);
    });

    closeTracerBtn.addEventListener('click', () => {
      setTracingMode(false);
      tracerPanel.classList.add('hidden');
    });

    traceToggleBtn.addEventListener('click', () => {
      setTracingMode(!isTracingRail);
    });

    traceUndoBtn.addEventListener('click', () => {
      tracedPoints.pop();
      renderTracePreview();
      railSnippetOutput.value = tracedPoints.length ? formatRailSnippet(buildRailFromForm()) : '';
      traceStatus.textContent = isTracingRail
        ? `Tracing (${tracedPoints.length} pts) — Shift+click for free angle`
        : `${tracedPoints.length} point${tracedPoints.length === 1 ? '' : 's'} recorded.`;
    });

    traceClearBtn.addEventListener('click', () => {
      tracedPoints = [];
      hoverMapPoint = null;
      renderTracePreview();
      railSnippetOutput.value = '';
      traceStatus.textContent = isTracingRail
        ? 'Tracing (0 pts) — Shift+click for free angle'
        : 'Cleared traced path.';
    });

    if (traceSnapOctoInput) {
      traceSnapOctoInput.addEventListener('change', () => {
        hoverMapPoint = null;
        renderTracePreview();
      });
    }

    if (traceElbowFlipInput) {
      traceElbowFlipInput.addEventListener('change', () => {
        if (tracedPoints.length >= 3) {
          const endPt = tracedPoints[tracedPoints.length - 1];
          const midPt = tracedPoints[tracedPoints.length - 2];
          const startPt = tracedPoints[tracedPoints.length - 3];
          if (!midPt.poiId && midPt.world) {
            const elbow = computeOctilinearElbow(
              getPointWorld(startPt),
              getPointWorld(endPt),
              traceElbowFlipInput.checked
            );
            if (elbow) {
              tracedPoints[tracedPoints.length - 2] = { world: elbow };
              renderTracePreview();
              railSnippetOutput.value = formatRailSnippet(buildRailFromForm());
            }
          }
        }
      });
    }

    railForm.addEventListener('submit', e => {
      e.preventDefault();
      if (tracedPoints.length < 2) {
        showToast('Trace at least 2 points on the map first');
        return;
      }
      const rail = buildRailFromForm();
      appendRailToMap(rail);
      railSnippetOutput.value = formatRailSnippet(rail);
      tracedPoints = [];
      hoverMapPoint = null;
      setTracingMode(false);
      renderTracePreview();
      showToast(`Added "${rail.name}" to map`);
    });

    copyRailSnippetBtn.addEventListener('click', () => {
      const text = formatRailSnippet(buildRailFromForm());
      railSnippetOutput.value = text;
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
      showToast('Copied rail config snippet');
    });
  }

  function syncGroupState(groupCb, childCbs) {
    const checkedCount = childCbs.filter(cb => cb.checked).length;
    groupCb.checked = checkedCount === childCbs.length;
    groupCb.indeterminate = checkedCount > 0 && checkedCount < childCbs.length;
  }

  function setMenuOpen(open) {
    controls.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? '✕ Close' : '☰ Layers & Nav';
  }

  menuToggle.addEventListener('click', () => {
    setMenuOpen(!controls.classList.contains('open'));
  });

  // Map Click: Trace Rail, Pick Coords, Shift+Click Coords, or Dismiss Tooltips
  viewport.addEventListener('click', e => {
    const rect = viewport.getBoundingClientRect();
    const mapX = Math.round((e.clientX - rect.left - panX) / scale);
    const mapY = Math.round((e.clientY - rect.top - panY) / scale);
    const world = mapToWorld(mapX, mapY);

    if (isTracingRail) {
      addTracedPoint({ world: { x: world.x, z: world.z } }, e.shiftKey);
      return;
    }

    if (isPickingCoords) {
      poiWorldXInput.value = world.x;
      poiWorldZInput.value = world.z;
      isPickingCoords = false;
      viewport.classList.remove('picking-coords');
      pickStatus.textContent = `Picked (${world.x}, ${world.z})`;
      showToast(`Game (${world.x}, ${world.z}) · Map (${mapX}, ${mapY})`);
      return;
    }

    if (e.shiftKey) {
      const snippet = `world: { x: ${world.x}, z: ${world.z}, y: 64 }`;
      console.log(`[Andromeda Map Coords] Game (${world.x}, ${world.z}) | Map (${mapX}, ${mapY})`);
      if (navigator.clipboard) navigator.clipboard.writeText(snippet).catch(() => {});
      showToast(`Copied: ${snippet} (Map ${mapX}, ${mapY})`);
      return;
    }

    document.querySelectorAll('.poi-marker.active').forEach(el => el.classList.remove('active'));
    hideRailTooltip();
  });

  // Mouse Drag to Pan + Live Octilinear Rubber-Band Guide While Tracing
  viewport.addEventListener('mousedown', e => {
    if (e.target.closest('.poi-marker')) return;
    isDragging = true;
    setInteracting(true);
    startX = e.clientX - panX;
    startY = e.clientY - panY;
  });
  window.addEventListener('mousemove', e => {
    if (isDragging) {
      panX = e.clientX - startX;
      panY = e.clientY - startY;
      updateTransform();
      return;
    }

    if (isTracingRail && tracedPoints.length > 0) {
      const rect = viewport.getBoundingClientRect();
      const mapX = (e.clientX - rect.left - panX) / scale;
      const mapY = (e.clientY - rect.top - panY) / scale;
      let world = mapToWorld(mapX, mapY);

      if ((!traceSnapOctoInput || traceSnapOctoInput.checked) && !e.shiftKey) {
        const prevWorld = getPointWorld(tracedPoints[tracedPoints.length - 1]);
        world = snapWorldOctilinear(prevWorld, world);
      }

      const snappedPx = worldToMap(world.x, world.z);
      hoverMapPoint = { x: snappedPx.x, y: snappedPx.y };
      renderTracePreview();
    }
  });
  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    setInteracting(false);
  });

  // Touch Pan & Pinch-to-Zoom
  function getTouchDistance(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  }

  function getTouchMidpoint(t1, t2) {
    const rect = viewport.getBoundingClientRect();
    return {
      x: ((t1.clientX + t2.clientX) / 2) - rect.left,
      y: ((t1.clientY + t2.clientY) / 2) - rect.top
    };
  }

  viewport.addEventListener('touchstart', e => {
    if (e.target.closest('.poi-marker')) return;
    setInteracting(true);
    if (e.touches.length === 1) {
      isDragging = true;
      startX = e.touches[0].clientX - panX;
      startY = e.touches[0].clientY - panY;
    } else if (e.touches.length === 2) {
      isDragging = false;
      lastPinchDist = getTouchDistance(e.touches[0], e.touches[1]);
    }
  }, { passive: true });

  viewport.addEventListener('touchmove', e => {
    e.preventDefault();
    if (e.touches.length === 1 && isDragging) {
      panX = e.touches[0].clientX - startX;
      panY = e.touches[0].clientY - startY;
      updateTransform();
    } else if (e.touches.length === 2) {
      const dist = getTouchDistance(e.touches[0], e.touches[1]);
      if (lastPinchDist > 0) {
        const factor = dist / lastPinchDist;
        const nextScale = Math.min(Math.max(scale * factor, MIN_SCALE), MAX_SCALE);
        const mid = getTouchMidpoint(e.touches[0], e.touches[1]);

        panX = mid.x - ((mid.x - panX) / scale) * nextScale;
        panY = mid.y - ((mid.y - panY) / scale) * nextScale;
        scale = nextScale;
        updateTransform();
      }
      lastPinchDist = dist;
    }
  }, { passive: false });

  viewport.addEventListener('touchend', e => {
    if (e.touches.length === 1) {
      isDragging = true;
      startX = e.touches[0].clientX - panX;
      startY = e.touches[0].clientY - panY;
      lastPinchDist = 0;
    } else if (e.touches.length === 0) {
      isDragging = false;
      lastPinchDist = 0;
      setInteracting(false);
    }
  });

  // Scroll Wheel Zoom Toward Cursor
  viewport.addEventListener('wheel', e => {
    e.preventDefault();
    setInteracting(true);
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => setInteracting(false), 120);

    const factor = e.deltaY < 0 ? 1.15 : 0.87;
    const nextScale = Math.min(Math.max(scale * factor, MIN_SCALE), MAX_SCALE);
    const rect = viewport.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    panX = mx - ((mx - panX) / scale) * nextScale;
    panY = my - ((my - panY) / scale) * nextScale;
    scale = nextScale;
    updateTransform();
  }, { passive: false });

  function adjustZoom(factor) {
    const nextScale = Math.min(Math.max(scale * factor, MIN_SCALE), MAX_SCALE);
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    panX = cx - ((cx - panX) / scale) * nextScale;
    panY = cy - ((cy - panY) / scale) * nextScale;
    scale = nextScale;
    updateTransform();
  }

  function focusPoint(mapX, mapY, targetScale = 1.5) {
    scale = Math.min(Math.max(targetScale, MIN_SCALE), MAX_SCALE);
    panX = (window.innerWidth / 2) - mapX * scale;
    panY = (window.innerHeight / 2) - mapY * scale;
    updateTransform();
    if (window.innerWidth <= 680) setMenuOpen(false);
  }

  function resetView() {
    const fitScale = Math.min(window.innerWidth, window.innerHeight) / MAP_SIZE * 0.9;
    scale = fitScale * Math.SQRT2;
    panX = (window.innerWidth - MAP_SIZE * scale) / 2;
    panY = (window.innerHeight - MAP_SIZE * scale) / 2;
    updateTransform();
  }

  compass.addEventListener('click', resetView);
  document.getElementById('zoom-in').addEventListener('click', () => adjustZoom(1.25));
  document.getElementById('zoom-out').addEventListener('click', () => adjustZoom(0.8));
  document.getElementById('zoom-reset').addEventListener('click', resetView);

  buildIconSprite();
  renderMapAndControls();
  initDevTools();
  resetView();
})();