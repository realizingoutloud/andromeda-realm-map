(function () {
  const config = window.MAP_CONFIG;
  const MAP_SIZE = config.mapSize || 2048;
  const MIN_SCALE = config.minScale || 0.2;
  const MAX_SCALE = config.maxScale || 5;

  const viewport = document.getElementById('viewport');
  const stage = document.getElementById('map-stage');
  const controls = document.getElementById('controls');
  const menuToggle = document.getElementById('menu-toggle');
  const layerGroupsContainer = document.getElementById('layer-groups');
  const waypointListContainer = document.getElementById('waypoint-list');
  const compass = document.getElementById('compass');

  stage.style.width = `${MAP_SIZE}px`;
  stage.style.height = `${MAP_SIZE}px`;

  let scale = 1;
  let panX = 0;
  let panY = 0;
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let lastPinchDist = 0;

  function updateTransform() {
    stage.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
  }

  function createLayerImg(layer) {
    const img = document.createElement('img');
    img.src = layer.src;
    img.id = layer.id;
    img.alt = layer.alt || layer.label || layer.id;
    img.className = 'map-layer';
    if (layer.visible === false) img.classList.add('hidden');
    return img;
  }

  function renderMapAndControls() {
    if (config.baseLayer) {
      stage.appendChild(createLayerImg({ ...config.baseLayer, visible: true }));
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
        stage.appendChild(createLayerImg(layer));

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

    config.waypoints.forEach(wp => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = wp.label;
      btn.addEventListener('click', () => focusPoint(wp.x, wp.y, wp.scale || 2));
      waypointListContainer.appendChild(btn);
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

  // Mouse Drag to Pan
  viewport.addEventListener('mousedown', e => {
    isDragging = true;
    startX = e.clientX - panX;
    startY = e.clientY - panY;
  });
  window.addEventListener('mousemove', e => {
    if (!isDragging) return;
    panX = e.clientX - startX;
    panY = e.clientY - startY;
    updateTransform();
  });
  window.addEventListener('mouseup', () => { isDragging = false; });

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
    }
  });

  // Scroll Wheel Zoom Toward Cursor
  viewport.addEventListener('wheel', e => {
    e.preventDefault();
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

  renderMapAndControls();
  resetView();
})();