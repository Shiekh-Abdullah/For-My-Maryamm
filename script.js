const musicToggle = document.querySelector("#musicToggle");
const music = document.querySelector("#backgroundMusic");
const musicLabel = document.querySelector("#musicLabel");
const pages = [...document.querySelectorAll("main .section")];
const pageCounter = document.querySelector("#pageCounter");
let currentPage = 0;

function showPage(index) {
  currentPage = Math.max(0, Math.min(index, pages.length - 1));

  pages.forEach((page, pageIndex) => {
    const isActive = pageIndex === currentPage;
    page.classList.toggle("active-page", isActive);
    page.setAttribute("aria-hidden", String(!isActive));
  });

  pageCounter.textContent =
    `${String(currentPage + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")}`;

  // Start every new screen at its top without making the visitor scroll.
  window.scrollTo({ top: 0, behavior: "instant" });
}

document.querySelector("#beginButton").addEventListener("click", () => showPage(1));

document.querySelectorAll(".page-next").forEach((button) => {
  button.addEventListener("click", () => showPage(currentPage + 1));
});

document.querySelector("#restartButton").addEventListener("click", () => showPage(0));

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Pause music";
      musicToggle.setAttribute("aria-pressed", "true");
    } catch {
      musicLabel.textContent = "Add song.mp3";
    }
  } else {
    music.pause();
    musicLabel.textContent = "Play music";
    musicToggle.setAttribute("aria-pressed", "false");
  }
});

// Start at the first screen. Each heart click reveals exactly one next page.
showPage(0);

// Bouquet: 20 white tulips drawn in SVG, swaying in a breeze with a cosmic shimmer.
(function buildBouquet() {
  const holder = document.querySelector("#bouquet");
  // [x, y] of each flower base, listed back row first so front flowers overlap.
  const spots = [
    [88,88],[134,66],[186,64],[232,86],
    [60,128],[108,114],[160,102],[212,112],[260,126],
    [46,170],[88,154],[134,146],[186,144],[232,154],[274,168],
    [82,200],[120,186],[160,190],[200,186],[238,198]
  ];
  const petal = (d, fill) =>
    `<path d="${d}" fill="url(#${fill})" stroke="#ffffff" stroke-opacity=".35" stroke-width=".6"/>`;

  const star = (x, y, size, delay, color) =>
    `<g transform="translate(${x} ${y}) scale(${size})"><path class="twinkle" style="animation-delay:-${delay}s" fill="${color}" d="M0-7 1.3-1.3 7 0 1.3 1.3 0 7-1.3 1.3-7 0-1.3-1.3Z"/></g>`;

  const tulips = spots.map(([x, y], i) => {
    const tilt = (x - 160) * 0.22;
    const c = "WRWPWVRWPWVRWPVRWPWV"[i]; // white, red, pink, violet
    const delay = (6 - x / 60 + (i % 3) * 0.25).toFixed(2); // wave travels across
    const stem = `M160 285 Q${160 + (x - 160) * 0.3} ${y + 65} ${x} ${y}`;
    const leaf = i % 3 === 0
      ? `<path d="M160 285 Q${x - 22} ${y + 85} ${x - (x < 160 ? 18 : -30)} ${y + 28} Q${x + 8} ${y + 100} 160 285Z" fill="url(#leaf)"/>`
      : "";
    return `<g class="tulip" style="animation-delay:-${delay}s">
      ${leaf}<path d="${stem}" fill="none" stroke="#5f8a62" stroke-width="3" stroke-linecap="round"/>
      <g transform="translate(${x} ${y}) rotate(${tilt})"><g class="head" style="animation-delay:-${delay}s"><g class="head-glow">
        ${petal("M0 2C-13 0-19-18-12-37C-4-33 3-22 4-6Z", "back" + c)}
        ${petal("M0 2C13 0 19-18 12-37C4-33-3-22-4-6Z", "back" + c)}
        ${petal("M0 2C-10-6-11-28 0-42C11-28 10-6 0 2Z", "mid" + c)}
        ${petal("M0 3C-16 3-19-15-15-29C-5-25 4-13 0 3Z", "front" + c)}
        ${petal("M0 3C16 3 19-15 15-29C5-25-4-13 0 3Z", "front" + c)}
        <path d="M0-3Q-2-18 0-34" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width=".7"/>
      </g>${i % 2 ? star(6, -28, 0.55, i * 0.37, "#fff") : star(-8, -16, 0.45, i * 0.29, "#dfe6ff")}</g></g>
    </g>`;
  }).join("");

  // Stardust floating around the bouquet (fixed positions from a simple pattern).
  const colors = ["#fff", "#cdd9ff", "#e8ccff", "#ffe6b0"];
  let dust = "";
  for (let i = 0; i < 46; i++) {
    const x = 14 + ((i * 97) % 293);
    const y = 12 + ((i * 61) % 238);
    dust += star(x, y, 0.2 + (i % 5) * 0.12, (i * 0.43) % 2.4, colors[i % 4]);
  }

  const gradient = (id, from, to) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;

  holder.innerHTML = `<svg viewBox="0 0 320 370" aria-hidden="true">
    <defs>
      ${Object.entries({
        W: ["#e4e8ff", "#aeb3cc", "#ffffff", "#d9d3ee", "#ffffff", "#e7ead9"],
        R: ["#c4223a", "#7d0f24", "#f0435a", "#a8142d", "#ff5a6b", "#c01830"],
        P: ["#f48fbc", "#c4588a", "#ffb8d6", "#e875a8", "#ffc9e0", "#f08bb8"],
        V: ["#a57ade", "#69459f", "#c6a0f5", "#8a5cc7", "#d3b4fa", "#9d6fd8"]
      }).map(([k, v]) => gradient("back" + k, v[0], v[1]) + gradient("mid" + k, v[2], v[3]) + gradient("front" + k, v[4], v[5])).join("")}
      ${gradient("leaf", "#86ad83", "#35563f")}
      ${gradient("wrap", "#3a3552", "#181724")}
      ${gradient("ribbonFill", "#f3dcb2", "#a47a55")}
      <radialGradient id="nebula"><stop offset="0" stop-color="#9d8cff" stop-opacity=".32"/><stop offset=".6" stop-color="#c488c9" stop-opacity=".12"/><stop offset="1" stop-color="#c488c9" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse class="halo" cx="160" cy="145" rx="185" ry="160" fill="url(#nebula)"/>
    <path d="M55 195 Q160 150 265 195 L188 300 H132Z" fill="#242136"/>
    ${tulips}
    <path d="M42 192 Q105 232 178 285 L140 350 Q100 270 42 192Z" fill="url(#wrap)" stroke="#d8b982" stroke-opacity=".6"/>
    <path d="M278 192 Q215 232 142 285 L180 350 Q220 270 278 192Z" fill="url(#wrap)" stroke="#d8b982" stroke-opacity=".6"/>
    <g fill="url(#ribbonFill)">
      <path d="M160 286C130 262 108 272 118 290C126 304 148 296 160 286Z"/>
      <path d="M160 286C190 262 212 272 202 290C194 304 172 296 160 286Z"/>
      <path d="M156 289L130 350L142 344L150 354L164 290Z"/>
      <path d="M164 289L190 350L178 344L170 354L156 290Z"/>
      <circle cx="160" cy="287" r="8"/>
    </g>
    ${dust}
  </svg>`;
})();
