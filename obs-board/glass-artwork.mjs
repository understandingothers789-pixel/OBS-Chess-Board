// Paths use the 98px squares in the supplied reference, including their margins.
// Keep the silhouette stroke opaque while the board shows through the glass.
const pieces = {
  P: `
    <circle cx="49" cy="31" r="11.6" fill="url(#orb)"/>
    <path d="M43 47Q41 64 32 72H66Q57 64 55 47Z"/>
    <path d="M34 46C29 39 42 40.5 49 40.5S69 39 64 46Q62 49 49 48Q36 49 34 46Z" fill="url(#rim)"/>
    <path d="M25 80Q22 74 28 71.5H70Q76 74 73 80Z" fill="url(#rim)"/>
    <rect x="24.5" y="80" width="49" height="8.5" rx="2.5" fill="url(#rim)"/>`,
  R: `
    <path d="M28 39H70L70.5 72H27.5Z"/>
    <path d="M20.5 19H33.5V25.5H41.5L43.5 19H54.5L56.5 25.5H64.5V19H77.5V32.5L70 40Q49 41 28 40L20.5 32.5Z"/>
    <path d="M16 88.5V80L23.5 79L24.5 71Q49 68 73.5 71L74.5 79L82 80V88.5Z" fill="url(#rim)"/>
    <path class="shine" d="M26 79Q49 74 72 79Q49 76 26 79M30 42L34 65L39 68Z"/>`,
  N: `
    <path d="M30 88.5C25 78 38 68 49 58Q52 56 50 51Q39 58 24 71Q19 75 18 69Q13 72 11.5 65Q10 61 14 55L23 40Q23 34 30 27C25 17 28 14 39 21L42 13Q44 8 51 19C80 16 90 53 85 88.5Z"/>
    <path class="shine" d="M13 59L25 40Q26 32 38 25L29 40L25 43ZM32 87Q30 75 51 59Q55 56 52 43Q61 55 51 63Q37 75 37 87Z"/>
    <path class="line" d="M30 27L35 24M51 19L54 23M14 70L18 66M18 69L22 66M50 51Q51 45 48 39M15 62L17 60"/>
    <path class="line" d="M55 25L58 22M59 27L62 24M62 30L66 26M65 33L70 28M68 36L73 31M71 39L76 34M73 42L78 37M75 46L80 41M77 50L81 46M79 54L82 51M80 58L83 55M81 62L83 60M81 65L82 64"/>
    <ellipse cx="35.7" cy="36" rx="2.9" ry="1.45" transform="rotate(-48 35.7 36)" fill="url(#rim)"/>`,
  B: `
    <path d="M37 55L26.5 67Q49 80 70.5 67L60 55Z" fill="url(#rim)"/>
    <path class="line" d="M36 66Q49 71 61 66"/>
    <path d="M44 19A7 7 0 1 1 53.5 19C82 41 71 59 49 58.5C26 59 15 41 44 19Z" fill="url(#orb)"/>
    <path d="M46 28H51.5V36H59.5V41.5H51.5V50H46V41.5H37.5V36H46Z" fill="url(#rim)"/>
    <path d="M6 78Q14 71 31 76Q41 80 40 73Q49 75 57 73Q56 80 66 76Q83 71 90 78L83 88.5Q75 83 62 87.5Q52 91 48 83Q45 91 34 87.5Q21 83 13 88.5Z" fill="url(#rim)"/>`,
  Q: `
    <path d="M20 42Q49 27 78 42Q72 56 59 50Q55 49 52 35H46Q43 49 39 50Q26 56 20 42Z" fill="url(#orb)"/>
    <path d="M14 29L17 57Q19 63 26 68Q49 61 72 68Q79 63 81 57L84 29C75 42 72 56 59 50Q54 48 49 21Q44 48 39 50C26 56 23 42 13 24Z"/>
    <circle cx="13" cy="23" r="5.9" fill="url(#orb)"/>
    <circle cx="49" cy="15.5" r="5.9" fill="url(#orb)"/>
    <circle cx="85" cy="23" r="5.9" fill="url(#orb)"/>
    <path d="M26 68Q49 60 72 68L78 83Q49 94 20 83Z" fill="url(#rim)"/>
    <path class="line" d="M31 73Q49 67 67 73M36 78Q49 74 62 78"/>`,
  K: `
    <path d="M49 25Q30 33 49 60Q68 33 49 25Z" fill="url(#orb)"/>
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
    <style>.line{fill:none}.shine{fill:white;opacity:.28;stroke:none}</style>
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
