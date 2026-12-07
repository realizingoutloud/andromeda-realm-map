window.MAP_CONFIG = {
  mapSize: 2048,
  minScale: 0.2,
  maxScale: 5,
  baseLayer: {
    id: 'layer-base',
    src: 'assets/base-terrain.png',
    alt: 'Base Terrain'
  },
  layerGroups: [
    {
      id: 'rails',
      label: 'Rails',
      collapsed: false,
      layers: [
        { id: 'layer-rails', label: 'Current', src: 'assets/layer-rails.png', alt: 'Current Rail Network', visible: true },
        { id: 'layer-rails-future', label: 'Future', src: 'assets/layer-rails-future.png', alt: 'Future Rail Network', visible: false },
        { id: 'layer-rails-far-future', label: 'Far Future', src: 'assets/layer-rails-far-future.png', alt: 'Far Future Rail Network', visible: false }
      ]
    },
    {
      id: 'landmarks',
      label: 'Landmarks & POIs',
      collapsed: false,
      layers: [
        { id: 'layer-landmarks-major', label: 'Major', src: 'assets/layer-landmarks-major.png', alt: 'Major Landmarks & POIs', visible: true },
        { id: 'layer-landmarks-minor', label: 'Minor', src: 'assets/layer-landmarks-minor.png', alt: 'Minor Landmarks & POIs', visible: true }
      ]
    },
    {
      id: 'grid',
      label: 'Grid & Coords',
      collapsed: false,
      layers: [
        { id: 'layer-coords', label: 'Coords', src: 'assets/layer-coords.png', alt: 'Chunk Coords', visible: true },
        { id: 'layer-grid-concentric', label: 'Circle Grid', src: 'assets/layer-grid-concentric.png', alt: 'Concentric Grid', visible: true },
        { id: 'layer-grid', label: 'Grid', src: 'assets/layer-grid.png', alt: 'Chunk Grid', visible: true }
      ]
    }
  ],
  waypoints: [
    { label: 'World Center', x: 1024, y: 1024, scale: 3 },
    { label: 'Haven Harbour', x: 900, y: 980, scale: 4 },
    { label: 'Mirage Metro', x: 1200, y: 1250, scale: 4 }
  ]
};