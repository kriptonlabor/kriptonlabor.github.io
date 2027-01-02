const THANKS_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfj1w_-d_WJs-gxS3B3Rm17sjOA7IMH_ItyHSzsUZ3SgdsNgA/formResponse";
const THANKS_FORM_ENTRY = "entry.192099269";
const THANKS_STORAGE_KEY = "kriptonlabor_thanked_v1";

const projects = [
  {
    id: "phantom-blade-zero",
    title: "Phantom Blade Zero",
    category: "ai-szinkron",
    categories: ["ai-szinkron", "magyar-felirat"],
    categoryLabel: "AI Szinkron + Magyar felirat",
    section: "workshop",
    released: false,
    statusLabel: "• Készül",
    progress: 99,
    cover: "./assets/covers/phantom-blade-zero.jpg",
    description: "Folyamatban lévő magyar AI szinkron és teljes magyar felirat a sötét wuxia akció-RPG-hez (több mint 5 000 dialógussor, fejezetek és menük).",
    buttonLabel: "Készül >"
  },
  {
    id: "cronos-the-new-dawn",
    title: "Cronos: The New Dawn",
    category: "ai-szinkron",
    categories: ["ai-szinkron", "magyar-felirat"],
    categoryLabel: "AI Szinkron + Magyar felirat",
    released: true,
    statusLabel: "• Elkészült v1.0",
    progress: 100,
    cover: "./assets/covers/cronos-the-new-dawn.jpg",
    description: "Teljes magyar szinkron, felirat és magyarított textúrák: 3 310 magyar hang (Traveler sisak-effekttel, kísérteties szellem-effektekkel, 12 pótolt főszereplő-sorral és ellenőrzött időzítésekkel), 100% magyar menü/felirat és magyarított textúrák!",
    githubUrl: "https://github.com/kriptonlabor/cronos-the-new-dawn-magyar-szinkron/releases/download/v1.0/Cronos_The_New_Dawn_Magyar_Szinkron_v1.0_KriptonLabor.zip",
    buttonLabel: "Letöltés v1.0 >"
  },
  {
    id: "open-up-its-me",
    title: "OPEN UP! IT'S ME",
    category: "ai-szinkron",
    categoryLabel: "AI Szinkron + Felirat",
    released: true,
    statusLabel: "• Elkészült v1.0",
    progress: 100,
    cover: "./assets/covers/open-up-its-me.jpg",
    description: "100% teljes magyar szinkron és felirat telepítővel: mind a 158/158 hangsor (Szása, Anya, Dima, szomszédok, szellemek), 1 280 feliratsor, magyarított papírok és teljes ő/ű betűkészlet!",
    githubUrl: "https://github.com/kriptonlabor/open-up-its-me-magyaritas/releases/download/v1.0/OPEN_UP_ITS_ME_Magyar_Szinkron_v1.0_KriptonLabor.zip",
    buttonLabel: "Letöltés v1.0 >"
  },
  {
    id: "the-real-guest",
    title: "The Real Guest",
    category: "magyar-felirat",
    categoryLabel: "100% Felirat",
    released: true,
    statusLabel: "• Elkészült v1.0",
    progress: 100,
    cover: "./assets/covers/the-real-guest.jpg",
    description: "Teljes magyarítás telepítővel: főmenü, szabályzat, igazolványok, számítógép, minden párbeszéd és befejezés (1 720 sor), magyarított jegyzetkép és teljes ő/ű betűkészlet!",
    githubUrl: "https://github.com/kriptonlabor/the-real-guest-magyaritas/releases/download/v1.0/The_Real_Guest_Magyaritas_v1.0_KriptonLabor.zip",
    buttonLabel: "Letöltés v1.0 >"
  },
  {
    id: "scawy-game",
    title: "Scawy Game + DLC",
    category: "magyar-felirat",
    categoryLabel: "100% Felirat",
    released: true,
    statusLabel: "• Elkészült v1.1",
    progress: 100,
    cover: "./assets/covers/scawy-game.jpg",
    description: "Teljes magyarítás 1–2 kattintásos telepítővel: alapjáték + főmenü (1 169 sor), Christmas DLC (1 361 sor), magyarított kezelőfelület és 20 átrajzolt textúra.",
    githubUrl: "https://github.com/kriptonlabor/scawy-game-magyaritas/releases/download/v1.1/Scawy_Game_Magyaritas_v1.1_KriptonLabor.zip",
    buttonLabel: "Letöltés v1.1 >"
  },
  {
    id: "alien-isolation",
    title: "Alien: Isolation",
    category: "ai-szinkron",
    categoryLabel: "AI Szinkron",
    released: true,
    statusLabel: "• Elkészült v2.3",
    progress: 100,
    cover: "./assets/covers/alien-isolation.jpg",
    description: "100% teljes magyar szinkron és felirat v2.3 telepítővel: 2 182 magyar hang (új, RE-referenciás és időzítés-pontos háttérszereplőkkel, kalibrált Working Joe / Ricardo / Marlow / Verlaine / Samuels hangokkal, érintetlen Ripley-, Axel- és Taylor-szinkronnal), mind a 11 átvezető videó 5.1-es térhangzással, teljes magyar felirat (13 564 sor) és ő/ű betűkészlet!",
    githubUrl: "https://github.com/kriptonlabor/alien-isolation-magyar-szinkron/releases/download/v2.3/Alien_Isolation_Magyar_Szinkron_v2.3_KriptonLabor.zip",
    buttonLabel: "Letöltés v2.3 >"
  },
  {
    id: "mafia-the-old-country",
    title: "Mafia: The Old Country",
    category: "ai-szinkron",
    categoryLabel: "AI Szinkron",
    released: false,
    statusLabel: "• Készül",
    progress: 60,
    cover: "./assets/covers/mafia-the-old-country.jpg",
    description: "Folyamatban lévő magyar AI szinkronprojekt az 1900-as évek Szicíliájának maffiatörténetéhez.",
    buttonLabel: "Készül >"
  },
  {
    id: "pragmata",
    title: "PRAGMATA",
    category: "ai-szinkron",
    categoryLabel: "AI Szinkron",
    released: false,
    statusLabel: "• Készül",
    progress: 95,
    cover: "./assets/covers/pragmata.jpg",
    description: "Folyamatban lévő magyar AI szinkronprojekt a Capcom sci-fi akció-kalandjátékához.",
    buttonLabel: "Készül >"
  },
  {
    id: "the-last-of-us-part-1",
    title: "The Last of Us Part I",
    category: "ai-szinkron",
    categoryLabel: "AI Szinkron",
    section: "workshop",
    released: false,
    statusLabel: "• Készül",
    progress: 15,
    cover: "./assets/covers/the-last-of-us-part-1.jpg",
    description: "Előkészítés és munka alatt álló magyar AI szinkronprojekt Joel és Ellie történetéhez.",
    buttonLabel: "Készül >"
  },
  {
    id: "red-dead-redemption-2",
    title: "Red Dead Redemption 2",
    category: "ai-szinkron",
    categoryLabel: "AI Szinkron",
    released: false,
    statusLabel: "• Készül",
    progress: 15,
    cover: "./assets/covers/red-dead-redemption-2.jpg",
    description: "Előkészítés és munka alatt álló magyar AI szinkronprojekt karakterhű vadnyugati hangokkal.",
    buttonLabel: "Készül >"
  },
  {
    id: "resident-evil-requiem",
    title: "Resident Evil Requiem",
    category: "ai-szinkron",
    categoryLabel: "AI Szinkron",
    released: true,
    statusLabel: "• Elkészült v1.4",
    progress: 100,
    cover: "./assets/covers/resident-evil-requiem.jpg",
    description: "Teljes magyar szinkron, felirat ÉS kezelőfelület v1.4 telepítővel: 41 magyar hangfájl (összes fő- és mellékszereplő, Dr. Victor Gideon boss szörnyeteg-effekttel, Árk MI folyosói PA hangszóróval, Sherry, Emily, Zeno, árvaházi és utcai jelenetek, visszhangos emlékek, rádiók — lip-sync, -14 LUFS) + 105 magyar .msg.23 fájl (7 364 sor: dialógusok, tárgyak, iratok, menük, térkép, beállítások)!",
    githubUrl: "https://github.com/kriptonlabor/RE-Requiem-Magyar-Szinkron/releases/download/v1.4/Resident_Evil_Requiem_Magyar_Szinkron_v1.4_KriptonLabor.zip",
    buttonLabel: "Letöltés v1.4 >"
  },
  {
    id: "bg3",
    title: "Baldur's Gate 3",
    category: "ai-szinkron",
    categoryLabel: "AI Szinkron",
    released: false,
    statusLabel: "• Készül",
    progress: 35,
    cover: "./assets/covers/bg3.jpg",
    description: "Előkészítés alatt álló magyar AI szinkronprojekt karakterhű hangprofilokkal és párbeszéd-tesztekkel.",
    buttonLabel: "Részletek >"
  },
  {
    id: "gta-vi",
    title: "Grand Theft Auto VI",
    category: "ai-szinkron",
    categoryLabel: "AI Szinkron",
    released: false,
    statusLabel: "• Készül",
    progress: 10,
    cover: "./assets/covers/gta-vi.jpg",
    description: "Előkészítés alatt álló magyar AI szinkron projekt előzetes és párbeszéd-tesztekkel.",
    buttonLabel: "Részletek >"
  },
  {
    id: "brokenlore-ascend",
    title: "BrokenLore: Ascend",
    category: "ai-szinkron",
    categoryLabel: "AI Szinkron",
    section: "planned",
    released: false,
    statusLabel: "• Tervezett",
    progress: 0,
    cover: "./assets/covers/brokenlore-ascend.jpg",
    description: "Megjelenés: 2027. január 14. — Tervezett magyar szinkron.",
    buttonLabel: "Tervezett >"
  },
  {
    id: "metro-2039",
    title: "METRO 2039",
    category: "ai-szinkron",
    categoryLabel: "AI Szinkron",
    section: "planned",
    released: false,
    statusLabel: "• Tervezett",
    progress: 0,
    cover: "./assets/covers/metro-2039.jpg",
    description: "Megjelenés: 2027. február 4. — Tervezett magyar szinkron.",
    buttonLabel: "Tervezett >"
  },
  {
    id: "merry-nightmares",
    title: "Merry Nightmares",
    category: "magyar-felirat",
    categoryLabel: "Magyar felirat",
    released: true,
    statusLabel: "• Megjelent",
    progress: 100,
    cover: "./assets/covers/merry-nightmares.jpg",
    description: "Teljes magyar felirat és lokalizált játékelemek önálló telepítővel.",
    githubUrl: "https://github.com/kriptonlabor/Merry-Nightmares-Hungarian/releases/download/v1.0.0/Merry_Nightmares_Magyaritas_Kripton_Studio.exe",
    buttonLabel: "Letöltés >"
  },
  {
    id: "gwent",
    title: "GWENT: The Witcher Card Game",
    category: "ai-szinkron",
    categoryLabel: "AI Szinkron",
    released: true,
    statusLabel: "• Megjelent",
    progress: 100,
    cover: "./assets/covers/gwent.jpg",
    description: "Teljes magyar AI szinkroncsomag telepítővel és karakterhű hangprofilokkal.",
    githubUrl: "https://github.com/kriptonlabor/GWENT-Hungarian-AI-Dubbing/raw/main/GWENT_1.1_Nexus_forraskod_es_build.zip",
    buttonLabel: "Letöltés >"
  }
];

function getThankedSet() {
  try {
    return new Set(JSON.parse(localStorage.getItem(THANKS_STORAGE_KEY) || "[]"));
  } catch {
    return new Set();
  }
}

function saveThankedSet(set) {
  try {
    localStorage.setItem(THANKS_STORAGE_KEY, JSON.stringify([...set]));
  } catch {}
}

function sendThanks(gameId, btn) {
  const thanked = getThankedSet();
  if (thanked.has(gameId)) return;
  const proj = projects.find((p) => p.id === gameId);
  const label = proj ? proj.title : gameId;
  thanked.add(gameId);
  saveThankedSet(thanked);
  btn.disabled = true;
  btn.classList.add("thanked", "pop");
  btn.innerHTML = btn.closest(".project-card--featured") ? "✓ Felírva!" : "✓ Köszönjük!";
  const body = new URLSearchParams();
  body.append(THANKS_FORM_ENTRY, label);
  fetch(THANKS_FORM_URL, {
    method: "POST",
    mode: "no-cors",
    body
  }).catch(() => {});
}

const groupConfig = [
  { key: "workshop", groupEl: document.getElementById("group-workshop"), gridEl: document.getElementById("grid-workshop"), countEl: document.getElementById("count-workshop") },
  { key: "released", groupEl: document.getElementById("group-released"), gridEl: document.getElementById("grid-released"), countEl: document.getElementById("count-released") },
  { key: "planned", groupEl: document.getElementById("group-planned"), gridEl: document.getElementById("grid-planned"), countEl: document.getElementById("count-planned") }
];
const noResultsEl = document.getElementById("no-results");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("game-search");

let activeFilter = "all";
let searchQuery = "";

function getProjectSection(p) {
  if (p.section) return p.section;
  if (p.released && p.githubUrl) return "released";
  return "planned";
}

function matchesFilter(p) {
  if (activeFilter === "all") return true;
  if (Array.isArray(p.categories)) return p.categories.includes(activeFilter);
  return p.category === activeFilter;
}

function renderCard(p, thankedSet, sectionKey) {
  const badgeClass = p.category === "ai-szinkron" ? "badge-dub" : "badge-sub";
  const statusClass = p.released ? "status-released" : "status-wip";
  const isThanked = thankedSet.has(p.id);
  const isFeatured = sectionKey === "workshop";
  const actionLabel = isFeatured
    ? (isThanked ? "✓ Felírva!" : "👀 Kíváncsi vagyok")
    : (isThanked ? "✓ Köszönjük!" : "👍 Köszönöm");
  return `
    <article class="project-card${isFeatured ? " project-card--featured" : ""}">
      <img src="${p.cover}" alt="${p.title} borítókép" class="card-cover" />
      <div class="card-body">
        <div class="card-main">
          <div class="card-top">
            <span class="badge ${badgeClass}">${p.categoryLabel}</span>
            <span class="status-badge ${statusClass}">${p.statusLabel}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.description}</p>
        </div>
        <div class="card-footer">
          <div class="progress-wrap">
            <div class="progress-head">
              <span>Készültség</span>
              <span>${p.progress}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${p.progress}%"></div>
            </div>
          </div>
          <div class="card-actions">
            ${p.githubUrl
              ? `<a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-red btn-full">${p.buttonLabel}</a>`
              : `<button type="button" class="btn btn-dark btn-full" disabled>${p.buttonLabel}</button>`}
            <div class="card-actions-row">
              <a href="https://ko-fi.com/kriptonlabor" target="_blank" rel="noopener noreferrer" class="btn-kofi-card">❤️ Támogatás</a>
              <button type="button" class="btn-thanks${isThanked ? " thanked" : ""}" data-thanks-id="${p.id}"${isThanked ? " disabled" : ""}>${actionLabel}</button>
            </div>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderProjects() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = projects.filter((p) => {
    const okFilter = matchesFilter(p);
    const okSearch = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q);
    return okFilter && okSearch;
  });

  const thankedSet = getThankedSet();
  let totalVisible = 0;

  groupConfig.forEach(({ key, groupEl, gridEl, countEl }) => {
    if (!groupEl || !gridEl) return;
    const items = filtered.filter((p) => getProjectSection(p) === key);
    if (items.length === 0) {
      groupEl.style.display = "none";
      gridEl.innerHTML = "";
      if (countEl) countEl.textContent = "0 db";
    } else {
      groupEl.style.display = "";
      gridEl.innerHTML = items.map((p) => renderCard(p, thankedSet, key)).join("");
      if (countEl) countEl.textContent = `${items.length} projekt`;
      totalVisible += items.length;
    }
  });

  if (noResultsEl) {
    noResultsEl.hidden = totalVisible > 0;
  }

  document.querySelectorAll(".btn-thanks").forEach((btn) => {
    btn.addEventListener("click", () => sendThanks(btn.dataset.thanksId, btn));
  });

  attachCardTilt();
}

function attachCardTilt() {
  const cards = document.querySelectorAll(".project-card");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;
      const rotateY = ((x / rect.width) - 0.5) * 14;
      const rotateX = ((0.5 - (y / rect.height)) * 14);
      card.style.setProperty("--glare-x", `${px.toFixed(1)}%`);
      card.style.setProperty("--glare-y", `${py.toFixed(1)}%`);
      card.style.transform = `perspective(900px) translateY(-6px) scale(1.02) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeFilter = btn.dataset.filter;
    renderProjects();
  });
});

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProjects();
  });
}

renderProjects();
