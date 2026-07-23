// profiles.js - Profile data and rendering

const PROFILE_DATA = {
  categories: [
    "1. Stratégie & Vision Produit",
    "2. Découverte & Validation d'Opportunités (Discovery)",
    "3. Conception & Livraison (Delivery)",
    "4. Culture & Maîtrise de la Donnée",
    "5. Socle Technique & Design",
    "6. Product Ops",
    "7. Culture et maîtrise de l'IA",
    "8. AI building"
  ],
  // Short labels for radar axes
  catLabels: [
    ["Stratégie &", "Vision"],
    ["Discovery"],
    ["Delivery"],
    ["Donnée"],
    ["Technique &", "Design"],
    ["Product Ops"],
    ["Maîtrise IA"],
    ["AI Building"]
  ],
  profiles: [
    {
      key: "pm",
      name: "Data & AI Product Manager",
      role: "Le Product Manager complet boosté sur la data et l'IA",
      tag: "Porte la vision, le business case et le pilotage de la valeur des produits IA.",
      hex: "#E8B84B",
      total: 157.0,
      mean: 2.80,
      values: [2.79, 2.80, 3.30, 2.88, 3.00, 2.50, 2.85, 2.33],
      desc: "Le propriétaire de bout en bout d'un produit data ou IA. Il couvre tout le cycle — cadrer le bon problème en discovery, puis le livrer avec rigueur — en s'appuyant sur une solide maîtrise de la donnée pour décider et mesurer. C'est le profil le plus complet et le plus équilibré de la practice : il tient seul la gestion d'un produit, du « pourquoi » au « livré ».",
      peaks: [[2, 3.30], [4, 3.00], [3, 2.88]],
      lows: [[7, 2.33]]
    },
    {
      key: "builder",
      name: "Agentic Product Builder",
      role: "Le constructeur capable d'apporter l'expertise Product à l'ingénierie IA",
      tag: "Prototype, orchestre et déploie. L'ADN technique de la practice.",
      hex: "#F0654E",
      total: 157.0,
      mean: 2.80,
      values: [2.21, 3.00, 2.60, 2.75, 3.00, 1.67, 3.23, 3.58],
      desc: "Le bâtisseur de la practice. Il transforme une hypothèse en agent ou prototype IA fonctionnel en quelques jours — prompt, architecture agentique/RAG, orchestration, déploiement léger — et sait désormais valider vite par l'expérimentation. Sa valeur est de dé-risquer ce que les autres se contentent de spécifier, en gardant assez de sens produit pour ne pas construire dans le vide.",
      peaks: [[7, 3.58], [6, 3.23], [4, 3.00]],
      lows: [[5, 1.67]]
    },
    {
      key: "ops",
      name: "AI Product Ops",
      role: "L'organisateur à l'échelle capable d'évangéliser la culture Product et IA",
      tag: "Standardise, structure, coache et diffuse l'IA dans l'organisation.",
      hex: "#B08CE0",
      total: 157.0,
      mean: 2.80,
      values: [3.36, 2.80, 2.50, 2.56, 3.00, 3.58, 2.88, 1.58],
      desc: "Le diffuseur de la culture produit et IA à l'échelle. Il standardise les process, structure l'organisation, pilote la gouvernance et fait adopter l'IA par les équipes via la conduite du changement, le coaching et l'évangélisation. Sa force est l'enablement : transformer des pratiques individuelles en culture collective.",
      peaks: [[5, 3.58], [0, 3.36], [4, 3.00]],
      lows: [[7, 1.58]]
    }
  ]
};

// Full skill data from Profils_cibles tab (56 skills, 8 categories)
// values order: [PM, Builder, Ops]
const PROFILE_SKILLS = [
  // Cat 0: Stratégie & Vision Produit
  { id: "1.1.1", cat: 0, sub: "Élaboration de la Stratégie", name: "Analyse du Marché & Concurrence", values: [2.5, 2.0, 3.0] },
  { id: "1.1.2", cat: 0, sub: "Élaboration de la Stratégie", name: "Vision Produit", values: [3.0, 2.5, 3.0] },
  { id: "1.1.3", cat: 0, sub: "Élaboration de la Stratégie", name: "Business & Modèle Éco.", values: [3.0, 3.0, 3.0] },
  { id: "1.2.1", cat: 0, sub: "Communication & Alignement de la Stratégie", name: "Construction & Gestion de Roadmap", values: [3.0, 2.0, 3.5] },
  { id: "1.2.2", cat: 0, sub: "Communication & Alignement de la Stratégie", name: "Influence & Négociation", values: [3.0, 2.0, 3.5] },
  { id: "1.2.3", cat: 0, sub: "Communication & Alignement de la Stratégie", name: "Communication Stratégique & Storytelling", values: [2.5, 2.0, 4.0] },
  { id: "1.3.1", cat: 0, sub: "Viabilité & Conformité réglementaire", name: "Culture légale & Conformité", values: [2.5, 2.0, 3.5] },
  // Cat 1: Discovery
  { id: "2.1.1", cat: 1, sub: "Recherche & Génération d'Insights", name: "Recherche Utilisateur Qualitative", values: [3.0, 3.0, 3.0] },
  { id: "2.1.2", cat: 1, sub: "Recherche & Génération d'Insights", name: "Analyse de Données Quantitatives", values: [2.5, 3.0, 3.0] },
  { id: "2.2.1", cat: 1, sub: "Synthèse & Expérimentation", name: "Définition du Problème & Idéation", values: [3.0, 3.5, 3.0] },
  { id: "2.2.2", cat: 1, sub: "Synthèse & Expérimentation", name: "Conception & Exploration", values: [3.0, 3.5, 3.0] },
  { id: "2.2.3", cat: 1, sub: "Synthèse & Expérimentation", name: "Expérimentation & Validation", values: [2.5, 2.0, 2.0] },
  // Cat 2: Delivery
  { id: "3.1.1", cat: 2, sub: "Planification & Priorisation", name: "Gestion de Backlog & Spécifications", values: [3.5, 3.0, 2.0] },
  { id: "3.1.2", cat: 2, sub: "Planification & Priorisation", name: "Priorisation", values: [3.5, 3.0, 3.0] },
  { id: "3.2.1", cat: 2, sub: "Exécution & Lancement", name: "Animation d'équipe & Rituels Agiles", values: [3.5, 2.0, 3.0] },
  { id: "3.2.2", cat: 2, sub: "Exécution & Lancement", name: "Stratégie de Qualité & Tests (QA)", values: [3.0, 3.0, 2.0] },
  { id: "3.2.3", cat: 2, sub: "Exécution & Lancement", name: "Stratégie de Lancement (Go-to-Market)", values: [3.0, 2.0, 2.5] },
  // Cat 3: Donnée
  { id: "4.1.1", cat: 3, sub: "Stratégie de Mesure", name: "Définition des KPIs & North Star Metric", values: [3.0, 3.0, 3.0] },
  { id: "4.1.2", cat: 3, sub: "Stratégie de Mesure", name: "Conception du Plan de Tracking", values: [2.5, 2.5, 1.0] },
  { id: "4.2.1", cat: 3, sub: "Analyse & Interprétation", name: "Maîtrise des Outils d'Analyse", values: [2.5, 3.0, 1.0] },
  { id: "4.2.2", cat: 3, sub: "Analyse & Interprétation", name: "Transformation de la Donnée en Insight", values: [3.0, 3.0, 3.0] },
  { id: "4.3.1", cat: 3, sub: "Communication & Culture Data", name: "Visualisation & Communication", values: [3.0, 2.5, 3.5] },
  { id: "4.3.2", cat: 3, sub: "Communication & Culture Data", name: "Instaurer une Culture Data-Informed", values: [3.0, 2.5, 3.5] },
  { id: "4.4.1", cat: 3, sub: "Fiabilité & Gouvernance", name: "Qualité & Intégrité", values: [3.0, 3.0, 2.5] },
  { id: "4.4.2", cat: 3, sub: "Fiabilité & Gouvernance", name: "Gouvernance", values: [3.0, 2.5, 3.0] },
  // Cat 4: Socle Technique & Design
  { id: "5.1.1", cat: 4, sub: "Principes de Product Design", name: "Principes d'Ergonomie & Design d'Interaction", values: [3.0, 3.0, 3.0] },
  { id: "5.1.2", cat: 4, sub: "Principes de Product Design", name: "Compréhension du Processus de Design", values: [3.0, 3.0, 3.0] },
  { id: "5.1.3", cat: 4, sub: "Principes de Product Design", name: "Culture du Design System", values: [3.0, 3.0, 3.0] },
  { id: "5.2.1", cat: 4, sub: "Principes d'Ingénierie", name: "Compréhension de l'Architecture Logicielle", values: [3.0, 3.0, 3.0] },
  { id: "5.2.2", cat: 4, sub: "Principes d'Ingénierie", name: "Compréhension du Cycle de Développement", values: [3.0, 3.0, 3.0] },
  { id: "5.2.3", cat: 4, sub: "Principes d'Ingénierie", name: "Fondamentaux du Cloud & Infrastructure", values: [3.0, 3.0, 3.0] },
  // Cat 5: Product Ops
  { id: "6.1.1", cat: 5, sub: "Processus & Outils", name: "Standardisation des Processus", values: [2.5, 2.0, 3.5] },
  { id: "6.1.2", cat: 5, sub: "Processus & Outils", name: "Gouvernance de la documentation Produit", values: [2.5, 2.0, 3.5] },
  { id: "6.2.1", cat: 5, sub: "Organisation", name: "Organisation des équipes", values: [3.0, 1.0, 3.5] },
  { id: "6.2.2", cat: 5, sub: "Organisation", name: "Pilotage & Gouvernance", values: [2.5, 1.0, 3.5] },
  { id: "6.3.1", cat: 5, sub: "Culture", name: "Facilitation et animation d'ateliers", values: [2.5, 3.0, 3.5] },
  { id: "6.3.2", cat: 5, sub: "Culture", name: "Coaching & Mentorat", values: [2.0, 1.0, 4.0] },
  // Cat 6: Culture et maîtrise de l'IA
  { id: "7.1.1", cat: 6, sub: "Fondamentaux IA", name: "Fondamentaux et cas d'usage", values: [3.0, 3.5, 3.5] },
  { id: "7.1.2", cat: 6, sub: "Fondamentaux IA", name: "FinOps", values: [3.0, 3.5, 3.0] },
  { id: "7.1.3", cat: 6, sub: "Fondamentaux IA", name: "Prompt Engineering", values: [3.0, 4.0, 2.5] },
  { id: "7.2.1", cat: 6, sub: "Stratégie & Opportunités IA", name: "Identification d'opportunités IA", values: [3.0, 3.5, 3.0] },
  { id: "7.2.2", cat: 6, sub: "Stratégie & Opportunités IA", name: "Stratégie data & Valeur business", values: [3.0, 3.0, 3.0] },
  { id: "7.2.3", cat: 6, sub: "Stratégie & Opportunités IA", name: "Pilotage de la valeur & KPIs IA", values: [3.0, 3.5, 3.5] },
  { id: "7.3.1", cat: 6, sub: "Cycle de vie du modèle", name: "Annotation & Préparation des Données", values: [3.0, 3.0, 2.0] },
  { id: "7.3.2", cat: 6, sub: "Cycle de vie du modèle", name: "Évaluation du modèle, Monitoring & red-teaming", values: [3.0, 3.0, 2.0] },
  { id: "7.4.1", cat: 6, sub: "UX & IA responsable", name: "Design d'Interaction pour l'IA", values: [3.0, 3.0, 2.0] },
  { id: "7.4.2", cat: 6, sub: "UX & IA responsable", name: "Design conversationnel", values: [3.0, 3.0, 2.0] },
  { id: "7.4.3", cat: 6, sub: "UX & IA responsable", name: "Éthique, Conformité & IA Responsable", values: [3.0, 3.0, 3.0] },
  { id: "7.5.1", cat: 6, sub: "Adoption & Diffusion de l'IA", name: "Conduite du changement & Adoption IA", values: [2.0, 3.0, 4.0] },
  { id: "7.5.2", cat: 6, sub: "Adoption & Diffusion de l'IA", name: "Évangélisation, Storytelling & Animation de communauté IA", values: [2.0, 3.0, 4.0] },
  // Cat 7: AI building
  { id: "8.1.1", cat: 7, sub: "Building & AI Agentic", name: "Prototypage low-code & no-code", values: [3.0, 3.5, 2.0] },
  { id: "8.1.2", cat: 7, sub: "Building & AI Agentic", name: "Architecture agentique & RAG", values: [2.0, 3.5, 2.0] },
  { id: "8.2.1", cat: 7, sub: "Orchestration & Intégration", name: "Orchestration de workflows & Intégration via APIs", values: [2.0, 3.5, 1.0] },
  { id: "8.3.1", cat: 7, sub: "Déploiement & Industrialisation", name: "Déploiement léger d'un prototype", values: [2.5, 3.5, 1.0] },
  { id: "8.3.2", cat: 7, sub: "Déploiement & Industrialisation", name: "Évaluation & Monitoring du prototype IA", values: [2.0, 3.5, 1.0] },
  { id: "8.3.3", cat: 7, sub: "Déploiement & Industrialisation", name: "Documentation & Handover vers l'industrialisation", values: [2.5, 4.0, 2.5] },
];

// Profile index in PROFILE_SKILLS.values: 0=PM, 1=Builder, 2=Ops
const PROFILE_IDX = { pm: 0, builder: 1, ops: 2 };

const SCORE_LABELS = ["Débutant", "Intermédiaire", "Avancé", "Expert"];
function scoreLabel(v) {
  if (v <= 1.5) return SCORE_LABELS[0];
  if (v <= 2.5) return SCORE_LABELS[1];
  if (v <= 3.4) return SCORE_LABELS[2];
  return SCORE_LABELS[3];
}

const PROFILE_FICHES = {
  pm: {
    majors: [
      { name: "Discovery & Validation d'opportunités", desc: "Recherche utilisateur, cadrage du problème, expérimentation et validation de la valeur." },
      { name: "Conception & Livraison (Delivery)", desc: "Backlog, spécifications, priorisation, rituels agiles et stratégie de lancement." }
    ],
    minor: { name: "Culture & Maîtrise de la Donnée", desc: "Plan de tracking, qualité de la donnée, analyse et mesure de l'impact — la colonne vertébrale du produit." },
    missions: [
      {
        t: "Cadrer et lancer un nouveau produit data/IA",
        ctx: "Une entreprise veut lancer un produit data/IA (feature de scoring, reco, ou produit analytique interne) et cherche un owner unique capable de tenir tout le cycle, du problème au go-to-market.",
        liv: ["Cartographie d'opportunités + discovery (entretiens, opportunity tree)", "Business case et roadmap outcome-driven", "Backlog priorisé et spécifications", "Plan de tracking + stratégie de lancement (GTM)"]
      },
      {
        t: "Redresser un produit data en difficulté",
        ctx: "Un produit data en production souffre d'une valeur floue, d'un backlog confus et d'une mesure défaillante. Le PM ré-arrime le produit à sa valeur et remet le delivery d'aplomb.",
        liv: ["Reformulation de la valeur (outcomes & KPIs)", "Backlog restructuré et reprioritisé", "Plan de tracking + dashboard de pilotage de la valeur", "Rituels de delivery remis en place"]
      }
    ],
    prog: { ico: "Build + leadership", txt: "Un <b>build sprint en binôme avec un Agentic Product Builder</b> pour construire lui-même un POC de bout en bout, couplé à une <b>mission de pilotage transverse</b> où il anime une équipe pluridisciplinaire et conduit l'adoption d'une initiative — pour ancrer à la fois la pratique technique et la posture de leader." }
  },
  builder: {
    majors: [
      { name: "AI Building", desc: "Prototypage low/no-code, architecture agentique & RAG, orchestration, déploiement léger." },
      { name: "Fondamentaux & maîtrise technique IA", desc: "Prompt engineering avancé, FinOps, choix et arbitrage de modèles." }
    ],
    minor: { name: "Discovery & Expérimentation rapide", desc: "Conception/exploration et validation par MVP avant d'embarquer la tech." },
    missions: [
      {
        t: "Valider un agent IA avant d'engager la tech",
        ctx: "Un client veut savoir en deux semaines si un agent IA (FAQ RH, assistant commercial) mérite un vrai projet, sans ressource dev disponible. Le builder produit un prototype testable.",
        liv: ["Agent fonctionnel (RAG sur doc interne)", "Déploiement léger sécurisé (URL, secrets, test/prod)", "Plan d'éval léger", "Dossier de handover"]
      },
      {
        t: "Automatiser un workflow métier de bout en bout",
        ctx: "Une équipe croule sous le traitement manuel de demandes entrantes. Le builder câble l'orchestration : e-mail → extraction → modèle → écriture CRM → notification Slack.",
        liv: ["Orchestration robuste (branches, retries, idempotence)", "Gestion des cas d'échec", "Documentation de la logique métier", "Monitoring coût/qualité"]
      }
    ],
    prog: { ico: "Porteur produit", txt: "Lui confier le rôle de <b>porteur produit d'un de ses propres prototypes</b> jusqu'à la décision d'industrialisation : mini business case, défense de la priorisation devant un sponsor, présentation en demo day — encadré par un Data & AI PM, complété d'un module storytelling de démo." }
  },
  ops: {
    majors: [
      { name: "Product Ops", desc: "Standardisation des process, organisation des équipes, gouvernance, facilitation, coaching." },
      { name: "Adoption & Diffusion de l'IA", desc: "Conduite du changement, évangélisation, animation de communauté IA." }
    ],
    minor: { name: "Communication stratégique & Storytelling", desc: "Influence, négociation et storytelling pour aligner sans autorité." },
    missions: [
      {
        t: "Structurer une practice produit qui grandit",
        ctx: "Une scale-up passe de 6 à 10 PMs travaillant chacun à leur façon, avec un onboarding de deux mois et aucun standard partagé. L'Ops met de l'ordre sans tuer l'autonomie.",
        liv: ["Playbooks et templates (specs, discovery, priorisation)", "Définition des rôles (RACI / Team Topologies)", "Instances de gouvernance + dashboard de pilotage", "Parcours d'onboarding PM"]
      },
      {
        t: "Relancer l'adoption d'un outil IA interne",
        ctx: "Un copilote IA déployé auprès de 40+ personnes voit son usage s'effondrer (peurs, résistances, contournements) et la direction s'impatiente. L'Ops réinstalle une dynamique durable.",
        liv: ["Plan de conduite du changement (ADKAR)", "Segmentation des publics + réseau de champions", "Programme d'animation (demo days, communauté, contenus)", "Dispositif de mesure de l'adoption"]
      }
    ],
    prog: { ico: "Trio de build", txt: "Le faire contribuer à un <b>vrai projet de build IA en trio avec un Builder et un Data & AI PM</b>, en charge du cadrage éval et valeur — pour acquérir la fluency technique par le faire — complété d'un module mesure de la valeur et FinOps IA." }
  }
};

const ProfilesUI = {
  _activeKey: null,
  _solo: null,
  _visibleKeys: new Set(["pm", "builder", "ops"]),

  buildRadar() {
    const svg = document.getElementById("profiles-radar");
    if (!svg) return;
    const cx = 240, cy = 200, max = 150, levels = 4;
    const cats = PROFILE_DATA.catLabels;
    const N = cats.length;

    function pt(i, val) {
      const ang = (Math.PI * 2 * i / N) - Math.PI / 2;
      const r = (val / levels) * max;
      return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
    }

    let g = "";

    // rings
    for (let l = 1; l <= levels; l++) {
      let pts = "";
      for (let i = 0; i < N; i++) {
        const [x, y] = pt(i, l);
        pts += `${x.toFixed(1)},${y.toFixed(1)} `;
      }
      g += `<polygon points="${pts}" fill="none" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>`;
      const [, ly] = pt(0, l);
      g += `<text x="${cx + 5}" y="${ly + 3}" font-family="'Space Grotesk',sans-serif" font-size="9.5" fill="#a1a1aa">${l}</text>`;
    }

    // spokes + labels
    for (let i = 0; i < N; i++) {
      const [x, y] = pt(i, levels);
      g += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>`;
      const [lx, ly] = pt(i, levels + 0.46);
      const anchor = Math.abs(lx - cx) < 10 ? "middle" : (lx < cx ? "end" : "start");
      const lines = cats[i];
      const tspans = lines.length === 1
        ? `<tspan x="${lx.toFixed(1)}">${lines[0]}</tspan>`
        : `<tspan x="${lx.toFixed(1)}" dy="0">${lines[0]}</tspan><tspan x="${lx.toFixed(1)}" dy="12">${lines[1]}</tspan>`;
      g += `<text x="${lx.toFixed(1)}" y="${(ly - (lines.length > 1 ? 5 : 0)).toFixed(1)}" text-anchor="${anchor}" font-family="'Space Grotesk',sans-serif" font-size="10.5" fill="#52525b">${tspans}</text>`;
    }

    // polygons per profile
    PROFILE_DATA.profiles.forEach(profile => {
      let pts = "";
      profile.values.forEach((v, i) => {
        const [x, y] = pt(i, v);
        pts += `${x.toFixed(1)},${y.toFixed(1)} `;
      });
      g += `<polygon class="pf-poly pf-poly-${profile.key}" points="${pts}" fill="${profile.hex}" fill-opacity="0.12" stroke="${profile.hex}" stroke-width="2" stroke-linejoin="round"/>`;
      profile.values.forEach((v, i) => {
        const [x, y] = pt(i, v);
        g += `<circle class="pf-poly pf-poly-${profile.key}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="${profile.hex}"/>`;
      });
    });

    svg.innerHTML = g;
    this._updateRadar();
  },

  _updateRadar() {
    const solo = this._solo;
    PROFILE_DATA.profiles.forEach(profile => {
      const visible = this._visibleKeys.has(profile.key);
      const dimmed = solo && solo !== profile.key;
      document.querySelectorAll(`.pf-poly-${profile.key}`).forEach(el => {
        el.style.display = visible ? "" : "none";
        el.style.opacity = dimmed ? "0.12" : "1";
        if (el.tagName === "polygon") {
          el.setAttribute("fill-opacity", solo === profile.key ? "0.22" : "0.12");
        }
      });
    });
  },

  buildLegend() {
    const container = document.getElementById("profiles-legend");
    if (!container) return;
    container.innerHTML = PROFILE_DATA.profiles.map(p => `
      <div class="pf-leg-item" data-key="${p.key}">
        <span class="pf-leg-dot" style="background:${p.hex}"></span>
        <span>${p.name}</span>
      </div>`).join("");

    container.querySelectorAll(".pf-leg-item").forEach(el => {
      el.addEventListener("click", () => {
        const k = el.dataset.key;
        if (this._visibleKeys.has(k)) {
          this._visibleKeys.delete(k);
          el.classList.add("pf-leg-off");
        } else {
          this._visibleKeys.add(k);
          el.classList.remove("pf-leg-off");
        }
        this._updateRadar();
      });
    });
  },

  buildCards() {
    const grid = document.getElementById("profiles-arch-grid");
    if (!grid) return;
    grid.innerHTML = PROFILE_DATA.profiles.map(p => `
      <article class="pf-card" data-key="${p.key}" style="--pf-color:${p.hex}">
        <div class="pf-card-accent"></div>
        <div class="pf-card-code">${p.role}</div>
        <h3 class="pf-card-name">${p.name}</h3>
        <p class="pf-card-tag">${p.tag}</p>
        <div class="pf-card-stats">
          <div>
            <span class="pf-stat-v">${p.total}</span>
            <span class="pf-stat-k">Score total</span>
          </div>
          <div>
            <span class="pf-stat-v">${p.mean.toFixed(2)}</span>
            <span class="pf-stat-k">Moyenne</span>
          </div>
        </div>
        <div class="pf-card-more">
          <span class="pf-card-chevron">›</span> Déplier la signature
        </div>
      </article>`).join("");

    grid.querySelectorAll(".pf-card").forEach(el => {
      el.addEventListener("mouseenter", () => {
        this._solo = el.dataset.key;
        this._updateRadar();
      });
      el.addEventListener("mouseleave", () => {
        if (!el.classList.contains("pf-active")) {
          this._solo = this._activeKey;
          this._updateRadar();
        }
      });
      el.addEventListener("click", () => this._toggleDetail(el.dataset.key, el));
    });
  },

  openProfile(key) {
    const el = document.querySelector(`.pf-card[data-key="${key}"]`);
    if (el) this._toggleDetail(key, el);
  },

  _toggleDetail(key, el) {
    const detail = document.getElementById("profiles-arch-detail");
    const cards = document.querySelectorAll(".pf-card");

    if (this._activeKey === key) {
      detail.classList.remove("pf-detail-open");
      this._activeKey = null;
      this._solo = null;
      cards.forEach(c => c.classList.remove("pf-active"));
      detail.addEventListener("transitionend", () => {
        if (!detail.classList.contains("pf-detail-open")) detail.innerHTML = "";
      }, { once: true });
      this._updateRadar();
      return;
    }

    this._activeKey = key;
    this._solo = key;
    cards.forEach(c => c.classList.toggle("pf-active", c.dataset.key === key));

    const p = PROFILE_DATA.profiles.find(x => x.key === key);
    const pIdx = PROFILE_IDX[key];
    const f = PROFILE_FICHES[key];

    // Category tiers
    const catTiers = [
      { label: "Expertise prioritaire", filter: v => v >= 3,            opacity: 1 },
      { label: "Socle solide",          filter: v => v >= 2.5 && v < 3, opacity: 0.65 },
      { label: "Non prioritaire",       filter: v => v < 2.5,           opacity: 0.35 }
    ];
    const tiersHtml = catTiers.map(tier => {
      const rows = p.values
        .map((v, i) => [i, v])
        .filter(([, v]) => tier.filter(v))
        .sort(([, a], [, b]) => b - a)
        .map(([catIdx, v]) => {
          const label = PROFILE_DATA.catLabels[catIdx].join(" ");
          return `<div class="pf-peak-row">
            <span class="pf-peak-name">${label}</span>
            <div class="pf-peak-bar-wrap"><div class="pf-peak-bar" style="width:${(v / 4 * 100).toFixed(1)}%;background:${p.hex};opacity:${tier.opacity}"></div></div>
            <span class="pf-peak-score">${v.toFixed(2)}</span>
          </div>`;
        }).join("");
      return rows ? `<div class="pf-peaks-head">${tier.label}</div>${rows}` : '';
    }).join("");

    // Missions
    const missionsHtml = f.missions.map(m => `
      <div class="pf-miss">
        <div class="pf-miss-title">${m.t}</div>
        <p class="pf-miss-ctx">${m.ctx}</p>
        <div class="pf-miss-delivs-label">Livrables attendus</div>
        <ul class="pf-miss-list">${m.liv.map(l => `<li>${l}</li>`).join("")}</ul>
      </div>`).join("");

    // Focus areas (majors/minor)
    const focusHtml = [
      ...f.majors.map(m => `<div class="pf-focus pf-focus-maj"><span class="pf-focus-lvl">Majeur</span><div class="pf-focus-txt"><b>${m.name}</b><span>${m.desc}</span></div></div>`),
      `<div class="pf-focus pf-focus-min"><span class="pf-focus-lvl">Mineur</span><div class="pf-focus-txt"><b>${f.minor.name}</b><span>${f.minor.desc}</span></div></div>`
    ].join("");

    // Skill breakdown (for collapsible section)
    const skillsByCat = Array.from({ length: 8 }, (_, i) =>
      PROFILE_SKILLS.filter(s => s.cat === i)
    );
    const skillGrid = skillsByCat.map((skills, catIdx) => {
      const catAvg = p.values[catIdx];
      const catLabel = PROFILE_DATA.categories[catIdx].replace(/^\d+\.\s*/, "");
      const bySubMap = {};
      skills.forEach(s => {
        if (!bySubMap[s.sub]) bySubMap[s.sub] = [];
        bySubMap[s.sub].push(s);
      });
      const subHtml = Object.entries(bySubMap).map(([sub, subs]) => {
        const rows = subs.map(s => {
          const v = s.values[pIdx];
          const pct = (v / 4 * 100).toFixed(0);
          return `<div class="pf-skill-row">
            <span class="pf-skill-id">${s.id}</span>
            <span class="pf-skill-name">${s.name}</span>
            <div class="pf-skill-bar-wrap"><div class="pf-skill-bar" style="width:${pct}%;background:${p.hex}"></div></div>
            <span class="pf-skill-score">${v % 1 === 0 ? v.toFixed(0) : v}</span>
            <span class="pf-skill-label">${scoreLabel(v)}</span>
          </div>`;
        }).join("");
        return `<div class="pf-sub-block"><div class="pf-sub-name">${sub}</div>${rows}</div>`;
      }).join("");
      return `<div class="pf-cat-block">
        <div class="pf-cat-head">
          <span class="pf-cat-label">${catLabel}</span>
          <div class="pf-cat-bar-wrap"><div class="pf-cat-bar" style="width:${(catAvg / 4 * 100).toFixed(1)}%;background:${p.hex}"></div></div>
          <span class="pf-cat-score" style="color:${p.hex}">${catAvg.toFixed(2)}</span>
        </div>
        ${subHtml}
      </div>`;
    }).join("");

    detail.style.setProperty("--pf-color", p.hex);
    detail.innerHTML = `
      <div class="pf-detail-inner">
        <div class="pf-detail-top">
          <div class="pf-detail-meta">
            <h4 class="pf-detail-name" style="color:${p.hex}">${p.name}</h4>
            <div class="pf-detail-role">${p.role}</div>
            <p class="pf-detail-desc">${p.desc}</p>
          </div>
          <div class="pf-detail-peaks">
            ${tiersHtml}
          </div>
        </div>
        <div class="pf-fiche-block">
          <div class="pf-fiche-label">Compétences majeures et mineures</div>
          <div class="pf-focus-list">${focusHtml}</div>
        </div>
        <div class="pf-fiche-block">
          <div class="pf-fiche-label">Missions types au succès garanti</div>
          <div class="pf-miss-grid">${missionsHtml}</div>
        </div>
        <div class="pf-fiche-block">
          <div class="pf-fiche-label">Pour progresser</div>
          <div class="pf-prog">
            <span class="pf-prog-ico">${f.prog.ico}</span>
            <p class="pf-prog-txt">${f.prog.txt}</p>
          </div>
        </div>
        <div class="pf-skills-section">
          <button class="pf-skills-toggle-btn">
            <span class="pf-stg-chev">›</span>
            <span class="pf-stg-txt">Voir les 56 compétences détaillées</span>
          </button>
          <div class="pf-skills-content">
            <div class="pf-skills-title">
              <span>Répartition des 56 compétences</span>
              <span class="pf-skills-subtitle">Score sur 4 · ${SCORE_LABELS.join(" · ")}</span>
            </div>
            <div class="pf-skills-grid">${skillGrid}</div>
          </div>
        </div>
      </div>`;

    detail.querySelector(".pf-skills-toggle-btn")?.addEventListener("click", function () {
      const section = this.closest(".pf-skills-section");
      section.classList.toggle("pf-skills-open");
      const isOpen = section.classList.contains("pf-skills-open");
      this.querySelector(".pf-stg-txt").textContent = isOpen
        ? "Masquer les compétences"
        : "Voir les 56 compétences détaillées";
    });

    if (!detail.classList.contains("pf-detail-open")) {
      detail.classList.add("pf-detail-open");
    }

    this._updateRadar();
    detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
  },

  init() {
    if (this._initialized || !document.getElementById("profiles-radar")) return;
    this._initialized = true;
    this.buildRadar();
    this.buildLegend();
    this.buildCards();
  }
};
