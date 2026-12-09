(function () {
  const config = window.MAP_CONFIG;
  const MAP_SIZE = config.mapSize || 2048;
  const MIN_SCALE = config.minScale || 0.2;
  const MAX_SCALE = config.maxScale || 5;
  const REGION_FADE_SCALE = config.regionFadeScale || 2.2;
  const LOCAL_MIN_SCALE = config.localMinScale != null ? config.localMinScale : 2.0;
  const SVG_NS = 'http://www.w3.org/2000/svg';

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

  stage.style.width = `${MAP_SIZE}px`;
  stage.style.height = `${MAP_SIZE}px`;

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

  // Inverse helper for Shift+Click and "Pick Coords on Map"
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
  }

  function showToast(message) {
    coordToast.textContent = message;
    coordToast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => coordToast.classList.add('hidden'), 2600);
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

    const label = document.createElement('span');
    label.className = 'poi-label';
    label.textContent = poi.label;

    const altText = coords.altitude != null ? ` · Y ${coords.altitude}` : '';
    const metaLine = `Game (${coords.worldX}, ${coords.worldZ}${altText}) · Map (${coords.x}, ${coords.y})`;

    const tooltip = document.createElement('div');
    tooltip.className = 'poi-tooltip';
    tooltip.innerHTML = `
      <div class="poi-tooltip-title">${poi.label || poi.id}</div>
      <div class="poi-tooltip-meta">${metaLine}</div>
      ${poi.note ? `<div class="poi-tooltip-note">${poi.note}</div>` : ''}
    `;

    marker.append(tooltip, iconWrap, label);

    marker.addEventListener('click', e => {
      e.stopPropagation();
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
    btn.textContent = poi.label || poi.id;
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
        const stageLayer = layer.type === 'poi'
          ? createPoiLayer(layer)
          : createImageLayer(layer);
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

  // Populate Marker Creator dropdowns from config.icons and config.colors
  function initMarkerCreator() {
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

      const poi = {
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
      return poi;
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
      const poi = buildPoiFromForm();
      const text = formatPoiSnippet(poi);
      snippetOutput.value = text;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      showToast('Copied POI config snippet');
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

  // Shift + Click Coordinate Helper or "Pick Coords on Map" mode
  viewport.addEventListener('click', e => {
    const rect = viewport.getBoundingClientRect();
    const mapX = Math.round((e.clientX - rect.left - panX) / scale);
    const mapY = Math.round((e.clientY - rect.top - panY) / scale);
    const world = mapToWorld(mapX, mapY);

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
  });

  // Mouse Drag to Pan
  viewport.addEventListener('mousedown', e => {
    if (e.target.closest('.poi-marker')) return;
    isDragging = true;
    setInteracting(true);
    startX = e.clientX - panX;
    startY = e.clientY - panY;
  });
  window.addEventListener('mousemove', e => {
    if (!isDragging) return;
    panX = e.clientX - startX;
    panY = e.clientY - startY;
    updateTransform();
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
  initMarkerCreator();
  resetView();
})();