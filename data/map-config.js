window.MAP_CONFIG = {
  mapSize: 2048,
  minScale: 0.2,
  maxScale: 5,
  regionFadeScale: 2.2,
  localMinScale: 2.0,
  coordCalibration: {
    scale: 1,
    originX: 1024,
    originZ: 1024,
    skewX: 0,
    skewZ: 0
  },
  baseLayer: {
    id: 'layer-base',
    src: 'assets/base-terrain.png',
    alt: 'Base Terrain'
  },
  colors: {
    cam: '#e07d1a',
    jwb: '#9E286B',
    ble: '#28B899',
    axk: '#A6C820',
    allied: '#ffd166',
    shared: '#7bdff2',
    region: '#b8c4d4'
  },
  // 16 Minecraft Wool Palette for Rail Line Color Picker
  woolColors: [
    { id: 'white', label: 'White', hex: '#E9ECEC' },
    { id: 'light-gray', label: 'Light Gray', hex: '#8E8E86' },
    { id: 'gray', label: 'Gray', hex: '#3E4447' },
    { id: 'black', label: 'Black', hex: '#1D1D21' },
    { id: 'brown', label: 'Brown', hex: '#724728' },
    { id: 'red', label: 'Red', hex: '#A12722' },
    { id: 'orange', label: 'Orange', hex: '#F07613' },
    { id: 'yellow', label: 'Yellow', hex: '#F8C627' },
    { id: 'lime', label: 'Lime', hex: '#70B919' },
    { id: 'green', label: 'Green', hex: '#546D1B' },
    { id: 'cyan', label: 'Cyan', hex: '#158991' },
    { id: 'light-blue', label: 'Light Blue', hex: '#3AAFD9' },
    { id: 'blue', label: 'Blue', hex: '#35399D' },
    { id: 'purple', label: 'Purple', hex: '#792AAC' },
    { id: 'magenta', label: 'Magenta', hex: '#BD44B3' },
    { id: 'pink', label: 'Pink', hex: '#ED8DAC' }
  ],
  icons: {
    hub: `
      <polygon points="12,2 21,8 21,16 12,22 3,16 3,8" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="12" cy="12" r="3.5" fill="currentColor"/>
    `,
    station: `
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/>
      <circle cx="12" cy="12" r="3.5" fill="currentColor"/>
    `,
    region: `
      <path fill="currentColor" fill-rule="evenodd" d="M12 1.8a10.2 10.2 0 1 0 0 20.4 10.2 10.2 0 0 0 0-20.4zm-2.3 3.4a.8.8 0 0 1 1.13 0L12 6.37l1.17-1.17a.8.8 0 1 1 1.13 1.13L13.13 7.5 15 9.37l1.17-1.17a.8.8 0 1 1 1.13 1.13L16.13 10.5l1.17 1.17a.8.8 0 1 1-1.13 1.13L15 11.63 13.13 13.5 15 15.37l1.17-1.17a.8.8 0 1 1 1.13 1.13L16.13 16.5l1.17 1.17a.8.8 0 1 1-1.13 1.13L15 17.63l-1.17 1.17a.8.8 0 1 1-1.13-1.13L13.87 16.5 12 14.63l-1.87 1.87 1.17 1.17a.8.8 0 1 1-1.13 1.13L9 17.63l-1.17 1.17a.8.8 0 1 1-1.13-1.13L7.87 16.5l-1.17-1.17a.8.8 0 1 1 1.13-1.13L9 15.37l1.87-1.87L9 11.63l-1.17 1.17a.8.8 0 1 1-1.13-1.13L7.87 10.5 6.7 9.33A.8.8 0 1 1 7.83 8.2L9 9.37 10.87 7.5 9.7 6.33a.8.8 0 0 1 0-1.13zM12 8.63 10.13 10.5 12 12.37l1.87-1.87L12 8.63z"/>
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
    `,
    shieldCat: `
      <path d="M12 2.2c2.8 1.2 5.7 2.4 8.2 3.5 1.1.5 1.8 1.5 1.8 2.7 0 6.8-3.8 11.8-10 13.4-6.2-1.6-10-6.6-10-13.4 0-1.2.7-2.2 1.8-2.7 2.5-1.1 5.4-2.3 8.2-3.5z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M7.6 8.2c0-.5.6-.8 1-.4l2.1 2h2.6l2.1-2c.4-.4 1-.1 1 .4v4.6c0 2.3-1.8 4.2-4.1 4.2h-.6c-2.3 0-4.1-1.9-4.1-4.2V8.2z" fill="currentColor"/>
      <circle cx="10.2" cy="12.9" r="0.95" fill="#121417"/>
      <circle cx="13.8" cy="12.9" r="0.95" fill="#121417"/>
    `,
    shieldDog: `
      <path d="M12 2.2c2.8 1.2 5.7 2.4 8.2 3.5 1.1.5 1.8 1.5 1.8 2.7 0 6.8-3.8 11.8-10 13.4-6.2-1.6-10-6.6-10-13.4 0-1.2.7-2.2 1.8-2.7 2.5-1.1 5.4-2.3 8.2-3.5z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
      <rect x="6.8" y="8.4" width="3.1" height="5.2" rx="1.3" fill="currentColor"/>
      <path d="M11.3 8.4h2.1c1.3 0 2.3.8 2.7 2.1h2.3c.9 0 1.6.7 1.6 1.6v1.8c0 2.2-1.8 3.9-4 3.9h-2.3v2.1c0 .7-.7 1.1-1.3.8l-3.4-1.5c-.6-.3-.9-1-.7-1.6l.6-1.9c1.5-.1 2.7-1.2 2.7-2.7V8.4z" fill="currentColor"/>
      <circle cx="13.3" cy="11.3" r="0.95" fill="#121417"/>
    `,
    shieldHeart: `
      <path d="M12 2.2c2.8 1.2 5.7 2.4 8.2 3.5 1.1.5 1.8 1.5 1.8 2.7 0 6.8-3.8 11.8-10 13.4-6.2-1.6-10-6.6-10-13.4 0-1.2.7-2.2 1.8-2.7 2.5-1.1 5.4-2.3 8.2-3.5z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M12 17.3c-.4 0-.8-.2-1.1-.5l-3.6-3.5c-1.1-1.1-1.1-2.9 0-4 1-1 2.7-1.1 3.8-.2l.9.8.9-.8c1.1-.9 2.8-.8 3.8.2 1.1 1.1 1.1 2.9 0 4l-3.6 3.5c-.3.3-.7.5-1.1.5z" fill="currentColor"/>
    `,
    shieldQuartered: `
      <path d="M12 2.2c2.8 1.2 5.7 2.4 8.2 3.5 1.1.5 1.8 1.5 1.8 2.7 0 6.8-3.8 11.8-10 13.4-6.2-1.6-10-6.6-10-13.4 0-1.2.7-2.2 1.8-2.7 2.5-1.1 5.4-2.3 8.2-3.5z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M12 5.1v6.9H5.6c-.1-1.2-.2-2.4-.2-3.6 0-.4.2-.8.6-1l6-2.3z" fill="currentColor"/>
      <path d="M12 12h6.6c-.5 2.7-1.9 5-4.2 6.5l-2.4 1V12z" fill="currentColor"/>
    `,
    bell: `
      <path d="M12 2.4c-.8 0-1.4.6-1.4 1.4v.6C7.6 5 5.6 7.5 5.6 10.6v4.6l-1.9 2.2c-.5.6-.1 1.6.7 1.6h15.2c.8 0 1.2-1 .7-1.6l-1.9-2.2v-4.6c0-3.1-2-5.6-5-6.2v-.6c0-.8-.6-1.4-1.4-1.4z" fill="currentColor"/>
      <path d="M9.6 20.2a2.4 2.4 0 0 0 4.8 0H9.6z" fill="currentColor"/>
    `,
    bird: `
      <path d="M15.4 4.2c-2.6 0-4.7 2-4.8 4.6l-.1 1.6c0 .9-.7 1.6-1.6 1.6H4.2c-1.1 0-2 .9-2 2 0 4.4 3.6 8 8 8h1.3l-1.5-3.1 1.7-.8 1.9 3.9h1.4c1.1 0 2-.9 2-2v-6.3l3.9-2.3c.7-.4.7-1.4 0-1.8l-3.6-2.1c-.5-1.9-2.2-3.2-4.4-3.2z" fill="currentColor"/>
      <circle cx="14.6" cy="8.2" r="1.25" fill="#121417"/>
    `,
    campground: `
      <path d="M9.4 3.4a1.4 1.4 0 0 0-2.2 1.7l2.9 3.9-7.5 9.8A1.8 1.8 0 0 0 4 21.7h16a1.8 1.8 0 0 0 1.4-2.9L13.9 9l2.9-3.9a1.4 1.4 0 1 0-2.2-1.7L12 6.8 9.4 3.4zM12 12.1l4.8 6.4H7.2l4.8-6.4z" fill="currentColor"/>
    `,
    cow: `
      <path d="M6.4 6.2c-2.4 0-4.4 2-4.4 4.4v5.3c0 1.1 1.5 1.5 2 .5l1-2v4.6c0 1.2 1 2.2 2.2 2.2h1.3c1.2 0 2.2-1 2.2-2.2v-2.7c.6.2 1.2.3 1.9.3v1.6a1.1 1.1 0 1 0 2.2 0v-2c.6-.2 1.1-.5 1.6-.9v3.5c0 1.2 1 2.2 2.2 2.2h1.3c1.2 0 2.2-1 2.2-2.2v-5.8l2.1 2v2.4c0 .7.3 1.4.7 2l1.8 2.5c.8 1.1 2.5.6 2.5-.8v-3.5c.4-.5.7-1.2.7-1.9 0-1-.5-1.9-1.3-2.5V9.2a1.4 1.4 0 1 0-2.8 0v.9L21 6.7c-.9-1.2-2.3-1.9-3.8-1.9H6.4zm2.4 3.2h6.8c1.1 0 1.8 1.2 1.1 2.1-1.3 1.6-3.2 2.5-5.5 2.5s-4.2-.9-5.5-2.5c-.7-.9 0-2.1 1.1-2.1zm11.9 3.8a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" fill="currentColor"/>
    `,
    portalLit: `
      <path d="M7.8 3.2A3.6 3.6 0 0 0 4.2 6.8v11.8H2.8a1.4 1.4 0 1 0 0 2.8h18.4a1.4 1.4 0 1 0 0-2.8h-1.4V6.8a3.6 3.6 0 0 0-3.6-3.6H7.8zm8.6 8.6a1.35 1.35 0 1 1 0 2.7 1.35 1.35 0 0 1 0-2.7z" fill="currentColor"/>
    `,
    portalUnlit: `
      <path d="M13.5 2.8c.7-.2 1.4.3 1.4 1v17.6H3.8a1.4 1.4 0 1 1 0-2.8h1.5V6.6c0-1.1.7-2 1.8-2.3l6.4-1.5zm3.4 2.9h2.2c1.7 0 3.1 1.4 3.1 3.1v9.8h1.3a1.4 1.4 0 1 1 0 2.8h-2.5c-.9 0-1.6-.7-1.6-1.6V8.8c0-.2-.2-.3-.3-.3h-2.4V5.7zM10.4 11c-.6 0-1.1.7-1.1 1.6s.5 1.6 1.1 1.6 1.1-.7 1.1-1.6-.5-1.6-1.1-1.6z" fill="currentColor"/>
    `,
    oceanMonument: `
      <path d="M18.2 3.1c2.2-.5 4.2 1 4.4 3.2l.6 6.2c.2 1.8-1.5 3.2-3.2 2.8l-1-.2-.5-2.3-7.5 1.7v-2.4l7-1.6-.9-3.9L6.8 9.8v7.6h12.8c1.1 0 2 .9 2 2s-.9 2-2 2H4.2c-1.1 0-2-.9-2-2V8.2a1.6 1.6 0 1 1 3.2 0v.4l5.2-1.2.7-2.2a2.1 2.1 0 0 1 4.1.2l.3 1.1 2.9-.7-.6-2.5zM11.6 12.1l-2.1 5.3h2.1l.9-2.5.9 2.5h2.1l-2.1-5.3h-1.8z" fill="currentColor"/>
    `,
    sheep: `
      <path d="M16.9 4.5c2 0 3.7 1.4 4.1 3.3l2.2 1c.7.3.9 1.2.5 1.8-.3.5-1 .7-1.6.5l-1.1-.4v4.2c0 1.9-1.5 3.4-3.4 3.4h-.8c-.5.6-1.2 1-2 1.2v2.4a1.4 1.4 0 0 1-2.8 0v-2.1c-.5.1-1 .1-1.5.1h-.4v2.1a1.4 1.4 0 0 1-2.8 0v-2.2c-1.1-.3-2-1.1-2.5-2.1-1.6-.2-2.8-1.5-2.8-3.2 0-.9.4-1.7 1-2.3-.3-.6-.4-1.3-.4-2 0-1.6.9-3 2.3-3.6.3-1.4 1.6-2.5 3.1-2.5.6 0 1.1.2 1.6.4.7-.8 1.8-1.3 3-1.3 1.5 0 2.8.8 3.5 2 .5-.2 1.1-.4 1.7-.4zm-1.1 4.4a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" fill="currentColor"/>
    `,
    wheat: `
      <path d="M19.6 3.2c1.4-.2 2.4.8 2.2 2.2-.2 1.8-1.5 3.1-3.3 3.3l-1.5.1c-.1-1.8 1.1-3.3 2.6-3.7zm-4.4 1.3c.7-.6 1.8-.4 2.2.4 1.1 2.1.8 4.7-.8 6.4l-1.6 1.6-1.5-1.5c-1.2-1.6-1-3.9.6-5.3l1.1-1.6zm-2.4 6.6-1.8 1.8-1.5-1.5c-1.2-1.6-1-3.9.6-5.3l.5-.4 2.2 6.5zm4.6 1.3c1.9-.2 3.8.7 4.8 2.3.5.8.2 1.8-.6 2.2-1.7.9-3.9.5-5.2-.9l-1.3-1.3 2.3-2.3zm-7.5 2.4-1.8 1.8-1.5-1.5c-1.2-1.6-1-3.9.6-5.3l.5-.4 2.2 6.6zm4.6 1.3c1.9-.2 3.8.7 4.8 2.3.5.8.2 1.8-.6 2.2-1.7.9-3.9.5-5.2-.9l-1.3-1.3 2.3-2.3zm-9.4 4.2L8.4 18l-1.5-1.5c-1.2-1.6-1-3.9.6-5.3l.5-.4 1.7 5.2 2.4-2.4c1.3-1.3 3.5-1.7 5.2-.9.8.4 1.1 1.4.6 2.2-1 1.6-2.9 2.5-4.8 2.3l-2.5.2-2.2 2.2a1.4 1.4 0 0 1-2-2z" fill="currentColor"/>
    `,
    ship: `
      <path d="M9.6 2.6c0-.8.6-1.4 1.4-1.4h2c.8 0 1.4.6 1.4 1.4v1.1c2.4.4 4.2 2.4 4.2 4.9v2.8l2.5 1.1c1.1.5 1.6 1.8 1.1 2.9-.5 1.1-1.4 2.1-2.6 2.9-1.7 1.1-3.5 1.6-5.3 1.6-1.1 0-2-.3-2.8-.8-.8.5-1.7.8-2.8.8-1.8 0-3.6-.5-5.3-1.6-1.2-.8-2.1-1.8-2.6-2.9-.5-1.1 0-2.4 1.1-2.9l2.5-1.1V8.6c0-2.5 1.8-4.5 4.2-4.9V2.6zm7.3 7.6V8.6c0-1.1-.9-2-2-2H9.1c-1.1 0-2 .9-2 2v2.4l4.4-1.8c.3-.1.7-.1 1 0l4.4 1.4z" fill="currentColor"/>
      <path d="M2.2 20.6c.8-.9 2-.9 2.8 0 .8.9 2 .9 2.8 0 .8-.9 2-.9 2.8 0 .8.9 2 .9 2.8 0 .8-.9 2-.9 2.8 0 .8.9 2 .9 2.8 0 .5-.5 1.1-.8 1.8-.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    fort: `
      <path d="M3 2.5c-.6 0-1 .4-1 1v4.7c0 .8.6 1.5 1.4 1.6v10.1c0 1.2 1 2.1 2.1 2.1h4.4v-4.8c0-1.2.9-2.1 2.1-2.1s2.1.9 2.1 2.1V22h4.4c1.2 0 2.1-.9 2.1-2.1V9.8c.8-.1 1.4-.8 1.4-1.6V3.5c0-.6-.4-1-1-1h-1.4c-.6 0-1 .4-1 1v1.4h-1.4V3.5c0-.6-.4-1-1-1h-1.4c-.6 0-1 .4-1 1v4.2H10.2V3.5c0-.6-.4-1-1-1H7.8c-.6 0-1 .4-1 1v1.4H5.4V3.5c0-.6-.4-1-1-1H3z" fill="currentColor"/>
    `,
    swords: `
      <path d="M2.6 2.2c-.4.4-.5 1-.3 1.6l.8 2.8c.2.6.5 1.1.9 1.5l10.3 10.3 3.7-3.7L7.7 4.4c-.4-.4-.9-.7-1.5-.9l-2.8-.8c-.3-.1-.6 0-.8.2zm18.8 0c-.2-.2-.5-.3-.8-.2l-2.8.8c-.6.2-1.1.5-1.5.9l-3.4 3.4 3.7 3.7 3.4-3.4c.4-.4.7-.9.9-1.5l.8-2.8c.2-.6.1-1.2-.3-1.6zM6.9 13.1l-2.1 2.1-1.2-.8c-.6-.4-1.4-.3-1.9.2l-.3.3c-.5.5-.6 1.3-.2 1.9l1.2 1.8-1.8 1.8c-.5.5-.5 1.4 0 1.9l.7.7c.5.5 1.4.5 1.9 0l1.8-1.8 1.8 1.2c.6.4 1.4.3 1.9-.2l.3-.3c.5-.5.6-1.3.2-1.9l-.8-1.2 2.1-2.1-3.7-3.7zm10.2 0-3.7 3.7 2.1 2.1-.8 1.2c-.4.6-.3 1.4.2 1.9l.3.3c.5.5 1.3.6 1.9.2l1.8-1.2 1.8 1.8c.5.5 1.4.5 1.9 0l.7-.7c.5-.5.5-1.4 0-1.9l-1.8-1.8 1.2-1.8c.4-.6.3-1.4-.2-1.9l-.3-.3c-.5-.5-1.3-.6-1.9-.2l-1.2.8-2.1-2.1z" fill="currentColor"/>
    `,
    shipwreck: `
      <path d="M12.9 2.3a1 1 0 0 0-1.2.8l-.6 2.5-2.6-.7a.9.9 0 0 0-.5 1.7l2.6.7-.9 3.6-4.4-1.2c-.8-.2-1.6.3-1.7 1.1-.3 1.8.2 3.7 1.5 5.1 1.4 1.5 3.4 2.4 5.6 2.6 2.8.3 5.5-.7 7.3-2.5.6-.6.5-1.6-.2-2l-3.6-1.9.7-2.7 2.4.6a.9.9 0 0 0 .5-1.7l-2.5-.7.6-2.5a1 1 0 0 0-.8-1.2l-2.5-.6z" fill="currentColor"/>
      <path d="M2.2 20.6c.8-.9 2-.9 2.8 0 .8.9 2 .9 2.8 0 .8-.9 2-.9 2.8 0 .8.9 2 .9 2.8 0 .8-.9 2-.9 2.8 0 .8.9 2 .9 2.8 0 .5-.5 1.1-.8 1.8-.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    cave: `
      <path d="M12 2.2c-.8 0-1.5.7-1.5 1.5v1.1C7.3 5.4 5 8 4.7 11.2h14.6C19 8 16.7 5.4 13.5 4.8V3.7c0-.8-.7-1.5-1.5-1.5z" fill="currentColor"/>
      <rect x="9.3" y="6.8" width="5.4" height="4.4" rx="1.2" fill="#121417"/>
      <circle cx="12" cy="9" r="1.25" fill="currentColor"/>
      <path d="M3.2 12.6h17.6c.7 0 1.3.6 1.3 1.3 0 .9-.7 1.7-1.7 1.7H3.6c-.9 0-1.7-.7-1.7-1.7 0-.7.6-1.3 1.3-1.3z" fill="currentColor"/>
      <path d="M6.4 15.6l3.9 4.9c.8 1 2.6 1 3.4 0l3.9-4.9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    mineshaft: `
      <path fill="currentColor" d="M4.2 3.2h15.6c.8 0 1.4.6 1.4 1.4v1.6c0 .8-.6 1.4-1.4 1.4h-.8v12.4c0 .8-.6 1.4-1.4 1.4s-1.4-.6-1.4-1.4V7.6H7v12.4c0 .8-.6 1.4-1.4 1.4s-1.4-.6-1.4-1.4V7.6h-.8c-.8 0-1.4-.6-1.4-1.4V4.6c0-.8.6-1.4 1.4-1.4zm4.4 6.2h6.8v2.2H8.6V9.4zm0 4.2h6.8v2.2H8.6v-2.2z"/>
    `,
    minecart: `
      <path d="M3.2 6.2c-.9 0-1.5.8-1.3 1.7l1.8 7.2c.2.8.9 1.4 1.8 1.4h13c.9 0 1.6-.6 1.8-1.4l1.8-7.2c.2-.9-.4-1.7-1.3-1.7H3.2zm2.6 2.6h12.4l-1.1 4.8H6.9L5.8 8.8z" fill="currentColor"/>
      <circle cx="7.6" cy="19.6" r="2.2" fill="currentColor"/>
      <circle cx="16.4" cy="19.6" r="2.2" fill="currentColor"/>
    `
  },
  layerGroups: [
    {
      id: 'rails',
      label: 'Rails',
      collapsed: false,
      layers: [
        { id: 'layer-rails', type: 'rail', status: 'current', label: 'Current', visible: true },
        { id: 'layer-rails-phase-2', type: 'rail', status: 'phase-2', label: 'Phase 2', visible: false },
        { id: 'layer-rails-phase-3', type: 'rail', status: 'phase-3', label: 'Phase 3', visible: false }
      ]
    },
    {
      id: 'landmarks',
      label: 'Landmarks & POIs',
      collapsed: false,
      layers: [
        { id: 'layer-landmarks-region', type: 'poi', tier: 'region', label: 'Region', visible: true },
        { id: 'layer-landmarks-major', type: 'poi', tier: 'major', label: 'Major', visible: true },
        { id: 'layer-landmarks-minor', type: 'poi', tier: 'minor', label: 'Minor', visible: true },
        { id: 'layer-landmarks-local', type: 'poi', tier: 'local', label: 'Local', visible: true }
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
  // Vector Rail Lines: points accept { poiId: '...' } or { world: { x, z } }
  rails: [
    // Sample route (replace or expand with Trace Rail in Dev Mode):
    // {
    //   id: 'haven-dtlr-line',
    //   name: 'Haven–DTLR Mainline',
    //   status: 'current',
    //   color: '#F07613',
    //   note: 'Orange & Red Link',
    //   points: [
    //     { poiId: 'haven-harbour' },
    //     { poiId: 'dtlr' },
    //     { poiId: 'argenta' }
    //   ]
    // }
    {
    id: 'yellow-loop-section',
    name: 'Yellow Loop Section',
    status: 'current',
    color: '#F8C627', // Yellow Wool
    note: '',
    points: [
      { world: { x: -143, z: -23 } },
      { world: { x: -137, z: -17 } },
      { world: { x: -114, z: -17 } }
    ]
    },
    {
    id: 'orange-loop-section',
    name: 'Orange Loop Section',
    status: 'current',
    color: '#F07613', // Orange Wool
    note: 'Connects AXK to CAM',
    points: [
      { world: { x: -143, z: -27 } },
      { world: { x: -143, z: -31 } },
      { world: { x: -153, z: -41 } },
      { world: { x: -153, z: -62 } },
      { world: { x: -148, z: -62 } },
      { world: { x: -148, z: -71 } },
      { world: { x: -130, z: -71 } }
    ]
    },
    {
    id: 'red-loop-section',
    name: 'Red Loop Section',
    status: 'current',
    color: '#A12722', // Red Wool
    note: 'Connects CAM to JWB',
    points: [
      { world: { x: -124, z: -73 } },
      { world: { x: -116, z: -73 } },
      { world: { x: -108, z: -81 } },
      { world: { x: -105, z: -81 } }
    ]
    },
    {
    id: 'magenta-loop-section',
    name: 'Magenta Loop Section',
    status: 'current',
    color: '#BD44B3', // Magenta Wool
    note: 'Connects JWB to DTLR',
    points: [
      { world: { x: -101, z: -81 } },
      { world: { x: -69, z: -81 } },
      { world: { x: -65, z: -85 } },
      { world: { x: -47, z: -85 } }
    ]
    },
    {
    id: 'purple-loop-section-diagonal',
    name: 'Purple Loop Section (Diagonal)',
    status: 'current',
    color: '#792AAC', // Purple Wool
    note: 'Diagonal Shortcut Yellow (BLE) to Magenta/LBlue (DTLR)',
    points: [
      { world: { x: -110, z: -17 } },
      { world: { x: -89, z: -26 } },
      { world: { x: -89, z: -39 } },
      { world: { x: -76, z: -47 } },
      { world: { x: -76, z: -61 } },
      { world: { x: -60, z: -61 } },
      { world: { x: -60, z: -74 } },
      { world: { x: -52, z: -74 } },
      { world: { x: -45, z: -81 } }
    ]
    },
    {
    id: 'lime-green-greyhound',
    name: 'Lime Green Greyhound',
    status: 'current',
    color: '#70B919', // Lime Wool
    note: 'Connection from DTLR\'s East Station to Dustwater',
    points: [
      { world: { x: -13, z: -71 } },
      { world: { x: -13, z: -26 } },
      { world: { x: -7, z: -26 } },
      { world: { x: -7, z: -15 } },
      { world: { x: 1, z: -15 } },
      { world: { x: 1, z: -3 } },
      { world: { x: 16, z: -3 } },
      { world: { x: 16, z: 34 } },
      { world: { x: 28, z: 46 } },
      { world: { x: 28, z: 55 } },
      { world: { x: 43, z: 70 } },
      { world: { x: 43, z: 79 } },
      { world: { x: 48, z: 84 } }
    ]
    },
    {
    id: 'blue-business-line',
    name: 'Blue Business Line',
    status: 'current',
    color: '#35399D', // Blue Wool
    note: 'Connects DTLR and Argenta',
    points: [
      { world: { x: -11, z: -76 } },
      { world: { x: 60, z: -76 } },
      { world: { x: 60, z: -80 } },
      { world: { x: 120, z: -80 } },
      { world: { x: 120, z: -143 } },
      { world: { x: 112, z: -151 } }
    ]
    },
    {
    id: 'light-blue-loop-section',
    name: 'Light Blue Loop Section',
    status: 'current',
    color: '#3AAFD9', // Light Blue Wool
    note: 'Connects DTLR to East Loop Junction (Argenta vs Dustwater)',
    points: [
      { world: { x: -42, z: -85 } },
      { world: { x: -25, z: -85 } },
      { world: { x: -16, z: -76 } }
    ]
    },
    //Phase 2
    {
    id: 'cyan-sailor',
    name: 'Cyan Sailor',
    status: 'phase-2',
    color: '#158991', // Cyan Wool
    note: 'Connects Dustwater to Mirage Metro across Mar Mirage',
    points: [
      { world: { x: 61, z: 91 } },
      { world: { x: 73, z: 91 } },
      { world: { x: 73, z: 185 } },
      { world: { x: 125, z: 185 } },
      { world: { x: 125, z: 217 } },
      { world: { x: 186, z: 217 } },
      { world: { x: 186, z: 239 } }
    ]
    },
    {
    id: 'green-loop-section',
    name: 'Green Loop Section',
    status: 'phase-2',
    color: '#546D1B', // Green Wool
    note: 'Phase 2 Green Line to Connect Yellow',
    points: [
      { world: { x: -92, z: -22 } },
      { world: { x: -54, z: -22 } },
      { world: { x: -54, z: -27 } },
      { world: { x: -17, z: -27 } }
    ]
    },
    {
    id: 'light-gray-connector',
    name: 'Light Gray Connector',
    status: 'phase-2',
    color: '#8E8E86', // Light Gray Wool
    note: 'Connects Loop to Trial Chamber then out into far future White Spur',
    points: [
      { world: { x: -157, z: -62 } },
      { world: { x: -186, z: -62 } },
      { world: { x: -197, z: -51 } },
      { world: { x: -224, z: -51 } },
      { world: { x: -245, z: -30 } },
      { world: { x: -260, z: -30 } },
      { world: { x: -281, z: -9 } }
    ]
    },
    //Phase 3
    {
    id: 'white-spur',
    name: 'White Spur',
    status: 'phase-3',
    color: '#E9ECEC', // White Wool
    note: 'White Spur into Saline County',
    points: [
      { world: { x: -147, z: -24 } },
      { world: { x: -170, z: -24 } },
      { world: { x: -170, z: 1 } },
      { world: { x: -188, z: 19 } },
      { world: { x: -265, z: 19 } },
      { world: { x: -283, z: 1 } },
      { world: { x: -371, z: 1 } },
      { world: { x: -389, z: 1 } },
      { world: { x: -389, z: 46 } },
      { world: { x: -419, z: 46 } }
    ]
    },
    {
    id: 'black-spur',
    name: 'Black Spur',
    status: 'phase-3',
    color: '#1D1D21', // Black Wool
    note: 'Black line spur - Past portal and stables, Northwest toward Portlandia',
    points: [
      { world: { x: -128, z: -75 } },
      { world: { x: -128, z: -80 } },
      { world: { x: -153, z: -80 } },
      { world: { x: -162, z: -89 } },
      { world: { x: -190, z: -89 } },
      { world: { x: -200, z: -99 } },
      { world: { x: -200, z: -119 } },
      { world: { x: -226, z: -119 } },
      { world: { x: -259, z: -152 } },
      { world: { x: -259, z: -173 } }
    ]
    },
    {
    id: 'pink-spur',
    name: 'Pink Spur',
    status: 'phase-3',
    color: '#ED8DAC', // Pink Wool
    note: 'Pink Spur heading North from DTLR',
    points: [
      { world: { x: -45, z: -88 } },
      { world: { x: -45, z: -105 } },
      { world: { x: -11, z: -139 } },
      { world: { x: -11, z: -220 } },
      { world: { x: -11, z: -253 } },
      { world: { x: -35, z: -277 } },
      { world: { x: -35, z: -327 } },
      { world: { x: -44, z: -327 } }
    ]
    },
    {
    id: 'dark-gray-connector',
    name: 'Dark Gray Connector',
    status: 'phase-3',
    color: '#3E4447', // Gray Wool
    note: 'Connects Dustwater and Argenta (Dark Blue line)',
    points: [
      { world: { x: 60, z: 84 } },
      { world: { x: 60, z: 70 } },
      { world: { x: 74, z: 56 } },
      { world: { x: 74, z: -27 } },
      { world: { x: 103, z: -27 } },
      { world: { x: 103, z: -75 } }
    ]
    },
    {
    id: 'brown-spur',
    name: 'Brown Spur',
    status: 'phase-3',
    color: '#724728', // Brown Wool
    note: 'Brown Spur South past Badlands Bulge towards Louisiana',
    points: [
      { world: { x: -104, z: -12 } },
      { world: { x: -104, z: 28 } },
      { world: { x: -93, z: 39 } },
      { world: { x: -93, z: 56 } },
      { world: { x: -117, z: 56 } },
      { world: { x: -117, z: 91 } },
      { world: { x: -122, z: 91 } },
      { world: { x: -122, z: 159 } },
      { world: { x: -136, z: 173 } },
      { world: { x: -167, z: 173 } },
      { world: { x: -179, z: 185 } }
    ]
    },
  ],
  //-------------------------------------------
  // POIs
  //-------------------------------------------
  pois: [
   
    // Tier: Region
    //-------------------------------------------
    {
      id: 'dickies-dunes',
      label: 'Dickies\u2122 Dunes',
      world: { x: 76, z: 1, y: 64 },
      icon: 'region',
      tier: 'region',
      jumpTo: true,
      jumpScale: 3,
      note: 'Wear \'em your way'
    },
    {
    id: 'saline-county',
    label: 'Saline County',
    world: { x: -342, z: 59 },
    icon: 'region',
    tier: 'region',
    jumpTo: false,
    jumpScale: 3,
    note: 'Rubens vs Rustlers'
    },
    {
    id: 'north-little-rock',
    label: 'North Little Rock',
    world: { x: -53, z: -213 },
    icon: 'region',
    tier: 'region',
    jumpTo: true,
    jumpScale: 3,
    note: 'It\'s a great day to be at...'
    },
    {
      id: 'Aleutia',
      label: 'Aleutia',
      world: { x: -404, z: -504, y: 70 },
      icon: 'region',
      tier: 'region',
      jumpTo: true,
      jumpScale: 3,
      note: 'The Wild Northwest'
    },
    {
      id: 'louisiana',
      label: 'Free State of Louisiana',
      world: { x: -394, z: 351, y: 63 },
      icon: 'region',
      tier: 'region',
      jumpTo: true,
      jumpScale: 3,
      note: 'Da bah-you'
    },
    {
    id: 'portlandia',
    label: 'Portlandia',
    world: { x: -453, z: -220 },
    icon: 'region',
    tier: 'region',
    jumpTo: false,
    jumpScale: 3,
    note: 'Keep it weird'
    },
    {
    id: 'gutash-badlands',
    label: 'Gutash Badlands',
    world: { x: 325, z: 432 },
    icon: 'region',
    tier: 'region',
    jumpTo: false,
    jumpScale: 3,
    note: 'G\'s the boss \'round here'
    },
    {
    id: 'jeet-badlands',
    label: 'Jeet Badlands',
    world: { x: 329, z: 201 },
    icon: 'region',
    tier: 'region',
    jumpTo: false,
    jumpScale: 3,
    note: 'Jeet\'s the boss \'round here'
    },
    {
    id: 'the-green-place',
    label: 'The Green Place',
    world: { x: 529, z: 341 },
    icon: 'region',
    tier: 'region',
    jumpTo: true,
    jumpScale: 3,
    note: 'Rest here Furiousa'
    },

    // Tier: Major
    //-------------------------------------------
    {
      id: 'haven-harbour',
      label: 'Haven Harbour',
      world: { x: -132, z: -46, y: 63 },
      icon: 'ship',
      owner: 'allied',
      tier: 'major',
      jumpTo: true,
      jumpScale: 4,
      note: 'Protected inland hub'
    },

    // Tier: Minor
    //-------------------------------------------
    {
      id: 'harbour-base-cam',
      label: 'CAM',
      world: { x: -129, z: -64, y: 64 },
      icon: 'shieldCat',
      owner: 'cam',
      tier: 'minor',
      jumpTo: false,
      note: 'Harbour Base - Cody | (Orange & Red Link)'
    },
    {
      id: 'harbour-base-ble',
      label: 'BLE',
      world: { x: -114, z: -29, y: 64 },
      icon: 'shieldDog',
      owner: 'ble',
      tier: 'minor',
      jumpTo: false,
      note: 'Harbour Base - "Let\'s Go" Brandon | (Purple & Yellow [& future Green] Link)'
    },
    {
      id: 'harbour-base-axk',
      label: 'AXK',
      world: { x: -139, z: -29, y: 64 },
      icon: 'shieldQuartered',
      owner: 'axk',
      tier: 'minor',
      jumpTo: false,
      note: 'Harbour Base - Austin | (Yellow & Orange Link)'
    },
    {
      id: 'harbour-base-jwb',
      label: 'JWB',
      world: { x: -109, z: -74, y: 64 },
      icon: 'shieldHeart',
      owner: 'jwb',
      tier: 'minor',
      jumpTo: false,
      note: 'Harbour Base - Will | (Magenta & Red Link)'
    },
    {
      id: 'dtlr',
      label: 'DTLR',
      world: { x: -54, z: -86, y: 68 },
      icon: 'bell',
      tier: 'minor',
      jumpTo: true,
      jumpScale: 4,
      note: 'Downtown Little Rock - Home Village'
    },
    {
      id: 'argenta',
      label: 'Argenta',
      world: { x: 101, z: -154, y: 72 },
      icon: 'bell',
      tier: 'minor',
      jumpTo: true,
      jumpScale: 4,
      note: 'Village'
    },
    {
      id: 'dustwater',
      label: 'Dustwater',
      world: { x: 51, z: 91, y: 65 },
      icon: 'bell',
      tier: 'minor',
      jumpTo: true,
      jumpScale: 4,
      note: 'Village'
    },
    {
      id: 'mirage-metro',
      label: 'Mirage Metro',
      world: { x: 191, z: 246, y: 64 },
      icon: 'bell',
      tier: 'minor',
      jumpTo: true,
      jumpScale: 4,
      note: 'Village - Southeast coast of Mar Mirage'
    },
    {
    id: 'marshpoint',
    label: 'Marshpoint',
    world: { x: 371, z: -334 },
    icon: 'bell',
    tier: 'minor',
    jumpTo: false,
    jumpScale: 4,
    note: 'Village'
    },
    {
    id: 'highgrass',
    label: 'Highgrass',
    world: { x: 470, z: -495 },
    icon: 'bell',
    tier: 'minor',
    jumpTo: false,
    jumpScale: 4,
    note: 'Village with Pillagers next door'
    },
    
    // Tier: Local
    //-------------------------------------------
    
    //Landmarks & Misc
    {
    id: 'metro-mound',
    label: 'Metro Mound',
    world: { x: 260, z: 204 },
    icon: 'landmark',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: ''
    },

    // Extra-HH Bases
    {
      id: 'western-forrest-jwb',
      label: '',
      world: { x: -374, z: 3, y: 67 },
      icon: 'shieldHeart',
      owner: 'jwb',
      tier: 'local',
      jumpTo: false,
      note: 'Pale Forrest Base - JWB'
    },
    {
      id: 'base-cam-badlands-bulge',
      label: '',
      world: { x: -149, z: 131, y: 66 },
      icon: 'shieldCat',
      owner: 'cam',
      tier: 'local',
      jumpTo: false,
      note: 'Badlands Bulge Base - CAM'
    },
    {
    id: 'bullet-farm',
    label: '',
    world: { x: 522, z: 432 },
    icon: 'shieldCat',
    owner: 'cam',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Iron farming base'
    },
    {
    id: 'bullet-farm-satellite',
    label: '',
    world: { x: 566, z: 480 },
    icon: 'shieldCat',
    owner: 'cam',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Iron farming base - satellite'
    },
    
    // Trial Chambers
    {
    id: 'trial-chamber-000',
    label: '',
    world: { x: -227, z: -54, y:-40 },
    icon: 'swords',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Take water-level cave entrance or Birch \'camp\' area lead straight down spiraling down to y=-40'
    },

    // Farms
    {
      id: 'farm-haven-harbour',
      label: '',
      world: { x: -114, z: -54, y: 64 },
      icon: 'wheat',
      tier: 'local',
      jumpTo: false,
      note: 'Haven Harbor Public Farm (Wheat, Potatoes, Carrots, Beets)'
    },

    //Ocean Monuments
    {
    id: 'ocean-monument-mar-mirage',
    label: '',
    world: { x: 74, z: 353 },
    icon: 'oceanMonument',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: ''
    },

    //Shipwrecks

    //Witch Huts
    
    //Mushroom Islands
    {
    id: 'mushroom-island-aleutia',
    label: '',
    world: { x: -203, z: -540 },
    icon: 'landmark',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Mushroom Island hiding just inside the Aleutian icebergs. Ocean Monument neighbors to the East.'
    },
    
    // Pillager Outposts
    {
      id: 'pillagers-badlands-bulge',
      label: '',
      world: { x: -119, z: 116, y: 74 },
      icon: 'fort',
      tier: 'local',
      jumpTo: false,
      note: 'Badlands Bulge Pillager Outpost'
    },
      {
    id: 'lakeside-pillagers',
    label: '',
    world: { x: 492, z: 413 },
    icon: 'fort',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Steep, extruded, cliff-side outpost. Eastern shore. \"There, in The Citadel, you\'ll find Immorten Joe.\"'
    },
    {
    id: 'highgrass-pillagers',
    label: '',
    world: { x: 465, z: -495 },
    icon: 'fort',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Pillagers with Village next door'
    },
    
    // Portals
    {
      id: 'portal_000',
      label: '',
      world: { x: -138, z: -80, y: 64 },
      icon: 'portalLit',
      tier: 'local',
      jumpTo: false,
      note: 'First Netherportal'
    },
    {
    id: 'nether-portal-001',
    label: '',
    world: { x: 366, z: -244 },
    icon: 'portalLit',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Opened portal made by Will - approx location mapped - exact is 1404, 64, -987'
    },
    {
      id: 'portal_002',
      label: 'Stronghold Netherportal',
      world: { x: -35, z: -905, y: 62 },
      icon: 'portalLit',
      tier: 'local',
      jumpTo: true,
      note: 'Netherportal that drops you in/on Stronghold'
    },
    {
    id: 'nether-portal-003',
    label: '',
    world: { x: 212, z: 190 },
    icon: 'portalUnlit',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Unopened portal on the coast north of Mirage Metro'
    },
    {
    id: 'nether-portal-004',
    label: '',
    world: { x: -284, z: 36 },
    icon: 'portalUnlit',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Unlit - scavenged'
    },
    
    // Mines
    {
    id: 'harbour-scar',
    label: '',
    world: { x: -103, z: -63, y: 30},
    icon: 'cave',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Scar with cave and connections - heavily explored'
    },
    {
      id: 'mine-002-dustwater-north',
      label: '',
      world: { x: 51, z: 76, y: 58 },
      icon: 'cave',
      tier: 'local',
      jumpTo: false,
      note: 'Deep, waterfall-accessible mine just north of Dustwater - part sulfur/cinnabar, winds out under Mar Mirage, contains Amethyst Junction'
    },
    {
      id: 'mine-003-se-badlands-channelside',
      label: '',
      world: { x:340, z: 360, y: 63 },
      icon: 'mineshaft',
      tier: 'local',
      jumpTo: false,
      note: 'Dark oak cliffside mineshaft -  probly 40% raided'
    },
    {
      id: 'mine-004-se-badlands-lakeside',
      label: '',
      world: { x: 445, z: 388, y: 60 },
      icon: 'mineshaft',
      tier: 'local',
      jumpTo: false,
      note: 'Dark oak, lakeside - probly 20% raided'
    },
    {
    id: 'jeet-badlands-mineshaft',
    label: '',
    world: { x: 335, z: 154 },
    icon: 'mineshaft',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'unexplored'
    }
  ]
};