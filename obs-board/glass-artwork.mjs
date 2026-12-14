// Paths use the 98px squares in the supplied reference, including their margins.
// Keep the silhouette stroke opaque while the board shows through the glass.
const pieces = {
  P: `
    <path d="M42 40.5A11.7 11.7 0 1 1 56 40.5Z" fill="url(#orb)"/>
    <path class="shine" d="M40 31Q40 23 48 22Q43 24 40 31"/>
    <path d="M43 48Q41 64 32 71.5H66Q57 64 55 48Z"/>
    <path d="M40 40.5H58C67 40.5 67 48 58 48H40C31 48 31 40.5 40 40.5Z" fill="url(#rim)"/>
    <path d="M25 80Q22 74 28 71.5H70Q76 74 73 80Z" fill="url(#rim)"/>
    <rect x="24.5" y="80" width="49" height="8.5" rx="2.5" fill="url(#rim)"/>`,
  R: `
    <path d="M28 40Q49 41 70 40L70.5 70.65Q49 68.35 27.5 70.65Z"/>
    <path d="M20.5 19H33.5V25.5H41.5L43.5 19H54.5L56.5 25.5H64.5V19H77.5V32.5L70 40Q49 41 28 40L20.5 32.5Z"/>
    <path d="M16 88.5V80L23.5 79L24.5 71Q49 68 73.5 71L74.5 79L82 80V88.5Z" fill="url(#rim)"/>
    <path class="shine" d="M26 79Q49 74 72 79Q49 76 26 79M31 42L32 68L36 67L34 42Z"/>`,
  N: `
    <path d="M30 88.5C27 77 38 68 49 59Q53 56 51 50C45 55 40 55 35 60L25 70C21 74 17 72 13 68C9 64 10 59 13 54L23 39Q24 32 31 27C25 16 29 14 39 21L42 13Q44 8 51 19C79 17 90 52 85 88.5Z"/>
    <path class="shade" d="M52 20Q82 34 82 86H85Q92 20 52 20M26 61Q49 53 48 39Q54 47 50 50Q40 54 35 59L25 69Q21 73 16 69Z"/>
    <path class="shine" d="M14 55L25 39Q27 30 39 25Q31 31 29 39ZM33 87Q30 77 50 61Q57 56 54 44C64 62 39 65 38 87Z"/>
    <path class="line" d="M31 27Q34 24 39 21M51 19L54 23M51 50Q53 44 48 39M14 69Q19 68 23 64"/>
    <path class="ink" d="M15.5 61C15 58 18 55 20.5 56Q20 60 15.5 61ZM32 37Q34 31 40 32Q38 39 32 37Z"/>
    <circle cx="36" cy="34.6" r=".9" fill="white" stroke="none"/>
    <path class="line" stroke-width="1.45" d="M55 26L59 23M59 29L64 25M63 32L68 27.5M67 35L72 30.5M70 39L75 34M73 43L78 38M75 47L79 43M77 51L81 47M78.5 55L82 51.5M80 59L83 56M81 63L83.5 60.5"/>`,
  // The collar starts at the mitre's lower contour. No rear edge inside the head.
  B: `
    <path d="M36 56L27 67Q49 80 71 67L62 56Q49 61 36 56Z" fill="url(#rim)" stroke="none"/>
    <path class="line" d="M36 56L27 67Q49 80 71 67L62 56M36.5 66Q49 71 61.5 66"/>
    <path d="M44.5 19A7 7 0 1 1 53.5 19C82 41 72 58.5 49 58.5S16 41 44.5 19Z" fill="url(#orb)"/>
    <path class="shine" d="M30 45Q28 36 43 24Q33 36 30 45M44.5 14Q45 9 50 9Q47 10 44.5 14"/>
    <path d="M46.25 28H51.75V36H60V41.5H51.75V50H46.25V41.5H38V36H46.25Z" fill="url(#rim)"/>
    <path d="M7 78Q15 71 32 76Q41 79 41 72.65Q49 74.35 57 72.65Q57 79 66 76Q83 71 91 78L84 88.5Q76 83 63 87.5Q53 91 49 83Q45 91 35 87.5Q22 83 14 88.5Z" fill="url(#rim)"/>`,
  Q: `
    <path d="M20.5 41Q49 28 77.5 41Q69 55 59 50Q55 48 51 34.5H47Q43 48 39 50Q29 55 20.5 41Z" fill="url(#orb)" stroke="none"/>
    <path class="line" d="M20.5 41Q33 35 47 34.5M51 34.5Q65 35 77.5 41"/>
    <path d="M14 29L17 57Q19 63 26 68Q49 61 72 68Q79 63 81 57L84 29C75 42 72 56 59 50Q54 48 49 21Q44 48 39 50C26 56 23 42 14 29Z"/>
    <circle cx="13" cy="23" r="5.9" fill="url(#orb)"/>
    <circle cx="49" cy="15.5" r="5.9" fill="url(#orb)"/>
    <circle cx="85" cy="23" r="5.9" fill="url(#orb)"/>
    <path d="M26 68Q49 60 72 68L78 83Q49 94 20 83Z" fill="url(#rim)"/>
    <path class="line" d="M31 73Q49 67 67 73M36 78Q49 74 62 78"/>`,
  K: `
    <path d="M46 26Q31 34 49 59Q67 34 52 26Q49 27 46 26Z" fill="url(#orb)"/>
    <circle cx="49" cy="20" r="6.6" fill="url(#orb)"/>
    <path d="M24.5 68C-9 51 23 21 38 36L49 59Q29 59 24.5 66Z" fill="url(#orb)"/>
    <path d="M73.5 68C107 51 75 21 60 36L49 59Q69 59 73.5 66Z" fill="url(#orb)"/>
    <path d="M24.5 66Q29 59 49 59Q69 59 73.5 66V83C70 90 28 90 24.5 83Z"/>
    <path class="line" d="M31 73Q49 67 67 73M36 78Q49 74 62 78"/>`,
};

function glassPiece(type, white) {
  const [bright, middle, edge] = white
    ? ["#fff", "#e8e7df", "#bcbab2"]
    : ["#a2a4a5", "#505153", "#333436"];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 98 98">
    <defs>
      <linearGradient id="body" x2="1" y2=".13">
        <stop stop-color="${middle}"/><stop offset=".24" stop-color="${bright}"/>
        <stop offset=".6" stop-color="${middle}"/><stop offset="1" stop-color="${edge}"/>
      </linearGradient>
      <linearGradient id="rim" x2=".87" y2=".42">
        <stop stop-color="${bright}"/><stop offset=".55" stop-color="${middle}"/>
        <stop offset="1" stop-color="${edge}"/>
      </linearGradient>
      <radialGradient id="orb" cx=".19" cy=".17" r=".94">
        <stop stop-color="${bright}"/><stop offset=".59" stop-color="${middle}"/>
        <stop offset="1" stop-color="${edge}"/>
      </radialGradient>
    </defs>
    <style>.ink{fill:#080808;fill-opacity:1;stroke:none}.shade{fill:#141926;opacity:.16;stroke:none}.line{fill:none}.shine{fill:white;opacity:.37;stroke:none}</style>
    <g fill="url(#body)" fill-opacity="${white ? .68 : .94}" stroke="#050505" stroke-width="1.68" stroke-linejoin="round" stroke-linecap="round">
      ${pieces[type]}
    </g>
  </svg>`;
  return "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64");
}

export function glassArtwork() {
  const artwork = {};
  for (const side of ["w", "b"])
    for (const type of "PNBRQK")
      artwork[side + type] = glassPiece(type, side === "w");
  return artwork;
}
