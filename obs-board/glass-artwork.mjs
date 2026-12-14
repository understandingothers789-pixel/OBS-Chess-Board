// Vector interpretations of the supplied Glass screenshots, in a 100-unit square.
const pieces = {
  P: `
    <circle cx="50" cy="31" r="13" fill="url(#orb)"/>
    <path d="M46 48Q43 69 32 78H68Q57 69 54 48Z"/>
    <rect x="33" y="42" width="34" height="8" rx="5" fill="url(#rim)"/>
    <rect x="23" y="77" width="54" height="10" rx="4" fill="url(#rim)"/>
    <rect x="22" y="87" width="56" height="9" rx="3" fill="url(#rim)"/>`,
  R: `
    <path d="M28 37H72L74 80H26Z"/>
    <path d="M18 18H32V25H43L45 17H55L57 25H68V18H82V33L73 41Q50 43 27 41L18 33Z" fill="url(#rim)"/>
    <path d="M13 96V87L21 85L23 76Q50 73 77 76L79 85L87 87V96Z" fill="url(#rim)"/>
    <path class="glint" d="M30 47L33 69L38 70Z"/>`,
  N: `
    <path d="M34 96Q28 85 43 71L57 59L56 50Q49 56 42 61L26 76Q20 81 19 74Q14 76 12 72Q9 73 8 68Q7 62 12 57L21 42Q21 35 29 28L26 19Q26 12 39 22L43 12Q45 5 53 18Q80 16 91 50Q97 69 94 96Z"/>
    <path class="line" d="M29 28L35 24M53 18L57 24M12 72L17 68M19 74L22 70M56 50L54 40"/>
    <path class="glint" d="M33 81Q35 75 57 58L59 49Q65 58 53 66L39 82L36 94Z"/>
    <path class="line" d="M59 25L62 22M63 27L67 24M67 30L71 26M70 33L75 29M73 36L78 32M76 40L81 35M79 44L84 39M81 48L86 43M83 52L88 47M85 56L90 52M86 61L91 57M87 66L92 62M88 71L92 68"/>
    <ellipse cx="36" cy="36" rx="3.5" ry="1.8" transform="rotate(-48 36 36)" fill="url(#eye)"/>
    <path class="line" d="M14 65L16 62"/>`,
  B: `
    <path d="M36 58L25 71Q50 83 75 71L64 58Z"/>
    <path d="M50 13Q26 30 25 46Q25 62 50 63Q75 62 75 46Q74 30 50 13Z" fill="url(#orb)"/>
    <circle cx="50" cy="12" r="7.5" fill="url(#orb)"/>
    <path d="M47 28H53V37H63V43H53V53H47V43H37V37H47Z" fill="url(#eye)"/>
    <path class="line" d="M36 71Q50 76 64 71"/>
    <path d="M3 84Q12 76 31 81Q49 88 50 78Q51 88 69 81Q88 76 97 84L89 96Q79 90 64 94Q55 97 50 90Q45 97 36 94Q21 90 11 96Z" fill="url(#rim)"/>`,
  Q: `
    <path d="M16 45Q50 24 84 45L74 73H26Z" fill="url(#orb)"/>
    <path d="M10 22L15 60L26 74Q50 66 74 74L85 60L90 22Q76 57 61 54Q54 53 50 14Q46 53 39 54Q24 57 10 22Z"/>
    <circle cx="10" cy="22" r="6.5" fill="url(#orb)"/>
    <circle cx="50" cy="14" r="6.5" fill="url(#orb)"/>
    <circle cx="90" cy="22" r="6.5" fill="url(#orb)"/>
    <path d="M26 73Q50 64 74 73L82 90Q50 102 18 90Z" fill="url(#rim)"/>
    <path class="line" d="M29 79Q50 72 71 79M35 84Q50 79 65 84"/>`,
  K: `
    <path d="M50 21Q31 30 50 66Q69 30 50 21Z" fill="url(#orb)"/>
    <circle cx="50" cy="19" r="7.5" fill="url(#orb)"/>
    <path d="M24 74C-8 60 11 25 31 33Q40 36 50 64L49 75Z" fill="url(#orb)"/>
    <path d="M76 74C108 60 89 25 69 33Q60 36 50 64L51 75Z" fill="url(#orb)"/>
    <path d="M23 71Q50 55 77 71V91Q50 102 23 91Z"/>
    <path class="line" d="M27 78Q50 70 73 78M32 84Q50 78 68 84"/>`,
};

function glassPiece(type, white) {
  const [bright, middle, edge, eye] = white
    ? ["#ffffff", "#efece1", "#b7b1a6", "#242424"]
    : ["#aaaead", "#515657", "#151918", "#dadfdb"];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="body" x2="1" y2=".18">
        <stop stop-color="${middle}"/><stop offset=".24" stop-color="${bright}"/>
        <stop offset=".67" stop-color="${middle}"/><stop offset="1" stop-color="${edge}"/>
      </linearGradient>
      <linearGradient id="rim" x2=".72" y2=".64">
        <stop stop-color="${bright}"/><stop offset=".53" stop-color="${middle}"/>
        <stop offset="1" stop-color="${edge}"/>
      </linearGradient>
      <radialGradient id="orb" cx=".27" cy=".22" r=".86">
        <stop stop-color="${bright}"/><stop offset=".48" stop-color="${middle}"/>
        <stop offset="1" stop-color="${edge}"/>
      </radialGradient>
      <linearGradient id="eye"><stop stop-color="${eye}"/></linearGradient>
    </defs>
    <style>.line{fill:none;stroke-width:1.8}.glint{fill:white;opacity:.36;stroke:none}</style>
    <g fill="url(#body)" fill-opacity="${white ? 0.79 : 0.92}" stroke="#101212" stroke-width="2.15" stroke-linejoin="round" stroke-linecap="round">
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
