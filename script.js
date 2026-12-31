const TOOL_ICONS = {
  js: `<svg width="11" height="11" viewBox="0 0 16 16" aria-hidden="true"><rect width="16" height="16" rx="3" fill="#f7df1e"/><text x="9.3" y="12.5" text-anchor="middle" font-family="Inter,sans-serif" font-size="7.5" font-weight="800" fill="#000">JS</text></svg>`,
  ts: `<svg width="11" height="11" viewBox="0 0 16 16" aria-hidden="true"><rect width="16" height="16" rx="3" fill="#3178c6"/><text x="8.5" y="12" text-anchor="middle" font-family="Inter,sans-serif" font-size="7.2" font-weight="800" fill="#fff">TS</text></svg>`,
  node: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" stroke="#68a063" stroke-width="2" fill="rgba(104,160,99,0.22)"/><circle cx="12" cy="12" r="3" fill="#68a063"/></svg>`,
  react: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="#61dafb"/><ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#61dafb" stroke-width="1.4"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" stroke="#61dafb" stroke-width="1.4"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" stroke="#61dafb" stroke-width="1.4"/></svg>`,
  python: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3c-3.5 0-4 1.5-4 3.5V9h5v1H6.5C4.5 10 3 11.2 3 13.8S4.5 17 6.5 17H8v-2.2c0-1.9 1.5-3.3 3.5-3.3h4.2c1.5 0 2.3-1 2.3-2.5V6.5C18 4.4 16.4 3 12 3Z" fill="#3776ab"/><path d="M12 21c3.5 0 4-1.5 4-3.5V15h-5v-1h6.5c2 0 3.5-1.2 3.5-3.8S19.5 7 17.5 7H16v2.2c0 1.9-1.5 3.3-3.5 3.3H8.3C6.8 12.5 6 13.5 6 15v2.5C6 19.6 7.6 21 12 21Z" fill="#ffd43b"/></svg>`,
  django: `<svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true"><rect width="16" height="16" rx="3" fill="#0c4b33"/><text x="8" y="11.5" text-anchor="middle" font-family="Inter,sans-serif" font-size="8" font-weight="800" fill="#44b78b">dj</text></svg>`,
  ai: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" fill="#d2ff37"/></svg>`,
  ml: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="6" cy="18" r="2.5" fill="#818cf8"/><circle cx="12" cy="7" r="2.5" fill="#c084fc"/><circle cx="18" cy="15" r="2.5" fill="#f43f5e"/><path d="M7.5 16L11 9M13.5 8.5L16.8 13.3" stroke="rgba(255,255,255,0.65)" stroke-width="1.5"/></svg>`,
  web3: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2L5.5 12.2L12 16L18.5 12.2L12 2Z" fill="#a78bfa"/><path d="M12 22L5.5 13.7L12 17.5L18.5 13.7L12 22Z" fill="#38bdf8"/></svg>`,
  cv: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" stroke="#fb7185" stroke-width="1.8"/><circle cx="12" cy="12" r="3.2" stroke="#fff" stroke-width="1.7"/></svg>`,
  shield: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z" stroke="#2dd4bf" stroke-width="1.8" fill="rgba(45,212,191,0.16)"/></svg>`,
  trophy: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" stroke="#fbbf24" stroke-width="1.8"/><path d="M12 14v4M8.5 20h7" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  code: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  star: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" fill="#60a5fa"/></svg>`,
  java: `<svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true"><rect width="16" height="16" rx="3" fill="rgba(248,152,32,0.22)"/><text x="8" y="11.5" text-anchor="middle" font-family="Inter,sans-serif" font-size="8.5" font-weight="800" fill="#f89820">J</text></svg>`,
};

const TOOL_LABELS = {
  js: "JavaScript",
  ts: "TypeScript",
  node: "Node.js",
  react: "React.js",
  python: "Python",
  django: "Django REST",
  ai: "Multi-Agent AI",
  ml: "Scikit-learn",
  web3: "Solidity / Ethereum",
  cv: "OpenCV / Forensics",
  shield: "AES-256-GCM",
  trophy: "2nd Rank SIH",
  code: "Frontend / Game Logic",
  star: "Google Gemini",
  java: "Java DSA",
};

const CHECK_SVG = `
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="rgba(255,255,255,0.9)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
`;

const PLUS_SVG = `
  <svg class="faq-icon-plus" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M 6.731 0 L 6.731 5.269 L 12 5.269 L 12 6.731 L 6.731 6.731 L 6.731 12 L 5.269 12 L 5.269 6.731 L 0 6.731 L 0 5.269 L 5.269 5.269 L 5.269 0 Z" fill="rgb(255,255,255)" />
  </svg>
`;

const MINUS_SVG = `
  <svg class="faq-icon-minus" width="12" height="2" viewBox="0 0 12 2" aria-hidden="true">
    <path d="M 6.731 0.147 L 12 0.147 L 12 1.853 L 0 1.853 L 0 0.147 Z" fill="rgb(255,255,255)" />
  </svg>
`;

function renderMockup(type) {
  switch (type) {
    case "airbnb":
      return `
        <div class="mk mk-light">
          <div class="mk-nav">
            <span class="mk-brand-dot" style="background:#ff5a5f"></span>
            <span class="mk-nav-title">staynest</span>
            <span class="mk-nav-pill">Passport</span>
          </div>
          <div class="mk-search-bar">
            <span>Search stays…</span>
            <span class="mk-search-go" style="background:#ff5a5f"></span>
          </div>
          <div class="mk-stay-grid">
            <div class="mk-stay-card">
              <div class="mk-stay-img warm-1"></div>
              <div class="mk-stay-row"><b>Villa</b><span>★4.9</span></div>
            </div>
            <div class="mk-stay-card">
              <div class="mk-stay-img warm-2"></div>
              <div class="mk-stay-row"><b>Loft</b><span>★4.8</span></div>
            </div>
          </div>
          <div class="mk-light-strip">MVC · MongoDB · Joi</div>
        </div>
      `;
    case "threat":
      return `
        <div class="mk mk-dark">
          <div class="mk-nav dark">
            <span class="mk-live-dot"></span>
            <span class="mk-nav-title white">AMTHS</span>
            <span class="mk-tag-lime">CTDE</span>
          </div>
          <div class="mk-agent-graph">
            <svg viewBox="0 0 180 110" class="mk-graph-svg" aria-hidden="true">
              <path d="M36 28 L90 58 L144 28" stroke="rgba(210,255,55,0.55)" stroke-width="1.3" fill="none"/>
              <path d="M90 58 L90 92" stroke="rgba(56,189,248,0.65)" stroke-width="1.3" fill="none"/>
              <path d="M36 28 L144 28" stroke="rgba(255,255,255,0.16)" stroke-dasharray="3 3" stroke-width="1"/>
              <circle cx="36" cy="28" r="14" fill="#101820" stroke="#d2ff37" stroke-width="1.3"/>
              <circle cx="144" cy="28" r="14" fill="#101820" stroke="#38bdf8" stroke-width="1.3"/>
              <circle cx="90" cy="58" r="16" fill="#162013" stroke="#d2ff37" stroke-width="1.6"/>
              <circle cx="90" cy="92" r="11" fill="#111" stroke="rgba(255,255,255,0.35)" stroke-width="1.2"/>
              <text x="36" y="31" text-anchor="middle" fill="#fff" font-size="6.5" font-weight="700">NET</text>
              <text x="144" y="31" text-anchor="middle" fill="#fff" font-size="6.5" font-weight="700">END</text>
              <text x="90" y="61" text-anchor="middle" fill="#d2ff37" font-size="6.8" font-weight="800">QMIX</text>
              <text x="90" y="95" text-anchor="middle" fill="#ccc" font-size="6" font-weight="700">ID</text>
            </svg>
          </div>
          <div class="mk-stat-rows">
            <div class="mk-stat-row"><span>React SOC</span><b class="lime-txt">50%</b></div>
            <div class="mk-stat-row"><span>FastAPI</span><b>READY</b></div>
          </div>
        </div>
      `;
    case "blockchain":
      return `
        <div class="mk mk-web3">
          <div class="mk-nav dark">
            <span class="mk-brand-dot" style="background:#38bdf8"></span>
            <span class="mk-nav-title white">ElectraChain</span>
            <span class="mk-nav-pill purple">ETH</span>
          </div>
          <div class="mk-chain-blocks">
            <div class="mk-block"><b>#01</b><span>GENESIS</span></div>
            <div class="mk-chain-arrow"></div>
            <div class="mk-block active"><b>#02</b><span>VOTE TX</span></div>
            <div class="mk-chain-arrow"></div>
            <div class="mk-block"><b>#03</b><span>VERIFIED</span></div>
          </div>
          <div class="mk-stat-rows">
            <div class="mk-stat-row"><span>Solidity</span><b>0.8.24</b></div>
            <div class="mk-stat-row"><span>Hardhat</span><b class="cyan-txt">LIVE</b></div>
          </div>
        </div>
      `;
    case "forensics":
      return `
        <div class="mk mk-forensics">
          <div class="mk-nav dark">
            <span class="mk-brand-dot" style="background:#fb7185"></span>
            <span class="mk-nav-title white">ELA Scan</span>
            <span class="mk-nav-pill dark">OpenCV</span>
          </div>
          <div class="mk-ela-box">
            <div class="mk-ela-grid"></div>
            <span class="mk-ela-target"></span>
            <span class="mk-ela-badge">TAMPER CHECK</span>
          </div>
          <div class="mk-stat-rows">
            <div class="mk-stat-row"><span>EXIF / ELA</span><b>PASS</b></div>
            <div class="mk-stat-row"><span>Copy-Move</span><b class="rose-txt">SCAN</b></div>
          </div>
        </div>
      `;
    case "cloudfs":
      return `
        <div class="mk mk-cloud">
          <div class="mk-nav dark">
            <span class="mk-brand-dot" style="background:#2dd4bf"></span>
            <span class="mk-nav-title white">CloudFS</span>
            <span class="mk-nav-pill teal">AES</span>
          </div>
          <div class="mk-blocks-grid">
            <span>B1 · 128K</span>
            <span>B2 · 128K</span>
            <span>B3 · 128K</span>
            <span class="rep">3× REP</span>
          </div>
          <div class="mk-stat-rows">
            <div class="mk-stat-row"><span>Cipher</span><b class="teal-txt">GCM</b></div>
            <div class="mk-stat-row"><span>Server</span><b>FLASK</b></div>
          </div>
        </div>
      `;
    case "movie":
      return `
        <div class="mk mk-cinema">
          <div class="mk-nav dark">
            <span class="mk-brand-dot" style="background:#818cf8"></span>
            <span class="mk-nav-title white">CineMatch</span>
            <span class="mk-nav-pill dark">TF-IDF</span>
          </div>
          <div class="mk-cinema-search">Find similar…</div>
          <div class="mk-poster-strip">
            <div class="mk-poster p1"></div>
            <div class="mk-poster p2"></div>
            <div class="mk-poster p3"></div>
          </div>
          <div class="mk-match-bars">
            <div class="mk-bar-item"><span>#1</span><div class="mk-track"><i style="width:96%"></i></div><b>96%</b></div>
            <div class="mk-bar-item"><span>#2</span><div class="mk-track"><i style="width:91%"></i></div><b>91%</b></div>
          </div>
        </div>
      `;
    case "titanic":
      return `
        <div class="mk mk-titanic">
          <div class="mk-nav dark">
            <span class="mk-brand-dot" style="background:#38bdf8"></span>
            <span class="mk-nav-title white">Titanic ML</span>
            <span class="mk-nav-pill dark">EDA</span>
          </div>
          <div class="mk-bars-chart">
            <i style="height:36%"></i>
            <i style="height:78%" class="hi"></i>
            <i style="height:54%"></i>
            <i style="height:88%" class="hi"></i>
            <i style="height:44%"></i>
          </div>
          <div class="mk-stat-rows">
            <div class="mk-stat-row"><span>Seaborn</span><b>EDA</b></div>
            <div class="mk-stat-row"><span>Sklearn</span><b class="cyan-txt">FIT</b></div>
          </div>
        </div>
      `;
    case "simon":
      return `
        <div class="mk mk-simon">
          <div class="mk-nav dark">
            <span class="mk-nav-title white">Simon Says</span>
            <span class="mk-nav-pill dark">LVL 4</span>
          </div>
          <div class="mk-simon-pad">
            <span class="pad-g"></span>
            <span class="pad-r"></span>
            <span class="pad-y"></span>
            <span class="pad-b"></span>
          </div>
          <div class="mk-stat-rows">
            <div class="mk-stat-row"><span>Mode</span><b>JS DOM</b></div>
          </div>
        </div>
      `;
    case "portfolio":
      return `
        <div class="mk mk-mono">
          <div class="mk-nav dark">
            <span class="mk-mini-p">P</span>
            <span class="mk-nav-title white">prem.dev</span>
            <span class="mk-nav-pill dark">Vercel</span>
          </div>
          <div class="mk-mono-hero">
            <div class="mk-mono-eyebrow">TS · REACT · VITE</div>
            <div class="mk-mono-big">PREM<br/>NIKAM.</div>
          </div>
          <div class="mk-mono-cards">
            <span></span>
            <span></span>
          </div>
        </div>
      `;
    case "evillage":
      return `
        <div class="mk mk-light">
          <div class="mk-nav">
            <span class="mk-brand-dot" style="background:#10b981"></span>
            <span class="mk-nav-title">My E-Village</span>
            <span class="mk-nav-pill">DRF</span>
          </div>
          <div class="mk-ev-grid">
            <div class="mk-ev-card"><b style="color:#059669">●</b><span>Governance</span></div>
            <div class="mk-ev-card"><b style="color:#2563eb">●</b><span>Healthcare</span></div>
            <div class="mk-ev-card"><b style="color:#7c3aed">●</b><span>Education</span></div>
            <div class="mk-ev-card"><b style="color:#ea580c">●</b><span>Marketplace</span></div>
          </div>
          <div class="mk-ev-status">
            <span>JWT Auth</span>
            <strong>cPanel Live</strong>
          </div>
        </div>
      `;
    case "sih":
      return `
        <div class="mk mk-obsidian">
          <div class="mk-nav dark">
            <span class="mk-nav-title white">SIH Internal</span>
            <span class="mk-nav-pill gold">FINALIST</span>
          </div>
          <div class="mk-rank-center">
            <span class="mk-rank-num">02</span>
            <span class="mk-rank-label">2ND RANK · TEAM PROJECT</span>
          </div>
          <div class="mk-circuit-line"></div>
        </div>
      `;
    case "gemini":
      return `
        <div class="mk mk-gemini">
          <div class="mk-nav dark">
            <span class="mk-nav-title white">Google Gemini</span>
            <span class="mk-nav-pill dark">2026</span>
          </div>
          <div class="mk-gem-center">
            <svg width="58" height="58" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="gemGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#60a5fa"/>
                  <stop offset="0.55" stop-color="#a78bfa"/>
                  <stop offset="1" stop-color="#f8fafc"/>
                </linearGradient>
              </defs>
              <path d="M32 4C34.5 21 43 29.5 60 32C43 34.5 34.5 43 32 60C29.5 43 21 34.5 4 32C21 29.5 29.5 21 32 4Z" fill="url(#gemGrad)"/>
            </svg>
            <span>Student Ambassador</span>
          </div>
        </div>
      `;
    case "dsa":
    default:
      return `
        <div class="mk mk-code">
          <div class="mk-nav dark">
            <span class="mk-win-dots"><i></i><i></i><i></i></span>
            <span class="mk-nav-title white">Main.java</span>
          </div>
          <pre class="mk-pre"><span class="kw">class</span> Node {
  <span class="kw">int</span> val;
  Node left, right;
}
<span class="cm">// O(log n) search</span>
<span class="fn">solve</span>(root, key);</pre>
          <div class="mk-tree-mini">
            <span class="tn top"></span>
            <span class="tn l"></span>
            <span class="tn r"></span>
          </div>
        </div>
      `;
  }
}

function createPortfolioCard(item) {
  const toolPills = item.toolBadges
    .map((t) => `<span class="tool-pill" title="${TOOL_LABELS[t] || t}" aria-label="${TOOL_LABELS[t] || t}">${TOOL_ICONS[t] || ""}</span>`)
    .join("");

  const badgeHtml = item.badge
    ? `<span class="status-badge">${item.badge}</span>`
    : "";

  const previewHtml = item.screenshot
    ? `<img class="card-shot-img" src="${item.screenshot}" alt="${item.name} screenshot" loading="lazy" />`
    : renderMockup(item.mockupType);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "template-card portfolio-card showcase-card";
  btn.innerHTML = `
    <div class="card-bg" aria-hidden="true" style="background: ${item.glow};"></div>
    <div class="showcase-media">
      <div class="showcase-media-inner${item.screenshot ? "" : " is-mockup"}">
        ${previewHtml}
      </div>
    </div>
    <div class="showcase-info">
      <div class="showcase-title-bar">
        <div class="card-title-row">
          <span class="card-title">${item.name}</span>
          ${badgeHtml}
        </div>
        <div class="showcase-tools-inline">${toolPills}</div>
      </div>
      <div class="showcase-bottom-row">
        <p class="card-subline">${item.subtitle}</p>
        <p class="card-meta">
          ${item.category}<span class="card-meta-sep">/</span>${item.metaRight}
        </p>
      </div>
    </div>
  `;
  btn.addEventListener("click", () => openDetailModal(item));
  return btn;
}

function renderCatalog() {
  const filterValue = document.getElementById("category-filter").value;
  const query = document.getElementById("search-input").value.trim().toLowerCase();

  const matches = (item) => {
    if (filterValue !== "__all__" && item.filterKey !== filterValue) return false;
    if (!query) return true;
    const haystack = [
      item.name,
      item.subtitle,
      item.category,
      item.metaRight,
      item.badge || "",
      item.summary,
      ...item.tech,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  };

  const projectMatches = PROJECTS.filter(matches);
  const milestoneMatches = MILESTONES.filter(matches);

  const projectsGrid = document.getElementById("projects-grid");
  const milestonesGrid = document.getElementById("milestones-grid");
  const milestonesSection = document.getElementById("experience");
  const milestonesCount = document.getElementById("milestones-count");
  const emptyState = document.getElementById("main-empty");

  projectsGrid.innerHTML = "";
  projectMatches.forEach((item) => projectsGrid.appendChild(createPortfolioCard(item)));

  milestonesGrid.innerHTML = "";
  milestoneMatches.forEach((item) => milestonesGrid.appendChild(createPortfolioCard(item)));
  milestonesCount.textContent = `(${milestoneMatches.length})`;

  projectsGrid.hidden = projectMatches.length === 0;
  milestonesSection.hidden = milestoneMatches.length === 0;
  emptyState.hidden = projectMatches.length + milestoneMatches.length > 0;
}

function renderOtherRepos() {
  const container = document.getElementById("other-repos-grid");
  if (!container) return;

  container.innerHTML = OTHER_REPOS.map(
    (repo) => `
      <a class="repo-chip-card" href="${repo.url}" target="_blank" rel="noopener noreferrer">
        <div class="repo-chip-head">
          <span class="repo-chip-name">${repo.name}</span>
          <span class="repo-chip-arrow" aria-hidden="true">↗</span>
        </div>
        <p class="repo-chip-desc">${repo.desc}</p>
        <span class="repo-chip-meta">${repo.meta}</span>
      </a>
    `
  ).join("");
}

function renderCertificates() {
  const grid = document.getElementById("certs-grid");
  if (!grid || typeof CERTIFICATES === "undefined") return;

  grid.innerHTML = "";
  CERTIFICATES.forEach((cert) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "cert-card";
    card.innerHTML = `
      <div class="cert-thumb-wrap">
        <img src="${cert.image}" alt="${cert.title} certificate" loading="lazy" />
        <span class="cert-zoom-hint" aria-hidden="true">View full size ↗</span>
      </div>
      <div class="cert-info">
        <div class="cert-title-row">
          <h3 class="cert-title">${cert.title}</h3>
          <span class="status-badge">${cert.badge}</span>
        </div>
        <p class="cert-issuer">${cert.issuer}</p>
        <div class="cert-meta-row">
          <span>${cert.credential}</span>
          <span>${cert.date}</span>
        </div>
      </div>
    `;
    card.addEventListener("click", () => openCertModal(cert));
    grid.appendChild(card);
  });
}

function openCertModal(cert) {
  const modal = document.getElementById("cert-modal");
  document.getElementById("cert-modal-title").textContent = cert.title;
  document.getElementById("cert-modal-subtitle").textContent = cert.subtitle;
  document.getElementById("cert-modal-badge").textContent = cert.badge;
  const img = document.getElementById("cert-modal-img");
  img.src = cert.image;
  img.alt = `${cert.title} certificate`;
  document.getElementById("cert-modal-cred").textContent = cert.credential;
  document.getElementById("cert-modal-date").textContent = cert.date;

  const ctaWrap = document.getElementById("cert-modal-cta-wrap");
  if (cert.verifyUrl) {
    ctaWrap.className = "modal-sticky-cta modal-cta-row";
    ctaWrap.innerHTML = `
      <a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="modal-buy-btn">Verify on Udemy ↗</a>
      <a href="${cert.image}" download class="modal-secondary-btn">Download</a>
    `;
  } else if (cert.pdfUrl) {
    ctaWrap.className = "modal-sticky-cta modal-cta-row";
    ctaWrap.innerHTML = `
      <a href="${cert.pdfUrl}" target="_blank" rel="noopener noreferrer" class="modal-buy-btn">Open Original PDF ↗</a>
      <a href="${cert.pdfUrl}" download class="modal-secondary-btn">Download</a>
    `;
  } else {
    ctaWrap.className = "modal-sticky-cta";
    ctaWrap.innerHTML = `
      <a href="${cert.image}" target="_blank" rel="noopener noreferrer" class="modal-buy-btn">Open Full-Resolution Image ↗</a>
    `;
  }

  openModalEl(modal);
}

function initFilters() {
  const catFilter = document.getElementById("category-filter");
  const searchInput = document.getElementById("search-input");
  const resetBtn = document.getElementById("reset-filter-btn");

  catFilter.addEventListener("change", renderCatalog);
  searchInput.addEventListener("input", renderCatalog);
  resetBtn.addEventListener("click", () => {
    catFilter.value = "__all__";
    searchInput.value = "";
    renderCatalog();
  });

  renderCatalog();
}

function initTechTicker() {
  const track = document.getElementById("tech-ticker-track");
  if (!track) return;

  const makeList = (hidden) => {
    const ul = document.createElement("ul");
    ul.className = "platforms-list";
    if (hidden) ul.setAttribute("aria-hidden", "true");
    ul.innerHTML = TECH_TICKER.map(
      (tech) => `<li><span class="platform-wordmark tech-ticker-word">${tech}</span></li>`
    ).join("");
    return ul;
  };

  track.appendChild(makeList(false));
  track.appendChild(makeList(true));
}

function initSkillsCard() {
  const list = document.getElementById("skills-card-list");
  if (!list) return;

  list.innerHTML = PROFILE.skills
    .map(
      (group) => `
      <li>
        ${CHECK_SVG}
        <span><strong>${group.label}:</strong> ${group.items}</span>
      </li>
    `
    )
    .join("");
}

function initFaq() {
  const faqList = document.getElementById("faq-list");
  if (!faqList) return;

  FAQ_ITEMS.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = `faq-item${item.openByDefault ? " open" : ""}`;
    row.innerHTML = `
      <button
        type="button"
        class="faq-trigger"
        aria-expanded="${item.openByDefault ? "true" : "false"}"
        aria-controls="faq-panel-${index}"
      >
        <span class="faq-question">${item.question}</span>
        <span class="faq-toggle-icon" aria-hidden="true">
          ${PLUS_SVG}
          ${MINUS_SVG}
        </span>
      </button>
      <div class="faq-answer-wrap" id="faq-panel-${index}" role="region">
        <div class="faq-answer-inner">
          <p class="faq-answer">${item.answer}</p>
        </div>
      </div>
    `;

    const trigger = row.querySelector(".faq-trigger");
    trigger.addEventListener("click", () => {
      const isOpen = row.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });

    faqList.appendChild(row);
  });
}

function initHeroParallax() {
  const heroBgImg = document.getElementById("hero-bg-img");
  if (!heroBgImg) return;

  let ticking = false;
  const update = () => {
    const offset = Math.min((window.scrollY || 0) * 0.14, 170);
    heroBgImg.style.transform = `rotate(-12deg) scale(1.12) translate3d(0, ${offset}px, 0)`;
    ticking = false;
  };

  update();
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
}

function initScrambleTagline() {
  const el = document.getElementById("scramble-phrase");
  if (!el) return;

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let phraseIdx = 0;

  const scrambleTo = (target) => {
    let frame = 0;
    const totalFrames = 26;
    const timer = window.setInterval(() => {
      frame += 1;
      const revealCount = Math.floor((frame / totalFrames) * target.length);
      let output = "";
      for (let i = 0; i < target.length; i += 1) {
        if (target[i] === " ") output += " ";
        else if (i < revealCount) output += target[i];
        else output += chars[Math.floor(Math.random() * chars.length)];
      }
      el.textContent = output;
      if (frame >= totalFrames) {
        window.clearInterval(timer);
        el.textContent = target;
      }
    }, 36);
  };

  window.setInterval(() => {
    phraseIdx = (phraseIdx + 1) % TAGLINE_PHRASES.length;
    scrambleTo(TAGLINE_PHRASES[phraseIdx]);
  }, 3200);
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-status");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    if (!name || !email) return;

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Hi Prem,\n\n${message || "I saw your portfolio and would love to connect."}\n\nBest,\n${name} (${email})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    status.textContent = `Opening your email client to message ${PROFILE.email}…`;
    status.hidden = false;
    form.reset();
  });
}

function initCopyButtons() {
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email");
      const originalText = btn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = "Email copied!";
      } catch {
        btn.textContent = email;
      }
      window.setTimeout(() => {
        btn.textContent = originalText;
      }, 1800);
    });
  });
}

function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    const isHidden = menu.hidden;
    menu.hidden = !isHidden;
    btn.setAttribute("aria-expanded", String(isHidden));
  });

  menu.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      menu.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    });
  });
}

function populateResumeModal() {
  const container = document.getElementById("resume-modal-scroll");
  if (!container) return;

  const exp = PROJECTS.find((p) => p.id === "my-evillage") || PROJECTS[0];
  container.innerHTML = `
    <div class="modal-why-card">
      <p class="modal-why-title">Summary</p>
      <p class="resume-prose">${PROFILE.summary}</p>
      <div class="resume-links-row">
        <a href="${PROFILE.github}" target="_blank" rel="noopener noreferrer">GitHub (16 repos) ↗</a>
        <a href="${PROFILE.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href="${PROFILE.portfolio}" target="_blank" rel="noopener noreferrer">Live Site ↗</a>
        <a href="assets/Prem_Nikam_Resume.pdf" target="_blank" rel="noopener noreferrer">Download PDF ↗</a>
        <a href="${PROFILE.phoneHref}">${PROFILE.phone}</a>
      </div>
    </div>

    <div class="modal-why-card">
      <p class="modal-why-title">Experience</p>
      <div class="resume-entry-head">
        <strong>Training Intern · Elite Software</strong>
        <span>Jan 2026 – Feb 2026</span>
      </div>
      <p class="resume-muted">My E-Village · Python, Django, DRF, Bootstrap, SQLite · Live: pr.interns-es3.co.in</p>
      <ul class="features-list modal-why-list">
        ${exp.bullets.map((b) => `<li>${CHECK_SVG}<span>${b}</span></li>`).join("")}
      </ul>
    </div>

    <div class="modal-why-card">
      <p class="modal-why-title">Projects (${PROJECTS.length})</p>
      <div class="resume-projects-stack">
        ${PROJECTS.map(
          (p) => `
          <div class="resume-mini-proj">
            <div class="resume-entry-head">
              <strong>${p.name} — ${p.subtitle}</strong>
              <span>${p.metaRight}</span>
            </div>
            <p class="resume-muted">${p.tech.join(", ")}</p>
          </div>
        `
        ).join("")}
      </div>
    </div>

    <div class="modal-why-card">
      <p class="modal-why-title">Education</p>
      ${PROFILE.education
        .map(
          (ed) => `
        <div class="resume-mini-proj">
          <div class="resume-entry-head">
            <strong>${ed.degree}</strong>
            <span>${ed.period}</span>
          </div>
          <p class="resume-muted">${ed.school} · ${ed.score}</p>
        </div>
      `
        )
        .join("")}
    </div>

    <div class="modal-why-card">
      <p class="modal-why-title">Achievements</p>
      <ul class="features-list modal-why-list">
        ${PROFILE.achievements.map((a) => `<li>${CHECK_SVG}<span>${a}</span></li>`).join("")}
      </ul>
    </div>
  `;
}

function openModalEl(modal) {
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModalEl(modal) {
  if (!modal) return;
  modal.hidden = true;
  const anyOpen = ["resume-modal", "detail-modal", "cert-modal"].some((id) => {
    const el = document.getElementById(id);
    return el && !el.hidden;
  });
  if (!anyOpen) {
    document.body.style.overflow = "";
  }
}

function openDetailModal(item) {
  const modal = document.getElementById("detail-modal");
  document.getElementById("detail-modal-title").textContent = item.name;
  document.getElementById("detail-modal-subtitle").textContent = `${item.subtitle} · ${item.period}`;
  document.getElementById("detail-modal-badge").textContent = item.badge || item.category;

  const previewBlock = item.screenshot
    ? `<a href="${item.screenshot}" target="_blank" rel="noopener noreferrer" class="detail-shot-link" title="Open full screenshot">
         <img class="detail-shot-img" src="${item.screenshot}" alt="${item.name} screenshot" />
       </a>`
    : `<div class="detail-preview-frame">${renderMockup(item.mockupType)}</div>`;

  const body = document.getElementById("detail-modal-body");
  body.innerHTML = `
    <div class="detail-preview-stage${item.screenshot ? " is-wide" : ""}" style="background: ${item.glow};">
      ${previewBlock}
    </div>
    <div class="modal-why-card">
      <p class="resume-prose">${item.summary}</p>
      <div class="detail-tech-pills">
        ${item.tech.map((t) => `<span class="detail-tech-pill">${t}</span>`).join("")}
      </div>
    </div>
    <div class="modal-why-card">
      <p class="modal-why-title">Highlights</p>
      <ul class="features-list modal-why-list">
        ${item.bullets.map((b) => `<li>${CHECK_SVG}<span>${b}</span></li>`).join("")}
      </ul>
    </div>
  `;

  const ctaWrap = document.getElementById("detail-modal-cta-wrap");
  if (item.secondaryUrl) {
    ctaWrap.className = "modal-sticky-cta modal-cta-row";
    ctaWrap.innerHTML = `
      <a href="${item.linkUrl}" target="_blank" rel="noopener noreferrer" class="modal-buy-btn">${item.linkLabel}</a>
      <a href="${item.secondaryUrl}" target="_blank" rel="noopener noreferrer" class="modal-secondary-btn">${item.secondaryLabel}</a>
    `;
  } else {
    ctaWrap.className = "modal-sticky-cta";
    ctaWrap.innerHTML = `
      <a href="${item.linkUrl}" target="_blank" rel="noopener noreferrer" class="modal-buy-btn">${item.linkLabel}</a>
    `;
  }

  body.scrollTop = 0;
  openModalEl(modal);
}

function initModals() {
  populateResumeModal();

  const resumeModal = document.getElementById("resume-modal");
  const detailModal = document.getElementById("detail-modal");
  const certModal = document.getElementById("cert-modal");

  document.querySelectorAll('[data-open-modal="resume"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("resume-modal-scroll").scrollTop = 0;
      openModalEl(resumeModal);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const kind = btn.getAttribute("data-close-modal");
      if (kind === "resume") closeModalEl(resumeModal);
      else if (kind === "cert") closeModalEl(certModal);
      else closeModalEl(detailModal);
    });
  });

  [resumeModal, detailModal, certModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModalEl(modal);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModalEl(resumeModal);
      closeModalEl(detailModal);
      closeModalEl(certModal);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initFilters();
  renderOtherRepos();
  renderCertificates();
  initTechTicker();
  initSkillsCard();
  initFaq();
  initHeroParallax();
  initScrambleTagline();
  initContactForm();
  initCopyButtons();
  initMobileMenu();
  initModals();
});
