// parcours.js — Learning paths data and rendering

const PARCOURS_C1 = [
  {
    step: "1",
    title: "Consulting by Converteo",
    desc: "La formation générale au métier : posture de consultant, cadrage d'une mission, conduite et suivi, structuration des livrables.",
    chips: [
      { label: "Posture conseil" },
      { label: "Cadrage de mission" },
      { label: "Suivi & pilotage" },
      { label: "Livrables" }
    ]
  },
  {
    step: "2",
    title: "Socle IA",
    desc: "Base de connaissance obligatoire sur la culture et la maîtrise de l'IA : fondamentaux, prompting, usages outillés au quotidien et éthique.",
    chips: [
      { label: "Fondamentaux IA" },
      { label: "Prompting" },
      { label: "Usages outillés" },
      { label: "Éthique" }
    ]
  },
  {
    step: "3",
    title: "Socle Data solide",
    desc: "Nous sommes PM, mais chez Converteo la data est au cœur de tous les sujets : lecture et manipulation de la donnée, SQL, qualité et mesure de l'impact.",
    chips: [
      { label: "Fondamentaux de la data" },
      { label: "Qualité et gouvernance" },
      { label: "Analyse & mesure" },
      { label: "Plan de tracking" }
    ]
  },
  {
    step: "4",
    title: "Socle Design & Tech",
    desc: "Pour être efficace et pertinent en tant que PM, avec un focus Cloud : compréhension de l'architecture, design produit et environnement Cloud (GCP).",
    chips: [
      { label: "Cloud / GCP" },
      { label: "Architecture" },
      { label: "Design produit" },
      { label: "Design system" }
    ]
  },
  {
    step: "5",
    title: "Base du Product Management",
    desc: "Le cœur du métier de PM, sanctionné par deux certifications : PSPO 1 pour la partie delivery, PSPO 2 pour la discovery et la vision produit.",
    chips: [
      { label: "PSPO 1 · Delivery", cert: true },
      { label: "PSPO 2 · Discovery & Vision", cert: true }
    ]
  }
];

const PARCOURS_C2 = {
  pm: {
    special: "Cycle produit complet",
    intro: "Particularité : ce profil unifie la discovery et le delivery pour couvrir seul la gestion complète d'un produit data/IA. Sa progression se fait par paliers, du cadrage du problème jusqu'à la livraison mesurée, avec la donnée comme colonne vertébrale.",
    paliers: [
      "Palier 1 — Discovery : cadrer le bon problème, valider la valeur, prioriser les opportunités.",
      "Palier 2 — Delivery : livrer avec rigueur (backlog, specs, rituels) et mesurer l'impact (tracking, analyse)."
    ],
    majors: [
      { name: "Discovery & Validation d'opportunités", desc: "Recherche utilisateur, cadrage du problème, expérimentation et validation de la valeur." },
      { name: "Conception & Livraison (Delivery)", desc: "Backlog, spécifications, priorisation, rituels agiles et stratégie de lancement." }
    ],
    minor: { name: "Culture & Maîtrise de la Donnée", desc: "Plan de tracking, qualité de la donnée, analyse et mesure de l'impact — la colonne vertébrale du produit." },
    formats: [
      { type: "Masterclass", desc: "Gestion de produit data/IA de bout en bout, discovery — delivery." },
      { type: "Étude de cas", desc: "Sur missions Converteo réelles couvrant tout le cycle." },
      { type: "Mentorat", desc: "Pairing avec un CPO/PM senior sur les arbitrages amont et aval." },
      { type: "Paliers", desc: "Modules discovery puis delivery, articulés autour de la donnée." }
    ],
    validDesc: "Sur un produit data/IA réel, tenir le cycle complet — du cadrage de la valeur à la livraison mesurée — et le défendre devant un jury.",
    validDeliv: "Dossier discovery (opportunités + business case) + backlog & plan de tracking + dashboard de pilotage de la valeur."
  },
  builder: {
    intro: "Le Builder approfondit la construction. Ses deux majeurs sont techniques ; son mineur préserve le sens produit et la capacité à valider vite une hypothèse.",
    majors: [
      { name: "AI Building", desc: "Prototypage low/no-code, architecture agentique & RAG, orchestration, déploiement léger." },
      { name: "Fondamentaux & maîtrise technique IA", desc: "Prompt engineering avancé, FinOps, choix et arbitrage de modèles." }
    ],
    minor: { name: "Discovery & Expérimentation rapide", desc: "Conception/exploration et validation par MVP avant d'embarquer la tech." },
    formats: [
      { type: "Lab hands-on", desc: "Build en conditions réelles, du prototype au déploiement." },
      { type: "Hackathon", desc: "Sprints de construction encadrés, en binôme." },
      { type: "Certif. externe", desc: "Vertex AI / Google Cloud, orchestration agentique (LangGraph)." },
      { type: "Guilde build", desc: "Communauté de pratique pour entretenir l'état de l'art." }
    ],
    validDesc: "Livrer de bout en bout un agent ou prototype IA fonctionnel, en conditions sécurisées, avec démo live.",
    validDeliv: "Prototype fonctionnel + déploiement léger sécurisé + plan d'évaluation + dossier de handover."
  },
  ops: {
    intro: "L'AI Product Ops approfondit la diffusion et l'échelle. Ses deux majeurs portent l'enablement IA ; son mineur muscle l'influence.",
    majors: [
      { name: "Product Ops", desc: "Standardisation des process, organisation des équipes, gouvernance, facilitation, coaching." },
      { name: "Adoption & Diffusion de l'IA", desc: "Conduite du changement, évangélisation, animation de communauté IA." }
    ],
    minor: { name: "Communication stratégique & Storytelling", desc: "Influence, négociation et storytelling pour aligner sans autorité." },
    formats: [
      { type: "Atelier facilitation", desc: "Conception et animation d'ateliers multidisciplinaires." },
      { type: "Module conduite du changement", desc: "ADKAR, gestion des résistances, réseau de champions." },
      { type: "Communauté de pratique", desc: "Animation de demo days et de rituels de diffusion." },
      { type: "Mentorat", desc: "Pairing avec un Head of Product / Product Ops senior." }
    ],
    validDesc: "Concevoir et défendre un dispositif de passage à l'échelle d'un produit ou outil IA déployé en interne.",
    validDeliv: "Plan d'adoption + dispositif de gouvernance + plan d'animation de communauté."
  }
};

const ParcoursUI = {
  _initialized: false,

  buildC1() {
    const grid = document.getElementById("parc-c1-grid");
    if (!grid) return;
    grid.innerHTML = PARCOURS_C1.map(b => `
      <div class="parc-socle">
        <div class="parc-socle-idx">${b.step}</div>
        <div class="parc-socle-body">
          <h4 class="parc-brick-title">${b.title}</h4>
          <p class="parc-brick-desc">${b.desc}</p>
          <div class="parc-chips">
            ${b.chips.map(c => `<span class="parc-chip${c.cert ? " parc-chip-cert" : ""}">${c.label}</span>`).join("")}
          </div>
        </div>
      </div>`).join("");
  },

  buildC2Switch() {
    const sw = document.getElementById("parc-c2-switch");
    if (!sw) return;
    sw.innerHTML = PROFILE_DATA.profiles.map((p, i) => `
      <button class="parc-c2-btn${i === 0 ? " parc-c2-on" : ""}" data-key="${p.key}" style="--pc:${p.hex}">
        <span class="parc-c2-dot"></span>${p.name}
      </button>`).join("");

    sw.querySelectorAll(".parc-c2-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        sw.querySelectorAll(".parc-c2-btn").forEach(b => b.classList.remove("parc-c2-on"));
        btn.classList.add("parc-c2-on");
        this.renderC2Panel(btn.dataset.key);
      });
    });
  },

  renderC2Panel(key) {
    const panel = document.getElementById("parc-c2-panel");
    if (!panel) return;
    const profile = PROFILE_DATA.profiles.find(p => p.key === key);
    const c2 = PARCOURS_C2[key];

    const specialBadge = c2.special
      ? `<span class="parc-special" style="border-color:${profile.hex};color:${profile.hex}">${c2.special}</span>`
      : "";

    const paliersHtml = c2.paliers ? `
      <div class="parc-paliers">
        <div class="parc-paliers-label">Approche progressive</div>
        <ol class="parc-paliers-list">
          ${c2.paliers.map(p => `<li>${p}</li>`).join("")}
        </ol>
      </div>` : "";

    const focusHtml = [
      ...c2.majors.map(m => `
        <div class="parc-focus parc-focus-maj" style="--pc:${profile.hex}">
          <span class="parc-focus-tag parc-focus-tag-maj">Majeur</span>
          <div><strong class="parc-focus-name">${m.name}</strong><span class="parc-focus-desc">${m.desc}</span></div>
        </div>`),
      `<div class="parc-focus parc-focus-min" style="--pc:${profile.hex}">
        <span class="parc-focus-tag parc-focus-tag-min">Mineur</span>
        <div><strong class="parc-focus-name">${c2.minor.name}</strong><span class="parc-focus-desc">${c2.minor.desc}</span></div>
      </div>`
    ].join("");

    const formatsHtml = c2.formats.map(f => `
      <div class="parc-fmt">
        <span class="parc-fmt-type" style="color:${profile.hex}">${f.type}</span>
        <span class="parc-fmt-desc">${f.desc}</span>
      </div>`).join("");

    panel.style.setProperty("--pc", profile.hex);
    panel.innerHTML = `
      <div class="parc-c2-main" style="border-left-color:${profile.hex}">
        <div class="parc-c2-head">
          <div>
            <h4 class="parc-c2-name" style="color:${profile.hex}">${profile.name}</h4>
            <div class="parc-c2-role">${profile.role}</div>
          </div>
          ${specialBadge}
        </div>
        <p class="parc-c2-intro">${c2.intro}</p>
        ${paliersHtml}
        <div class="parc-focus-list">${focusHtml}</div>
      </div>
      <div class="parc-c2-side">
        <div class="parc-c2-box">
          <div class="parc-box-head"><span class="parc-box-dot" style="background:${profile.hex}"></span>Formats à créer</div>
          <div class="parc-fmt-list">${formatsHtml}</div>
        </div>
        <div class="parc-c2-box">
          <div class="parc-box-head"><span class="parc-box-dot" style="background:${profile.hex}"></span>Projet de validation</div>
          <p class="parc-valid-desc">${c2.validDesc}</p>
          <div class="parc-valid-deliv" style="border-left-color:${profile.hex}">
            <strong>Livrable :</strong> ${c2.validDeliv}
          </div>
        </div>
      </div>`;
  },

  init() {
    if (this._initialized) return;
    this._initialized = true;
    this.buildC1();
    this.buildC2Switch();
    this.renderC2Panel("pm");
  }
};
