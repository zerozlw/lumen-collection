/* =====================================================================
   拾光集 · LUMEN — original stylised colour plates for David Hockney works
   (Hockney's paintings are still in copyright, so the site does not
   reproduce them; these flat-colour SVG studies merely echo each work's
   palette and composition. No <defs>/ids on purpose — plates repeat.)
   ===================================================================== */

const PLATES = {
  /* A Bigger Splash — blue sky, pink patio, yellow board, white splash */
  splash: [
    '<rect width="800" height="600" fill="#8ec4e0"/>',
    '<rect width="800" height="360" fill="#8ec4e0"/>',
    '<rect y="356" width="800" height="244" fill="#2c7db7"/>',
    '<rect x="0" y="332" width="330" height="30" fill="#e7b9a2"/>',
    '<rect x="0" y="292" width="126" height="70" fill="#edd0bd"/>',
    '<rect x="126" y="300" width="8" height="62" fill="#d9a68e"/>',
    '<rect x="40" y="316" width="62" height="10" fill="#c98f78"/>',
    '<rect x="300" y="332" width="500" height="28" fill="#e2ae95"/>',
    '<polygon points="548,314 800,298 800,316 548,334" fill="#e8c23a"/>',
    '<polygon points="642,320 660,319 655,360 646,360" fill="#b8912a"/>',
    '<rect x="410" y="392" width="150" height="4" rx="2" fill="#5fa3d2"/>',
    '<rect x="90" y="420" width="190" height="4" rx="2" fill="#5fa3d2"/>',
    '<rect x="520" y="460" width="210" height="4" rx="2" fill="#5fa3d2"/>',
    '<rect x="180" y="510" width="150" height="4" rx="2" fill="#5fa3d2"/>',
    '<rect x="580" y="536" width="170" height="4" rx="2" fill="#5fa3d2"/>',
    '<polygon points="384,358 322,308 348,330 306,282 360,322 346,252 374,326 384,232 394,326 422,252 408,322 462,282 420,330 446,308" fill="#eef6fa"/>',
    '<ellipse cx="384" cy="358" rx="66" ry="7" fill="#eef6fa"/>',
    '<circle cx="282" cy="244" r="7" fill="#eef6fa"/>',
    '<circle cx="474" cy="222" r="6" fill="#eef6fa"/>',
    '<circle cx="254" cy="300" r="5" fill="#eef6fa"/>',
    '<circle cx="506" cy="264" r="8" fill="#eef6fa"/>',
    '<circle cx="340" cy="196" r="5" fill="#eef6fa"/>',
    '<circle cx="432" cy="184" r="4" fill="#eef6fa"/>',
    '<circle cx="300" cy="180" r="4" fill="#eef6fa"/>',
    '<circle cx="470" cy="178" r="4" fill="#eef6fa"/>'
  ].join(""),

  /* Mr and Mrs Clark and Percy — cream room, window, two figures, white cat */
  clarks: [
    '<rect width="800" height="600" fill="#efe6d2"/>',
    '<rect y="452" width="800" height="148" fill="#e7b9a2"/>',
    '<rect x="0" y="446" width="800" height="8" fill="#d9a68e"/>',
    '<rect x="430" y="56" width="268" height="328" fill="#d6cbb6"/>',
    '<rect x="446" y="72" width="236" height="296" fill="#cfe3ea"/>',
    '<rect x="560" y="72" width="8" height="296" fill="#d6cbb6"/>',
    '<rect x="446" y="216" width="236" height="8" fill="#d6cbb6"/>',
    '<polygon points="446,368 682,368 682,330 520,300 446,318" fill="#bcd6de" opacity=".7"/>',
    '<rect x="448" y="210" width="252" height="14" fill="#e7b9a2"/>',
    '<rect x="130" y="150" width="132" height="130" fill="#d9c9a8"/>',
    '<rect x="146" y="166" width="100" height="98" fill="#f3e6c8"/>',
    '<rect x="190" y="166" width="6" height="98" fill="#d9c9a8"/>',
    '<rect x="146" y="212" width="100" height="6" fill="#d9c9a8"/>',
    '<rect x="150" y="190" width="16" height="70" rx="7" fill="#8a9a4f"/>',
    '<rect x="150" y="200" width="16" height="60" rx="7" fill="#a9b65c"/>',
    '<rect x="142" y="264" width="32" height="46" rx="4" fill="#e0d3bb"/>',
    '<rect x="206" y="286" width="70" height="24" rx="10" fill="#2f2b27"/>',
    '<rect x="270" y="256" width="62" height="106" rx="20" fill="#2f2b27"/>',
    '<circle cx="302" cy="222" r="34" fill="#e8c4a8"/>',
    '<path d="M268,220 a34,34 0 0 1 68,0 l0,-10 a34,34 0 0 0 -68,0 z" fill="#4a3526"/>',
    '<circle cx="302" cy="222" r="34" fill="none" stroke="#4a3526" stroke-width="9" stroke-dasharray="60 160" stroke-dashoffset="-10"/>',
    '<polygon points="486,460 566,460 598,372 454,372" fill="#d9e4d2"/>',
    '<rect x="466" y="250" width="112" height="150" rx="26" fill="#cfe0c4"/>',
    '<circle cx="520" cy="218" r="31" fill="#f0d2b6"/>',
    '<path d="M488,214 a32,32 0 0 1 64,0 a32,28 0 0 0 -64,0 z" fill="#b4532a"/>',
    '<path d="M486,222 q-14,20 4,44 q-18,-20 -4,-44 z" fill="#b4532a"/>',
    '<rect x="498" y="452" width="30" height="32" rx="6" fill="#2f2b27"/>',
    '<rect x="548" y="452" width="30" height="32" rx="6" fill="#2f2b27"/>',
    '<ellipse cx="400" cy="500" rx="40" ry="26" fill="#fbf7ee"/>',
    '<circle cx="400" cy="468" r="20" fill="#fbf7ee"/>',
    '<polygon points="384,456 390,436 400,454" fill="#fbf7ee"/>',
    '<polygon points="400,454 410,436 416,456" fill="#fbf7ee"/>',
    '<path d="M436,506 q34,10 28,-26" fill="none" stroke="#fbf7ee" stroke-width="9" stroke-linecap="round"/>',
    '<path d="M360,232 q26,-16 52,0" fill="none" stroke="#b4532a" stroke-width="3"/>',
    '<rect x="330" y="56" width="14" height="120" fill="#e7b9a2"/>'
  ].join(""),

  /* Portrait of an Artist — pink hills, blue pool, swimmer, figure in red */
  portrait: [
    '<rect width="800" height="600" fill="#bfe0ea"/>',
    '<polygon points="0,250 140,150 300,230 460,138 620,222 800,150 800,340 0,340" fill="#e9c0a8"/>',
    '<polygon points="0,300 200,246 420,300 640,250 800,296 800,370 0,370" fill="#d9a88f"/>',
    '<polygon points="0,356 800,356 800,600 0,600" fill="#2c7db7"/>',
    '<polygon points="0,356 800,356 800,388 0,388" fill="#e9c0a8"/>',
    '<rect x="60" y="414" width="240" height="5" rx="2.5" fill="#5fa3d2"/>',
    '<rect x="370" y="470" width="300" height="5" rx="2.5" fill="#5fa3d2"/>',
    '<rect x="96" y="530" width="260" height="5" rx="2.5" fill="#5fa3d2"/>',
    '<rect x="480" y="552" width="220" height="5" rx="2.5" fill="#5fa3d2"/>',
    '<polygon points="0,356 800,356 800,372 0,372" fill="#e9c0a8"/>',
    '<polygon points="90,380 800,380 800,600 90,600" fill="#2c7db7"/>',
    '<path d="M236,470 q40,-30 84,0 q-40,16 -84,0 z" fill="#e8c4a8"/>',
    '<circle cx="270" cy="440" r="22" fill="#e8c4a8"/>',
    '<path d="M248,438 a22,22 0 0 1 44,0 z" fill="#4a3526"/>',
    '<path d="M290,452 q52,-34 96,-8" fill="none" stroke="#e8c4a8" stroke-width="13" stroke-linecap="round"/>',
    '<path d="M180,462 q-24,10 -30,30" fill="none" stroke="#e8c4a8" stroke-width="13" stroke-linecap="round"/>',
    '<path d="M330,486 q36,-18 70,-4" fill="none" stroke="#9ccbe6" stroke-width="5" stroke-linecap="round"/>',
    '<path d="M150,486 q-30,4 -46,-10" fill="none" stroke="#9ccbe6" stroke-width="5" stroke-linecap="round"/>',
    '<rect x="596" y="222" width="74" height="196" rx="14" fill="#d8443a"/>',
    '<rect x="606" y="248" width="14" height="150" rx="7" fill="#b8332c"/>',
    '<rect x="602" y="410" width="26" height="120" rx="8" fill="#2b2a33"/>',
    '<rect x="640" y="410" width="26" height="120" rx="8" fill="#2b2a33"/>',
    '<rect x="594" y="524" width="40" height="18" rx="8" fill="#f4efe4"/>',
    '<rect x="636" y="524" width="40" height="18" rx="8" fill="#f4efe4"/>',
    '<circle cx="633" cy="192" r="26" fill="#e8c4a8"/>',
    '<path d="M607,190 a26,26 0 0 1 52,0 l0,-12 a26,26 0 0 0 -52,0 z" fill="#5a4030"/>',
    '<rect x="596" y="300" width="16" height="104" rx="8" fill="#d8443a"/>'
  ].join(""),

  /* A Bigger Grand Canyon — layered zigzag strata, canvas seams */
  canyon: [
    '<rect width="800" height="600" fill="#e2d3c2"/>',
    '<polygon points="0,90 120,70 220,96 340,66 470,92 600,70 720,96 800,78 800,150 0,150" fill="#c9a58f"/>',
    '<polygon points="0,150 90,120 190,160 300,130 420,164 540,128 650,160 760,132 800,150 800,250 0,250" fill="#b4654a"/>',
    '<polygon points="0,250 110,212 210,246 330,204 450,242 560,208 680,244 800,214 800,330 0,330" fill="#d07a3c"/>',
    '<polygon points="0,330 130,292 240,326 360,288 480,322 600,290 720,324 800,300 800,400 0,400" fill="#dca544"/>',
    '<polygon points="0,400 140,372 260,402 390,362 500,398 630,366 740,398 800,380 800,470 0,470" fill="#8d6a8f"/>',
    '<polygon points="0,470 120,444 250,474 380,438 510,472 640,440 760,470 800,456 800,532 0,532" fill="#a4462e"/>',
    '<polygon points="0,532 150,508 300,536 450,504 600,534 740,508 800,522 800,600 0,600" fill="#6b4f63"/>',
    '<polygon points="60,600 180,520 300,600" fill="#c98a4a"/>',
    '<polygon points="330,600 470,512 610,600" fill="#b4654a"/>',
    '<polygon points="620,600 720,528 800,600" fill="#d07a3c"/>',
    '<rect x="132" y="0" width="3" height="600" fill="#f3ece1" opacity=".35"/>',
    '<rect x="266" y="0" width="3" height="600" fill="#f3ece1" opacity=".35"/>',
    '<rect x="398" y="0" width="3" height="600" fill="#f3ece1" opacity=".35"/>',
    '<rect x="532" y="0" width="3" height="600" fill="#f3ece1" opacity=".35"/>',
    '<rect x="666" y="0" width="3" height="600" fill="#f3ece1" opacity=".35"/>',
    '<rect x="0" y="212" width="800" height="2" fill="#231c14" opacity=".12"/>',
    '<rect x="0" y="336" width="800" height="2" fill="#231c14" opacity=".12"/>',
    '<rect x="0" y="446" width="800" height="2" fill="#231c14" opacity=".12"/>'
  ].join(""),

  /* Bigger Trees Near Warter — bare early-spring trunks, first leaves */
  trees: [
    '<rect width="800" height="600" fill="#dde8de"/>',
    '<rect y="470" width="800" height="130" fill="#b9c7a0"/>',
    '<polygon points="0,470 800,470 800,500 0,506" fill="#a3b48c"/>',
    '<ellipse cx="150" cy="120" rx="150" ry="96" fill="#c9c65a"/>',
    '<ellipse cx="392" cy="96" rx="170" ry="104" fill="#a7b25a"/>',
    '<ellipse cx="650" cy="120" rx="160" ry="98" fill="#d6d98a"/>',
    '<ellipse cx="262" cy="170" rx="120" ry="78" fill="#8a9a4f"/>',
    '<ellipse cx="536" cy="176" rx="134" ry="84" fill="#b9bd62"/>',
    '<ellipse cx="88" cy="200" rx="102" ry="70" fill="#9fa955"/>',
    '<ellipse cx="742" cy="204" rx="110" ry="72" fill="#8a9a4f"/>',
    '<rect x="58" y="200" width="20" height="322" fill="#3a3a30"/>',
    '<rect x="74" y="430" width="16" height="92" fill="#33332b"/>',
    '<rect x="152" y="228" width="14" height="294" fill="#44443a"/>',
    '<rect x="244" y="186" width="24" height="336" fill="#3a3a30"/>',
    '<rect x="300" y="264" width="12" height="258" fill="#4a4a3e"/>',
    '<rect x="376" y="196" width="22" height="326" fill="#33332b"/>',
    '<rect x="428" y="252" width="13" height="270" fill="#44443a"/>',
    '<rect x="498" y="218" width="18" height="304" fill="#3a3a30"/>',
    '<rect x="582" y="268" width="12" height="254" fill="#4a4a3e"/>',
    '<rect x="642" y="208" width="24" height="314" fill="#33332b"/>',
    '<rect x="700" y="286" width="13" height="236" fill="#44443a"/>',
    '<rect x="752" y="220" width="18" height="324" fill="#3a3a30"/>',
    '<path d="M244,308 l-58,-58 M244,268 l64,-62 M642,296 l-62,-58 M642,258 l58,-52 M152,320 l-44,-46 M498,300 l52,-50" fill="none" stroke="#3a3a30" stroke-width="9" stroke-linecap="round"/>',
    '<path d="M58,470 q90,12 190,0 q120,-12 240,2 q120,12 240,-2" fill="none" stroke="#8a9a4f" stroke-width="5" opacity=".7"/>',
    '<rect x="200" y="0" width="3" height="600" fill="#f3ece1" opacity=".28"/>',
    '<rect x="400" y="0" width="3" height="600" fill="#f3ece1" opacity=".28"/>',
    '<rect x="600" y="0" width="3" height="600" fill="#f3ece1" opacity=".28"/>'
  ].join(""),

  /* The Arrival of Spring — chartreuse lane, hedges, blossom dots */
  spring: [
    '<rect width="800" height="600" fill="#cfe3ea"/>',
    '<rect y="168" width="800" height="16" fill="#9db6a2"/>',
    '<polygon points="0,184 330,168 470,168 800,184 800,600 0,600" fill="#7da24a"/>',
    '<polygon points="0,300 290,176 330,176 236,600 0,600" fill="#6a8f3e"/>',
    '<polygon points="800,300 510,176 470,176 564,600 800,600" fill="#6a8f3e"/>',
    '<polygon points="0,600 800,600 472,176 328,176" fill="#c9d94c"/>',
    '<polygon points="0,600 236,600 330,176 328,176" fill="#b8c93e"/>',
    '<polygon points="564,600 800,600 800,600 472,176" fill="#b8c93e"/>',
    '<rect x="150" y="330" width="170" height="260" fill="#5c7f37" transform="rotate(-31 235 460)"/>',
    '<rect x="480" y="330" width="170" height="260" fill="#5c7f37" transform="rotate(31 565 460)"/>',
    '<path d="M400,600 L400,178" stroke="#e8eec0" stroke-width="10" stroke-dasharray="34 30" opacity=".85"/>',
    '<circle cx="86" cy="420" r="15" fill="#f2a7b8"/><circle cx="128" cy="500" r="12" fill="#fbf3f1"/>',
    '<circle cx="52" cy="540" r="17" fill="#f2c14e"/><circle cx="176" cy="560" r="13" fill="#f2a7b8"/>',
    '<circle cx="214" cy="300" r="12" fill="#fbf3f1"/><circle cx="96" cy="330" r="10" fill="#f2c14e"/>',
    '<circle cx="716" cy="420" r="15" fill="#f2a7b8"/><circle cx="672" cy="500" r="12" fill="#fbf3f1"/>',
    '<circle cx="748" cy="540" r="17" fill="#f2c14e"/><circle cx="624" cy="560" r="13" fill="#f2a7b8"/>',
    '<circle cx="586" cy="300" r="12" fill="#fbf3f1"/><circle cx="704" cy="330" r="10" fill="#f2c14e"/>',
    '<circle cx="256" cy="410" r="11" fill="#fbf3f1"/><circle cx="544" cy="410" r="11" fill="#f2a7b8"/>',
    '<circle cx="300" cy="520" r="13" fill="#f2c14e"/><circle cx="500" cy="520" r="13" fill="#fbf3f1"/>',
    '<ellipse cx="140" cy="70" rx="120" ry="34" fill="#f4f7f6" opacity=".85"/>',
    '<ellipse cx="640" cy="96" rx="140" ry="38" fill="#f4f7f6" opacity=".8"/>',
    '<ellipse cx="400" cy="52" rx="86" ry="24" fill="#f4f7f6" opacity=".7"/>'
  ].join(""),

  /* Mulholland Drive — aerial warm hills, winding road, teal patches */
  drive: [
    '<rect width="800" height="600" fill="#c9a46a"/>',
    '<polygon points="0,70 250,40 470,84 800,52 800,220 0,220" fill="#b98a52"/>',
    '<polygon points="420,180 560,140 640,200 620,330 480,340 410,260" fill="#8fa869"/>',
    '<polygon points="80,300 220,280 250,400 150,470 40,420" fill="#d9c27a"/>',
    '<polygon points="600,360 760,340 800,420 800,540 660,540 590,450" fill="#4f8a86"/>',
    '<polygon points="250,470 420,450 470,560 440,600 240,600" fill="#c98a4a"/>',
    '<polygon points="0,480 150,470 200,560 180,600 0,600" fill="#a7b85a"/>',
    '<path d="M360,600 C 380,520 480,500 470,430 C 460,370 350,360 340,300 C 332,250 400,220 440,190 C 470,160 460,120 420,96" fill="none" stroke="#8d8a82" stroke-width="34" stroke-linecap="round"/>',
    '<path d="M360,600 C 380,520 480,500 470,430 C 460,370 350,360 340,300 C 332,250 400,220 440,190 C 470,160 460,120 420,96" fill="none" stroke="#f1ede2" stroke-width="3" stroke-dasharray="16 18"/>',
    '<path d="M470,430 C 560,430 620,400 660,350" fill="none" stroke="#8d8a82" stroke-width="20" stroke-linecap="round"/>',
    '<rect x="120" y="330" width="34" height="22" fill="#f4efe4"/><polygon points="120,330 137,316 154,330" fill="#c95b3e"/>',
    '<rect x="170" y="352" width="40" height="24" fill="#f4efe4"/><polygon points="170,352 190,338 210,352" fill="#c95b3e"/>',
    '<rect x="98" y="372" width="30" height="18" fill="#f4efe4"/><polygon points="98,372 113,360 128,372" fill="#c95b3e"/>',
    '<rect x="680" y="420" width="44" height="26" fill="#f4efe4"/><polygon points="680,420 702,404 724,420" fill="#c95b3e"/>',
    '<rect x="736" y="452" width="34" height="22" fill="#f4efe4"/><polygon points="736,452 753,438 770,452" fill="#c95b3e"/>',
    '<rect x="520" y="236" width="62" height="34" rx="4" fill="#3f95c4"/><rect x="540" y="220" width="22" height="20" fill="#e8c23a"/>',
    '<circle cx="260" cy="130" r="26" fill="#6a8f3e"/><circle cx="700" cy="150" r="30" fill="#6a8f3e"/>',
    '<circle cx="80" cy="120" r="24" fill="#7da24a"/><circle cx="560" cy="90" r="22" fill="#7da24a"/>',
    '<rect x="610" y="40" width="72" height="44" fill="#d9c27a"/><rect x="30" y="220" width="90" height="40" fill="#c98a4a"/>'
  ].join(""),

  /* Garrowby Hill — patchwork fields, winding road to the horizon */
  garrowby: [
    '<rect width="800" height="600" fill="#cfe0ea"/>',
    '<ellipse cx="160" cy="70" rx="120" ry="34" fill="#f4f7f6"/>',
    '<ellipse cx="560" cy="56" rx="150" ry="38" fill="#f4f7f6"/>',
    '<ellipse cx="720" cy="104" rx="100" ry="26" fill="#f4f7f6" opacity=".8"/>',
    '<rect y="150" width="800" height="450" fill="#b9c46a"/>',
    '<polygon points="0,150 800,150 800,210 0,196" fill="#8fa869"/>',
    '<polygon points="0,196 800,210 800,290 0,274" fill="#d9b65c"/>',
    '<polygon points="0,274 800,290 800,372 0,366" fill="#c98a4a"/>',
    '<polygon points="0,366 800,372 800,468 0,470" fill="#a7b85a"/>',
    '<polygon points="0,470 800,468 800,600 0,600" fill="#d9c27a"/>',
    '<polygon points="80,150 260,150 190,210 0,196 0,150" fill="#e2d08a"/>',
    '<polygon points="520,150 800,150 800,210 560,214" fill="#7d9a5a"/>',
    '<polygon points="300,280 520,286 470,366 260,362" fill="#e2d08a"/>',
    '<polygon points="560,300 800,296 800,370 610,368" fill="#8a9a4f"/>',
    '<polygon points="60,380 240,376 190,466 20,470" fill="#c9954a"/>',
    '<polygon points="520,376 760,380 800,466 560,468" fill="#7d9a5a"/>',
    '<polygon points="300,476 620,474 680,600 240,600" fill="#b9c46a"/>',
    '<path d="M400,150 C 380,190 430,214 410,250 C 388,290 356,300 372,340 C 390,384 446,392 432,440 C 418,488 360,510 380,600 L 470,600 C 448,516 470,482 478,442 C 488,392 438,384 440,342 C 444,300 474,286 462,250 C 450,214 414,192 420,150 Z" fill="#efe6d0"/>',
    '<path d="M400,150 C 380,190 430,214 410,250 C 388,290 356,300 372,340 C 390,384 446,392 432,440 C 418,488 360,510 380,600" fill="none" stroke="#b9a98a" stroke-width="2"/>',
    '<path d="M420,150 C 414,192 450,214 462,250 C 474,286 444,300 440,342 C 438,384 488,392 478,442 C 470,482 448,516 470,600" fill="none" stroke="#b9a98a" stroke-width="2"/>',
    '<path d="M0,276 q200,8 400,0 q200,-8 400,4" fill="none" stroke="#5c7f37" stroke-width="7" opacity=".8"/>',
    '<path d="M0,368 q220,10 420,2 q180,-8 380,4" fill="none" stroke="#5c7f37" stroke-width="8" opacity=".8"/>',
    '<path d="M240,338 l0,30 M310,340 l0,28 M520,336 l0,28 M600,338 l0,30 M700,340 l0,28" stroke="#5c7f37" stroke-width="6" opacity=".7"/>',
    '<rect x="250" y="196" width="26" height="16" fill="#f4efe4"/><polygon points="250,196 263,186 276,196" fill="#c95b3e"/>',
    '<rect x="630" y="250" width="30" height="18" fill="#f4efe4"/><polygon points="630,250 645,238 660,250" fill="#c95b3e"/>',
    '<rect x="120" y="420" width="28" height="16" fill="#f4efe4"/><polygon points="120,420 134,410 148,420" fill="#c95b3e"/>',
    '<circle cx="700" cy="430" r="20" fill="#5c7f37"/><circle cx="60" cy="520" r="24" fill="#5c7f37"/><circle cx="740" cy="540" r="22" fill="#5c7f37"/>'
  ].join("")
};

function escAttr(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function plateSVG(kind, label, cls) {
  const inner = PLATES[kind] || PLATES.splash;
  return (
    '<svg class="plate' + (cls ? " " + cls : "") + '" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' +
    escAttr(label || "Colour study") +
    '">' +
    inner +
    "</svg>"
  );
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { PLATES, plateSVG, escAttr };
}
