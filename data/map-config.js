window.MAP_CONFIG = {
  mapSize: 2048,
  minScale: 0.2,
  maxScale: 5,
  regionFadeScale: 2.2,
  // Local (Tier 4) markers appear once zoom reaches or exceeds this scale
  localMinScale: 2.0,
  // Calibrates in-game (X, Z) -> stage (pxX, pxY).
  // Tune scale / originX / originZ / skewX / skewZ as you gather ground-truth points.
  coordCalibration: {
    scale: 1,       // map pixels per Minecraft block
    originX: 1024,  // stage X pixel corresponding to in-game X = 0
    originZ: 1024,  // stage Y pixel corresponding to in-game Z = 0
    skewX: 0,       // optional small adjustment for stitched map drift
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
    region: `
      <g transform="translate(1.4, 0) scale(0.046875)" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="28" stroke-linejoin="round" stroke-linecap="round">
        <path d="M0 64C0 46.3 14.3 32 32 32H96c17.7 0 32 14.3 32 32H320c0-17.7 14.3-32 32-32h64c17.7 0 32 14.3 32 32v64c0 17.7-14.3 32-32 32H384.3l-4.5 7.9-28.4 49.7c.4 2.1 .6 4.2 .6 6.4v64c0 2.2-.2 4.3-.6 6.4l28.4 49.7 4.5 7.9H416c17.7 0 32 14.3 32 32v64c0 17.7-14.3 32-32 32H352c-17.7 0-32-14.3-32-32H128c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32V384c0-17.7 14.3-32 32-32V160c-17.7 0-32-14.3-32-32V64zM322.2 372.3L292.3 320H256c-17.7 0-32-14.3-32-32V224c0-17.7 14.3-32 32-32h36.3l29.9-52.3c-1.4-3.6-2.2-7.5-2.2-11.7H128c0 17.7-14.3 32-32 32V352c17.7 0 32 14.3 32 32H320c0-4.1 .8-8.1 2.2-11.7zM48 80v32H80V80H48zm320 0v32h32V80H368zM80 400H48v32H80V400zm288 0v32h32V400H368zM304 240H272v32h32V240z" />
      </g>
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
    doorClosed: `
      <path d="M7.8 3.2A3.6 3.6 0 0 0 4.2 6.8v11.8H2.8a1.4 1.4 0 1 0 0 2.8h18.4a1.4 1.4 0 1 0 0-2.8h-1.4V6.8a3.6 3.6 0 0 0-3.6-3.6H7.8zm8.6 8.6a1.35 1.35 0 1 1 0 2.7 1.35 1.35 0 0 1 0-2.7z" fill="currentColor"/>
    `,
    doorOpen: `
      <path d="M13.5 2.8c.7-.2 1.4.3 1.4 1v17.6H3.8a1.4 1.4 0 1 1 0-2.8h1.5V6.6c0-1.1.7-2 1.8-2.3l6.4-1.5zm3.4 2.9h2.2c1.7 0 3.1 1.4 3.1 3.1v9.8h1.3a1.4 1.4 0 1 1 0 2.8h-2.5c-.9 0-1.6-.7-1.6-1.6V8.8c0-.2-.2-.3-.3-.3h-2.4V5.7zM10.4 11c-.6 0-1.1.7-1.1 1.6s.5 1.6 1.1 1.6 1.1-.7 1.1-1.6-.5-1.6-1.1-1.6z" fill="currentColor"/>
    `,
    oilWell: `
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
  // Supports in-game coords via world: { x, z, y } (translated to stage pixels),
  // or legacy direct stage { x, y }. Optional `y` stores altitude for future use.
  pois: [
    //-------------------------------------------
    // Tier: Region
    //-------------------------------------------
    {
      id: 'endless-desert',
      label: 'Endless Desert',
      world: { x: 76, z: 1, y: 64 },
      icon: 'region',
      tier: 'region',
      jumpTo: true,
      jumpScale: 3,
      note: 'At least it feels endless...'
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
    note: ''
    },
    {
    id: 'gutash-wastelands',
    label: 'Gutash Wastelands',
    world: { x: 325, z: 432 },
    icon: 'region',
    tier: 'region',
    jumpTo: false,
    jumpScale: 3,
    note: 'G\'s the boss \'round here'
    },
    {
    id: 'jeet-wastelands',
    label: 'Jeet Wastelands',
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
    jumpTo: false,
    jumpScale: 3,
    note: 'Rest here Furiousa'
    },

    //-------------------------------------------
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

    //-------------------------------------------
    // Tier: Minor
    //-------------------------------------------
    // Harbour Bases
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

    // Villages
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

    //-------------------------------------------
    // Tier: Local
    //-------------------------------------------
    
    //Trial Chambers
    {
    id: 'trial-chamber-000',
    label: 'Trial Chamber 000',
    world: { x: -227, z: -54, y:-40 },
    icon: 'swords',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Water-level cave entrance or Birch \'camp\' area lead straight down spiraling'
    },
    
    // Extra-HH Bases
    {
    id: 'bullet-town',
    label: 'Bullet Town',
    world: { x: 522, z: 432 },
    icon: 'shieldCat',
    owner: 'cam',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Iron farming base'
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
      id: 'western-forrest-jwb',
      label: '',
      world: { x: -374, z: 3, y: 67 },
      icon: 'shieldHeart',
      owner: 'jwb',
      tier: 'minor',
      jumpTo: false,
      note: 'Pale Forrest Base - JWB'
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
    note: 'Steep, cliff-side outpost. Eastern shore. There, in The Citadel, you\'ll find Immorten Joe.'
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
      label: 'Portal_000',
      world: { x: -138, z: -80, y: 64 },
      icon: 'doorClosed',
      tier: 'local',
      jumpTo: false,
      note: 'First Netherportal'
    },
    {
    id: 'nether-portal-001',
    label: 'Nether Portal 001',
    world: { x: 366, z: -244 },
    icon: 'doorOpen',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Opened portal made by Will - approx location mapped - exact is 1404, 64, -987'
    },
    {
      id: 'portal_002',
      label: 'Portal_002',
      world: { x: -24, z: -774, y: 42 },
      icon: 'doorClosed',
      tier: 'local',
      jumpTo: false,
      note: 'Stronghold Netherportal'
    },
    {
    id: 'nether-portal-003',
    label: 'Nether Portal 003',
    world: { x: 212, z: 190 },
    icon: 'doorOpen',
    tier: 'local',
    jumpTo: false,
    jumpScale: 4,
    note: 'Unopened portal on the coast north of Mirage Metro'
    },
    
    // Mines
    {
      id: 'mine-002-dustwater-north',
      label: '',
      world: { x: 51, z: 76, y: 58 },
      icon: 'minecart',
      tier: 'local',
      jumpTo: false,
      note: 'Deep, waterfall-accessible mine just north of Dustwater - part sulfur/cinnabar, winds out under Mar Mirage, contains Amethyst Junction'
    },
    {
      id: 'mine-003-se-badlands-channelside',
      label: '',
      world: { x:340, z: 360, y: 63 },
      icon: 'minecart',
      tier: 'local',
      jumpTo: false,
      note: 'Dark oak cliffside mineshaft -  probly 40% raided'
    },
    {
      id: 'mine-004-se-badlands-lakeside',
      label: '',
      world: { x: 445, z: 388, y: 60 },
      icon: 'minecart',
      tier: 'local',
      jumpTo: false,
      note: 'Dark oak lakeside - probly 20% raided'
    }
  ]
};