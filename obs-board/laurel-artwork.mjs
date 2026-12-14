// Original vector miniatures. Both courts share silhouettes and contrasting inlays.
const figures = {
  P: `
    <path d="M29 82Q30 70 40 64L41 54H59L60 64Q70 70 71 82Z"/>
    <circle cx="50" cy="41" r="16"/>
    <path class="shade" d="M36 38Q50 46 64 38L60 51L50 58L40 51Z"/>
    <path class="metal" d="M34 36L46 39L50 29L54 39L66 36L62 43L53 45L50 55L47 45L38 43Z"/>
    <path d="M29 64Q32 54 41 54L50 61L59 54Q68 54 71 64L59 67L50 78L41 67Z"/>
    <path class="metal" d="M50 57L56 63L50 71L44 63Z"/>
    <path class="shine" d="M38 34Q41 28 48 28M33 78L39 69"/>`,
  R: `
    <path d="M24 80L31 68L34 36H66L69 68L76 80Z"/>
    <path class="facet" d="M57 40L65 37L68 69L74 79H59Z"/>
    <path d="M20 15H33V27H42V13H58V27H67V15H80L77 35L66 44H34L23 35Z"/>
    <path class="metal" d="M27 36L50 40L73 36L66 45H34Z"/>
    <path class="shade" d="M41 79V63Q41 56 50 50Q59 56 59 63V79Z"/>
    <path class="trim" d="M46 77V63L50 57L54 63V77M33 69L25 79M67 69L75 79"/>
    <path class="shine" d="M24 19L26 32L37 35M46 17V27M38 49L36 65"/>`,
  N: `
    <path d="M25 81Q27 70 44 57L50 45L34 49L23 59L12 55L10 46L26 28L32 23L31 9L44 17L54 8L56 19Q76 21 84 40L77 39L86 57L79 54Q82 69 74 81Z"/>
    <path class="facet" d="M55 22Q78 39 69 76H45Q67 56 55 22Z"/>
    <path class="fine" d="M53 21Q71 25 78 36L63 33Q75 39 79 50L65 44Q72 55 71 64L59 52Q61 34 53 21Z"/>
    <path class="shade" d="M27 35L41 28L36 37L29 39Z"/>
    <circle cx="33" cy="35" r="2" class="spark"/>
    <path class="metal" d="M18 38L23 34L35 48L29 53ZM42 18L50 20L57 42L51 48L46 32Z"/>
    <path class="trim" d="M32 49Q52 66 61 38M32 76Q49 71 54 56"/>
    <circle class="metal" cx="52" cy="44" r="5"/>
    <path class="ink" d="M16 48L19 46M17 54L22 53"/>
    <path class="shine" d="M28 30L37 23M37 73Q51 62 53 53"/>`,
  B: `
    <path d="M25 81Q39 72 40 55H60Q61 72 75 81Z"/>
    <path d="M50 12Q21 34 31 50Q35 59 50 61Q74 57 71 40L65 28L48 46L44 42L60 21Z"/>
    <path class="facet" d="M65 32Q69 49 48 57Q77 55 65 32Z"/>
    <circle class="metal" cx="50" cy="12" r="5"/>
    <path d="M30 56L50 62L70 56L65 65L50 69L35 65Z"/>
    <path class="metal" d="M50 53L56 62L50 74L44 62Z"/>
    <path class="shine" d="M35 43Q34 36 44 25M34 78L41 71"/>
    <path class="trim" d="M58 72L65 78"/>`,
  Q: `
    <path d="M24 80Q35 67 29 54L16 24L37 42L32 14L46 35L50 8L54 35L68 14L63 42L84 24L71 54Q65 67 76 80Z"/>
    <path class="facet" d="M55 42L66 31L62 48L76 38L65 58L58 75H50Z"/>
    <path class="fine" d="M29 55Q35 42 50 48Q65 42 71 55L64 64H36Z"/>
    <path class="metal" d="M28 55L44 59L50 45L56 59L72 55L66 65L50 70L34 65Z"/>
    <path class="gem" d="M50 54L55 62L50 68L45 62Z"/>
    <path class="shine" d="M24 36L34 50M37 70L32 77"/>
    <g class="metal"><circle cx="16" cy="24" r="4"/><circle cx="32" cy="14" r="4"/><circle cx="50" cy="9" r="5"/><circle cx="68" cy="14" r="4"/><circle cx="84" cy="24" r="4"/></g>`,
  K: `
    <path class="metal" d="M45 29V20H35V11H45V4H55V11H65V20H55V29Z"/>
    <path d="M25 81L30 69Q10 48 17 34Q24 23 41 29L50 24L59 29Q76 23 83 34Q90 48 70 69L75 81Z"/>
    <path class="fine" d="M30 66Q19 43 23 37Q30 31 41 36L50 60L59 36Q70 31 77 37Q81 43 70 66L65 51L50 73L35 51Z"/>
    <path class="shade" d="M33 43L50 32L67 43L62 64L50 76L38 64Z"/>
    <path class="metal" d="M32 43L50 30L68 43L63 49L54 46L50 64L46 46L37 49Z"/>
    <path class="gem" d="M50 33L55 40L50 47L45 40Z"/>
    <path class="shine" d="M22 39Q24 32 34 33M40 53L45 55M60 53L55 55"/>
    <path d="M26 68L50 76L74 68L77 82H23Z"/>`,
};

function miniature(type, white) {
  const [light, body, shadow, line, jewel] = white
    ? ["#fffef1", "#f6eed5", "#a6b4a3", "#202e2b", "#087861"]
    : ["#508c72", "#185441", "#092f28", "#071f1c", "#99f5cd"];
  const pawn = type === "P";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="body" x2="1" y2=".25">
        <stop stop-color="${shadow}"/><stop offset=".26" stop-color="${light}"/>
        <stop offset=".52" stop-color="${body}"/><stop offset="1" stop-color="${shadow}"/>
      </linearGradient>
      <linearGradient id="gold" x2=".8" y2="1">
        <stop stop-color="#fff4ab"/><stop offset=".52" stop-color="#efbe60"/><stop offset="1" stop-color="#ab6e26"/>
      </linearGradient>
    </defs>
    <style>
      .facet{fill:${shadow};stroke:none}
      .fine{stroke-width:2}
      .metal{fill:url(#gold);stroke-width:1.8}
      .gem{fill:${jewel};stroke-width:1.6}
      .shade{fill:#102f2b;stroke-width:2}
      .spark{fill:#fff7bf;stroke:none}
      .shine,.trim,.ink{fill:none;stroke-width:2.4}
      .shine{stroke:${white ? "#fff" : "#9ed6b2"}}
      .trim{stroke:#d8ad55}
    </style>
    <g fill="url(#body)" stroke="${line}" stroke-width="3.7" stroke-linejoin="round" stroke-linecap="round">
      ${figures[type]}
      <g transform="${pawn ? "translate(11 0) scale(.78 1)" : "translate(0 0)"}">
        <path d="M17 92Q17 79 27 79H73Q83 79 83 92Z"/>
        <path class="trim" d="M22 88H78"/>
        <path class="shine" d="M26 83H49"/>
      </g>
    </g>
  </svg>`;
  return "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64");
}

export function laurelArtwork() {
  const pieces = {};
  for (const side of ["w", "b"])
    for (const type of "PNBRQK")
      pieces[side + type] = miniature(type, side === "w");
  return pieces;
}
