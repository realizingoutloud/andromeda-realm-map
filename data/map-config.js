window.MAP_CONFIG = {
  mapSize: 2048,
  minScale: 0.2,
  maxScale: 5,
  baseLayer: {
    id: 'layer-base',
    src: 'assets/base-terrain.png',
    alt: 'Base Terrain'
  },
  // Reusable 24x24 SVG symbols (referenced via <use href="#icon-...">)
  icons: {
    hub: `
      <polygon points="12,2 21,8 21,16 12,22 3,16 3,8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="12" cy="12" r="3.5" fill="currentColor"/>
    `,
    station: `
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/>
      <circle cx="12" cy="12" r="3.5" fill="currentColor"/>
    `,
    farm: `
      <rect x="4" y="4" width="16" height="16" rx="3" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/>
      <path d="M8 15V9l4 3 4-3v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    portal: `
      <rect x="6" y="3" width="12" height="18" rx="2" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="2"/>
      <rect x="9.5" y="6.5" width="5" height="11" rx="1" fill="currentColor"/>
    `,
    landmark: `
      <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2"/>
      <circle cx="12" cy="11" r="2.2" fill="currentColor"/>
    `,
    shield: `
      <path d="M12 3l7 3v5.5c0 4.8-3 8.8-7 10.5-4-1.7-7-5.7-7-10.5V6l7-3z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <path d="M12 7v10M8.5 11h7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    `
  },
  layerGroups: [
    {
      id: 'rails',
      label: 'Rails',
      collapsed: false,
      layers: [
        { id: 'layer-rails', type: 'image', label: 'Current', src: 'assets/layer-rails.png', alt: 'Current Rail Network', visible: true },
        { id: 'layer-rails-future', type: 'image', label: 'Future', src: 'assets/layer-rails-future.png', alt: 'Future Rail Network', visible: false },
        { id: 'layer-rails-far-future', type: 'image', label: 'Far Future', src: 'assets/layer-rails-far-future.png', alt: 'Far Future Rail Network', visible: false }
      ]
    },
    {
      id: 'landmarks',
      label: 'Landmarks & POIs',
      collapsed: false,
      layers: [
        { id: 'layer-landmarks-region', type: 'poi', tier: 'region', label: 'Region', visible: true },
        { id: 'layer-landmarks-major', type: 'poi', tier: 'major', label: 'Major', visible: true },
        { id: 'layer-landmarks-minor', type: 'poi', tier: 'minor', label: 'Minor', visible: true }
      ]
    },
    {
      id: 'grid',
      label: 'Grid & Coords',
      collapsed: false,
      layers: [
        { id: 'layer-coords', type: 'image', label: 'Coords', src: 'assets/layer-coords.png', alt: 'Chunk Coords', visible: false },
        { id: 'layer-grid-concentric', type: 'image', label: 'Circle Grid', src: 'assets/layer-grid-concentric.png', alt: 'Concentric Grid', visible: true },
        { id: 'layer-grid', type: 'image', label: 'Grid', src: 'assets/layer-grid.png', alt: 'Chunk Grid', visible: false }
      ]
    }
  ],
  // Coordinates are in map-stage pixels (0 to mapSize)
  pois: [
    {
      id: 'world-center',
      label: 'World Center',
      x: 1024,
      y: 1024,
      icon: 'hub',
      tier: 'major',
      jumpTo: true,
      jumpScale: 3,
      note: 'Spawn - (0,0)'
    },
    {
      id: 'endless-desert',
      label: 'Endless Desert',
      x: 1050,
      y: 1000,
      icon: 'hub',
      tier: 'region',
      jumpTo: true,
      jumpScale: 3,
      note: 'At least it feels endless...'
    },
    {
      id: 'louisiana',
      label: 'Free State of Louisiana',
      x: 625,
      y: 1350,
      icon: 'hub',
      tier: 'region',
      jumpTo: true,
      jumpScale: 3,
      note: 'Da bah-you'
    },
    {
      id: 'haven-harbour',
      label: 'Haven Harbour',
      x: 892,
      y: 978,
      icon: 'station',
      tier: 'major',
      jumpTo: true,
      jumpScale: 4,
      note: 'Coastal terminal & dock'
    },
    {
      id: 'mirage-metro',
      label: 'Mirage Metro',
      x: 1215,
      y: 1270,
      icon: 'station',
      tier: 'major',
      jumpTo: true,
      jumpScale: 4,
      note: 'Desert interchange station'
    },
    {
      id: 'harbour-base-cody',
      label: 'Cody',
      x: 895,
      y: 960,
      icon: 'shield',
      tier: 'minor',
      jumpTo: false,
      note: 'Harbour Base Cody at the connection of Red & Orange Lines'
    }
  ]
};