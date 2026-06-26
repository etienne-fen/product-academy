// data.js

// ===== SKILL EXPLORER DATA =====
// All available skills for the explorer view
const explorerData = [
    {
        "id": "1.1.1",
        "cat": "1. Strat\u00e9gie & Vision Produit",
        "sub": "1.1 \u00c9laboration de la Strat\u00e9gie",
        "skill": "1.1.1 Analyse du March\u00e9 & Concurrence",
        "description": "Veille active et analyse critique des tendances sectorielles et des mouvements des concurrents pour identifier des opportunit\u00e9s de diff\u00e9renciation.",
        "junior": "Effectue une veille sur des concurrents directs et des fonctionnalit\u00e9s sp\u00e9cifiques \u00e0 la demande de son manager.",
        "senior": "M\u00e8ne une analyse continue et pro-active du march\u00e9 (tendances macro, technologies \u00e9mergentes, mouvements concurrentiels) pour identifier des opportunit\u00e9s de rupture et des menaces strat\u00e9giques.",
        "situation": "Tu es PM sur un produit d'analytics BtoB. Un concurrent annonce une feature d'IA g\u00e9n\u00e9rative qui empi\u00e8te sur ta proposition de valeur, et trois clients cl\u00e9s t'en parlent en moins d'une semaine. Le CPO te demande sous 10 jours une lecture du march\u00e9 et une recommandation : r\u00e9agir, ignorer ou pivoter ?",
        "tools": "SimilarWeb, Perplexity, SEMrush"
    },
    {
        "id": "1.1.2",
        "cat": "1. Strat\u00e9gie & Vision Produit",
        "sub": "1.1 \u00c9laboration de la Strat\u00e9gie",
        "skill": "1.1.2 Vision Produit",
        "description": "D\u00e9finition d'un \u00e9tat futur ambitieux et inspirant pour le produit, servant de boussole \u00e0 long terme pour toutes les d\u00e9cisions tactiques.",
        "junior": "Comprend, articule et peut expliquer la vision du produit \u00e0 son \u00e9quipe. S'assure que son backlog est align\u00e9 avec la vision",
        "senior": "D\u00e9finit, poss\u00e8de et \u00e9vang\u00e9lise une vision produit inspirante sur 3-5 ans. Il s'assure qu'elle est comprise, partag\u00e9e et qu'elle guide les d\u00e9cisions \u00e0 tous les niveaux de l'entreprise.",
        "situation": "Tu es PM lead sur un produit qui grandit vite mais sans cap clair, et chaque \u00e9quipe construit dans sa direction. Le CEO te demande de formaliser une vision produit \u00e0 3 ans qui inspire les \u00e9quipes, oriente les arbitrages, et tienne la route face au comit\u00e9 de direction.",
        "tools": "Notion, Miro, FigJam"
    },
    {
        "id": "1.1.3",
        "cat": "1. Strat\u00e9gie & Vision Produit",
        "sub": "1.1 \u00c9laboration de la Strat\u00e9gie",
        "skill": "1.1.3 Business & Mod\u00e8le \u00c9co.",
        "description": "Compr\u00e9hension des m\u00e9canismes de cr\u00e9ation de valeur financi\u00e8re et de rentabilit\u00e9 du produit au sein de l'entreprise.",
        "junior": "Comprend le mod\u00e8le \u00e9conomique du produit et l'impact de son p\u00e9rim\u00e8tre sur les KPIs principaux (ex: revenus, acquisition). Calcule le ROI de ses fonctionnalit\u00e9s",
        "senior": "Construit, mod\u00e9lise et optimise le mod\u00e8le \u00e9conomique. Prend des d\u00e9cisions strat\u00e9giques (pricing, nouveaux march\u00e9s) en se basant sur une analyse financi\u00e8re approfondie (P&L, CAC, LTV).",
        "situation": "Tu es PM sur un module SaaS factur\u00e9 \u00e0 la licence perp\u00e9tuelle. La croissance des nouveaux contrats stagne mais la base install\u00e9e est solide. La direction te demande de proposer un mod\u00e8le \u00e9conomique alternatif (abonnement, usage, freemium) en chiffrant l'impact sur le revenu et la valorisation.",
        "tools": "Google Sheets, Anaplan"
    },
    {
        "id": "1.2.1",
        "cat": "1. Strat\u00e9gie & Vision Produit",
        "sub": "1.2 Communication & Alignement de la Strat\u00e9gie",
        "skill": "1.2.1 Construction & Gestion de Roadmap",
        "description": "Planification strat\u00e9gique des \u00e9tapes de d\u00e9veloppement du produit visant \u00e0 maximiser l'impact business et la valeur utilisateur dans le temps.",
        "junior": "Contribue \u00e0 la roadmap de son \u00e9quipe en fournissant des estimations pour son p\u00e9rim\u00e8tre.",
        "senior": "Construit et maintient une roadmap strat\u00e9gique bas\u00e9e sur les \"outcomes\" (r\u00e9sultats) et non les \"outputs\" (fonctionnalit\u00e9s). La pr\u00e9sente et la d\u00e9fend au niveau ex\u00e9cutif.",
        "situation": "Tu es PM sur une marketplace. \u00c0 l'approche du planning annuel, tu re\u00e7ois 40 demandes de features venant des ventes, du support et de la direction, toutes \"prioritaires\". Tu dois construire et pr\u00e9senter au CODIR une roadmap sur 12 mois qui tienne face aux arbitrages.",
        "tools": "Roadmunk, Jira Product Discovery, Productboard"
    },
    {
        "id": "1.2.2",
        "cat": "1. Strat\u00e9gie & Vision Produit",
        "sub": "1.2 Communication & Alignement de la Strat\u00e9gie",
        "skill": "1.2.2 Influence & N\u00e9gociation",
        "description": "Aptitude \u00e0 convaincre et \u00e0 obtenir un consensus sans lien hi\u00e9rarchique, tout en g\u00e9rant les conflits d'int\u00e9r\u00eats entre les diff\u00e9rentes parties prenantes.",
        "junior": "Sait argumenter pour d\u00e9fendre une priorit\u00e9 au sein de son \u00e9quipe ou obtenir de l'aide d'une \u00e9quipe adjacente.",
        "senior": "Cartographie l'ensemble des parties prenantes, n\u00e9gocie et obtient leur adh\u00e9sion, m\u00eame sans autorit\u00e9 hi\u00e9rarchique. Sait dire \"non\" de mani\u00e8re constructive en expliquant les arbitrages et en pr\u00e9servant la relation.",
        "situation": "Tu es PM sur un logiciel BtoB. Le directeur commercial d\u00e9barque en demandant une feature sur-mesure pour un client \u00e0 500k\u20ac ARR, hors roadmap. Tech et design s'y opposent car cela retarde un chantier strat\u00e9gique. Tu dois trancher et d\u00e9fendre ta d\u00e9cision sans casser la relation.",
        "tools": "Miro, Notion"
    },
    {
        "id": "1.2.3",
        "cat": "1. Strat\u00e9gie & Vision Produit",
        "sub": "1.2 Communication & Alignement de la Strat\u00e9gie",
        "skill": "1.2.3 Communication Strat\u00e9gique & Storytelling",
        "description": "Capacit\u00e9 \u00e0 structurer et transmettre des messages complexes de mani\u00e8re persuasive et m\u00e9morable pour aligner les parties prenantes sur une vision commune.",
        "junior": "Pr\u00e9sente les features et l\u2019avancement de son p\u00e9rim\u00e8tre. Communique de mani\u00e8re claire et concise au sein de son \u00e9quipe et avec ses interlocuteurs directs.",
        "senior": "Ma\u00eetrise l'art du storytelling pour cr\u00e9er cr\u00e9ant une adh\u00e9sion \u00e9motionnelle et rationnelle. Adapte son discours \u00e0 son audience pour inspirer, persuader et cr\u00e9er un alignement autour de la vision et de la strat\u00e9gie.",
        "situation": "Tu es PM et tu dois pr\u00e9senter ta roadmap trimestrielle au CODIR compos\u00e9 de profils non-produit (Finance, Sales, Ops). Tu sais qu'une liste de features va les perdre et qu'ils sortiront sans avoir compris pourquoi tu fais ces choix. Tu pr\u00e9pares ton intervention de 20 minutes.",
        "tools": "Google Slides, Loom"
    },
    {
        "id": "1.3.1",
        "cat": "1. Strat\u00e9gie & Vision Produit",
        "sub": "1.3 Viabilit\u00e9 & Conformit\u00e9 r\u00e9glementaire",
        "skill": "1.3.1 Culture l\u00e9gale & Conformit\u00e9",
        "description": "Int\u00e9gration syst\u00e9matique des contraintes juridiques et r\u00e9glementaires (RGPD, accessibilit\u00e9) comme levier de confiance et d'\u00e9thique produit.",
        "junior": "Conna\u00eet les principes de base du RGPD et autres r\u00e9gulations cl\u00e9s. Collabore avec le DPO/Juriste pour assurer la conformit\u00e9 de ses features.",
        "senior": "Anticipe l'impact des futures r\u00e9gulations sur la roadmap.Transforme la conformit\u00e9 (ex: la confidentialit\u00e9) en un avantage concurrentiel et un argument produit (\"Privacy by Design\")",
        "situation": "Tu es PM sur une feature d'analytics qui n\u00e9cessite de tracker finement le comportement des utilisateurs. Le DPO te signale un risque RGPD majeur deux semaines avant la livraison. Tu dois arbitrer entre respect du planning, conformit\u00e9 l\u00e9gale, et qualit\u00e9 de l'exp\u00e9rience utilisateur.",
        "tools": "OneTrust, Didomi"
    },
    {
        "id": "2.1.1",
        "cat": "2. D\u00e9couverte & Validation d'Opportunit\u00e9s (Discovery)",
        "sub": "2.1 Recherche & G\u00e9n\u00e9ration d'Insights",
        "skill": "2.1.1 Recherche Utilisateur Qualitative",
        "description": "Utilisation de m\u00e9thodes d'observation et d'interaction directe pour comprendre en profondeur les motivations, les besoins et les frustrations des utilisateurs.",
        "junior": "M\u00e8ne des entretiens utilisateurs et des tests d'utilisabilit\u00e9 en utilisant des scripts pr\u00e9par\u00e9s. Sait synth\u00e9tiser les retours bruts.",
        "senior": "D\u00e9finit la strat\u00e9gie de recherche (quelles m\u00e9thodes, quels segments). M\u00e8ne des entretiens complexes (ex: ethnographiques) pour d\u00e9couvrir des besoins latents et non exprim\u00e9s.",
        "situation": "Tu es PM sur un outil SaaS utilis\u00e9 quotidiennement par des op\u00e9rationnels en entrep\u00f4t. Les retours quantitatifs sont bons mais l'adoption plafonne sur certains segments. Tu disposes de deux semaines et d'un budget research limit\u00e9 pour comprendre ce qui se joue vraiment c\u00f4t\u00e9 utilisateur.",
        "tools": "Screeb, Dovetail, Figma"
    },
    {
        "id": "2.1.2",
        "cat": "2. D\u00e9couverte & Validation d'Opportunit\u00e9s (Discovery)",
        "sub": "2.1 Recherche & G\u00e9n\u00e9ration d'Insights",
        "skill": "2.1.2 Analyse de Donn\u00e9es Quantitatives",
        "description": "Exploitation statistique des donn\u00e9es d'usage pour identifier des tendances de comportement \u00e0 grande \u00e9chelle et valider des hypoth\u00e8ses.",
        "junior": "Sait utiliser les outils d'analyse pour cr\u00e9er des dashboards et suivre l'adoption de ses fonctionnalit\u00e9s.",
        "senior": "D\u00e9finit le plan de tracking du produit. Ma\u00eetrise l'analyse de cohortes, les funnels de conversion et sait croiser donn\u00e9es quanti/quali pour formuler des hypoth\u00e8ses strat\u00e9giques.",
        "situation": "Tu es PM sur un site e-commerce. Le funnel d'activation montre une chute de 30% \u00e0 une \u00e9tape pr\u00e9cise depuis 6 semaines. Personne ne sait pourquoi, et les hypoth\u00e8ses fusent en r\u00e9union. Tu dois structurer une analyse pour identifier la cause racine avant le prochain comit\u00e9 produit.",
        "tools": "Amplitude, GA4, ContentSquare"
    },
    {
        "id": "2.2.1",
        "cat": "2. D\u00e9couverte & Validation d'Opportunit\u00e9s (Discovery)",
        "sub": "2.2 Synth\u00e8se & Exp\u00e9rimentation",
        "skill": "2.2.1 D\u00e9finition du Probl\u00e8me & Id\u00e9ation",
        "description": "Capacit\u00e9 \u00e0 isoler la cause racine d'un probl\u00e8me utilisateur et \u00e0 g\u00e9n\u00e9rer un large \u00e9ventail de solutions potentielles avant de converger.",
        "junior": "Participe \u00e0 des ateliers de brainstorming. Sait formuler un probl\u00e8me utilisateur clairement \u00e0 partir de retours directs.",
        "senior": "Facilite des ateliers de cr\u00e9ativit\u00e9. Ma\u00eetrise l'art de reformuler un probl\u00e8me pour ouvrir le champ des possibles et agr\u00e8ge des insights de sources multiples pour d\u00e9finir le \"vrai\" probl\u00e8me \u00e0 r\u00e9soudre.",
        "situation": "Tu es PM sur un outil de reporting. Le directeur commercial relaie une demande insistante de trois gros comptes : \"il nous faut un bouton d'export Excel\". Avant d'embarquer la tech, tu dois d\u00e9cider quoi creuser et comment qualifier le vrai besoin sous-jacent.",
        "tools": "Miro, FigJam, Productboard"
    },
    {
        "id": "2.2.2",
        "cat": "2. D\u00e9couverte & Validation d'Opportunit\u00e9s (Discovery)",
        "sub": "2.2 Synth\u00e8se & Exp\u00e9rimentation",
        "skill": "2.2.2 Conception & Exploration",
        "description": "Traduction des id\u00e9es en concepts tangibles (parcours, wireframes) pour explorer visuellement la solution et pr\u00e9parer les tests.",
        "junior": "Con\u00e7oit les supports de test sur la base d'un brief fourni \u00e0 partir de wireframes simples et de sc\u00e9narios pr\u00e9d\u00e9finis.",
        "senior": "D\u00e9finit la strat\u00e9gie d'exploration en travaillant sur la conception de supports interactifs permettant une simulation haute fid\u00e9lit\u00e9 des parcours.",
        "situation": "Tu es PM et tu pars explorer une opportunit\u00e9 ambitieuse mais floue : repenser l'onboarding pour les \u00e9quipes de plus de 50 utilisateurs. Tu as acc\u00e8s \u00e0 un designer 2 jours par semaine et 3 semaines avant la prochaine \u00e9tape. Tu dois choisir le bon niveau d'exploration et de prototypage.",
        "tools": "Figma, Balsamiq"
    },
    {
        "id": "2.2.3",
        "cat": "2. D\u00e9couverte & Validation d'Opportunit\u00e9s (Discovery)",
        "sub": "2.2 Synth\u00e8se & Exp\u00e9rimentation",
        "skill": "2.2.3 Exp\u00e9rimentation & Validation",
        "description": "Mise en \u0153uvre de tests rapides et peu co\u00fbteux (MVP, tests A/B) pour valider la valeur et la d\u00e9sirabilit\u00e9 avant le d\u00e9veloppement complet.",
        "junior": "Met en place et mesure des A/B tests simples pour optimiser un \u00e9l\u00e9ment (ex: un bouton, un titre).",
        "senior": "Con\u00e7oit une strat\u00e9gie d'exp\u00e9rimentation pour d\u00e9-risquer les 4 grands risques (valeur, utilisabilit\u00e9, faisabilit\u00e9, viabilit\u00e9). Sait quand utiliser un prototype, un MVP \"Concierge\" ou un test de \"fausse porte\".",
        "situation": "Tu es PM sur un produit et tu h\u00e9sites \u00e0 investir 4 mois de dev sur une feature d'IA g\u00e9n\u00e9rative co\u00fbteuse, sans certitude sur la demande r\u00e9elle. Le CTO veut une validation avant d'engager l'\u00e9quipe. Tu disposes d'un mois pour produire un signal exploitable.",
        "tools": "Optimizely, Kameleoon, Maze"
    },
    {
        "id": "3.1.1",
        "cat": "3. Conception & Livraison (Delivery)",
        "sub": "3.1 Planification & Priorisation",
        "skill": "3.1.1 Gestion de Backlog & Sp\u00e9cifications",
        "description": "Organisation et documentation d\u00e9taill\u00e9e des besoins (User Stories) pour assurer une compr\u00e9hension parfaite par l'\u00e9quipe (dev + design).",
        "junior": "R\u00e9dige des User Stories claires, concises et avec des crit\u00e8res d'acceptation pr\u00e9cis. Maintient le backlog de son \u00e9quipe propre et ordonn\u00e9.",
        "senior": "G\u00e8re un backlog comme un outil de communication strat\u00e9gique. Excelle dans l'art de d\u00e9couper des \u00e9pop\u00e9es complexes en tranches de valeur livrables et ind\u00e9pendantes.",
        "situation": "Tu es PM et tu d\u00e9marres avec une \u00e9quipe tech qui se plaint de tickets flous, mal cadr\u00e9s, qui g\u00e9n\u00e8rent des allers-retours en cours de sprint. Le lead dev t'interpelle ouvertement en r\u00e9tro. Tu dois revoir la fa\u00e7on de sp\u00e9cifier sans pour autant tomber dans le tunnel documentaire.",
        "tools": "Jira, Confluence, Linear"
    },
    {
        "id": "3.1.2",
        "cat": "3. Conception & Livraison (Delivery)",
        "sub": "3.1 Planification & Priorisation",
        "skill": "3.1.2 Priorisation",
        "description": "Arbitrage rationnel entre les diff\u00e9rentes opportunit\u00e9s pour maximiser la valeur d\u00e9livr\u00e9e en tenant compte des contraintes de ressources et de temps.",
        "junior": "Priorise le travail de son \u00e9quipe au niveau du sprint, souvent en collaboration avec un PM plus senior.",
        "senior": "Ma\u00eetrise plusieurs frameworks de priorisation et sait choisir le bon en fonction du contexte (maturit\u00e9 du produit, objectifs business). Communique et d\u00e9fend ses choix de mani\u00e8re transparente et rationnelle. Focus impact et valeur.",
        "situation": "Tu es PM et tu d\u00e9marres le planning du prochain trimestre avec 12 initiatives candidates et la capacit\u00e9 d'en livrer 4. Tech, design, sales et support ont chacun leurs priorit\u00e9s. Tu dois construire une priorisation d\u00e9fendable et obtenir l'alignement avant la fin de la semaine.",
        "tools": "Jira, Productboard"
    },
    {
        "id": "3.2.1",
        "cat": "3. Conception & Livraison (Delivery)",
        "sub": "3.2 Ex\u00e9cution & Lancement",
        "skill": "3.2.1 Animation d'\u00e9quipe & Rituels Agiles",
        "description": "Facilitation de la collaboration quotidienne avec l'\u00e9quipe de d\u00e9veloppement en s'appuyant sur les m\u00e9thodes agiles pour maintenir la v\u00e9locit\u00e9.",
        "junior": "Participe activement et efficacement aux rituels de son \u00e9quipe (daily, planning, retro). Fait le lien quotidien entre les besoins business et l'\u00e9quipe de d\u00e9veloppement.",
        "senior": "Facilite les rituels et les rend plus efficaces. Agit comme un \"bouclier\" pour l'\u00e9quipe en la prot\u00e9geant des interruptions, et comme un \"moteur\" en maintenant la motivation et la concentration sur l'objectif.",
        "situation": "Tu es PM dans une squad de 6 personnes. Les daily s'\u00e9ternisent \u00e0 25 minutes, la r\u00e9tro tourne \u00e0 vide et plusieurs devs se plaignent en off de \"trop de rituels pour rien\". La v\u00e9locit\u00e9 commence \u00e0 baisser. Tu dois reprendre la main sur l'animation sans casser l'autonomie de l'\u00e9quipe.",
        "tools": "Jira, Trello"
    },
    {
        "id": "3.2.2",
        "cat": "3. Conception & Livraison (Delivery)",
        "sub": "3.2 Ex\u00e9cution & Lancement",
        "skill": "3.2.2 Strat\u00e9gie de Qualit\u00e9 & Tests (QA)",
        "description": "Garantie de la fiabilit\u00e9 du produit via des protocoles de tests rigoureux et une d\u00e9finition claire des standards de qualit\u00e9 avant mise en production.",
        "junior": "Participe activement aux phases de test. Effectue les tests d'acceptation utilisateur (UAT) sur ses fonctionnalit\u00e9s. Valide que ce qui a \u00e9t\u00e9 d\u00e9velopp\u00e9 correspond aux crit\u00e8res d'acceptation et signale les bugs de mani\u00e8re claire et reproductible.",
        "senior": "D\u00e9finit la strat\u00e9gie de qualit\u00e9 globale en collaboration avec les \u00e9quipes QA et de d\u00e9veloppement. Va au-del\u00e0 de la simple validation fonctionnelle en se concentrant sur la qualit\u00e9 per\u00e7ue par l'utilisateur (performance, robustesse, coh\u00e9rence). Arbitre sur la criticit\u00e9 des bugs.",
        "situation": "Tu es PM sur une feature majeure dont le lancement est pr\u00e9vu demain matin et d\u00e9j\u00e0 annonc\u00e9 aux clients. La QA remonte un bug fonctionnel ce soir \u00e0 18h, qui touche un cas d'usage minoritaire. Tu dois trancher avec la tech : on lance, on retarde, ou on livre en mode d\u00e9grad\u00e9 ?",
        "tools": "TestRail, Cypress, Postman"
    },
    {
        "id": "3.2.3",
        "cat": "3. Conception & Livraison (Delivery)",
        "sub": "3.2 Ex\u00e9cution & Lancement",
        "skill": "3.2.3 Strat\u00e9gie de Lancement (Go-to-Market)",
        "description": "Orchestration de la mise sur le march\u00e9 d'une fonctionnalit\u00e9 pour assurer une adoption maximale et une communication fluide vers les clients.",
        "junior": "Coordonne les lancements de fonctionnalit\u00e9s avec les \u00e9quipes marketing et support (r\u00e9daction de notes de version, formation du support).",
        "senior": "D\u00e9finit la strat\u00e9gie de lancement compl\u00e8te : segmentation de l'audience, communication, plan de d\u00e9ploiement progressif (feature flagging), d\u00e9finition des m\u00e9triques de succ\u00e8s et mesure de l'impact post-lancement.",
        "situation": "Tu es PM et tu pr\u00e9pares le lancement d'une refonte majeure de l'interface, attendue depuis 18 mois et touchant 100% des utilisateurs. Tu sais que certains clients sensibles peuvent mal le vivre. Tu dois construire un plan de d\u00e9ploiement qui s\u00e9curise l'adoption sans bloquer l'impact.",
        "tools": "LaunchDarkly, Braze"
    },
    {
        "id": "4.1.1",
        "cat": "4. Culture & Ma\u00eetrise de la Donn\u00e9e",
        "sub": "4.1 D\u00e9finition de la Strat\u00e9gie de Mesure",
        "skill": "4.1.1 D\u00e9finition des KPIs & North Star Metric",
        "description": "S\u00e9lection et hi\u00e9rarchisation des indicateurs cl\u00e9s de performance permettant de piloter la sant\u00e9 et la croissance du produit.",
        "junior": "Comprend et suit les KPIs d\u00e9finis pour son produit. Sait expliquer comment ses fonctionnalit\u00e9s impactent ces indicateurs.",
        "senior": "D\u00e9finit la \"North Star Metric\" (NSM) du produit, qui encapsule la valeur apport\u00e9e \u00e0 l'utilisateur. D\u00e9cline cette NSM en un arbre de m\u00e9triques actionnables (inputs) pour guider les efforts des \u00e9quipes.",
        "situation": "Tu es PM sur un produit SaaS ByoB. Le CEO te demande \"des metrics pour suivre la sant\u00e9 du produit\" en vue du board du mois prochain. Tu n'as ni North Star Metric clair, ni dashboard partag\u00e9. Tu dois d\u00e9finir ce qu'on suit, pourquoi, et comment cela connecte au business.",
        "tools": "Google Sheets, Miro"
    },
    {
        "id": "4.1.2",
        "cat": "4. Culture & Ma\u00eetrise de la Donn\u00e9e",
        "sub": "4.1 D\u00e9finition de la Strat\u00e9gie de Mesure",
        "skill": "4.1.2 Conception du Plan de Tracking",
        "description": "D\u00e9finition technique des \u00e9v\u00e9nements et des propri\u00e9t\u00e9s \u00e0 collecter pour assurer une mesure pr\u00e9cise et exploitable des comportements utilisateurs.",
        "junior": "R\u00e9dige des sp\u00e9cifications de tracking pour les nouvelles fonctionnalit\u00e9s en se basant sur les templates et les conventions existantes.",
        "senior": "Con\u00e7oit le plan de tracking complet du produit. D\u00e9finit une taxonomie d'\u00e9v\u00e9nements claire et p\u00e9renne. S'assure que les donn\u00e9es n\u00e9cessaires pour r\u00e9pondre aux futures questions strat\u00e9giques seront bien collect\u00e9es.",
        "situation": "Tu es PM sur une refonte qui va modifier le parcours principal du produit. La livraison est dans 6 semaines et le tracking actuel ne permettra pas de mesurer l'impact r\u00e9el. Tu dois cadrer un plan de tracking avec la data team avant que la tech ne commence \u00e0 coder.",
        "tools": "Segment, Google Tag Manager, Avo"
    },
    {
        "id": "4.2.1",
        "cat": "4. Culture & Ma\u00eetrise de la Donn\u00e9e",
        "sub": "4.2 Analyse & Interpr\u00e9tation",
        "skill": "4.2.1 Ma\u00eetrise des Outils d'Analyse",
        "description": "Utilisation experte des plateformes de data et des langages de requ\u00eate (SQL) pour extraire l'information brute n\u00e9cessaire \u00e0 l'analyse.",
        "junior": "Ma\u00eetrise les outils d'analyse produit (ex: Mixpanel, Amplitude) pour construire des dashboards, cr\u00e9er des funnels de conversion et analyser des cohortes simples.",
        "senior": "Va au-del\u00e0 des outils standards. Sait \u00e9crire des requ\u00eates SQL de base pour explorer la donn\u00e9e brute, et collabore avec les Data Analysts pour mener des analyses statistiques complexes (ex: tests de significativit\u00e9).",
        "situation": "Tu es PM et tu re\u00e7ois une question du CFO : \"pourquoi le revenu par client a baiss\u00e9 sur le segment Mid-Market ce trimestre ?\" Tu as acc\u00e8s \u00e0 l'outil d'analytics et \u00e0 la base SQL, mais la data team est satur\u00e9e. Tu dois sortir une r\u00e9ponse \u00e9tay\u00e9e en 48h.",
        "tools": "Mixpanel, Looker, BigQuery"
    },
    {
        "id": "4.2.2",
        "cat": "4. Culture & Ma\u00eetrise de la Donn\u00e9e",
        "sub": "4.2 Analyse & Interpr\u00e9tation",
        "skill": "4.2.2 Transformation de la Donn\u00e9e en Insight",
        "description": "Capacit\u00e9 \u00e0 interpr\u00e9ter les donn\u00e9es pour en extraire des recommandations concr\u00e8tes et orienter les d\u00e9cisions produit.",
        "junior": "Est capable de r\u00e9pondre \u00e0 des questions factuelles avec la donn\u00e9e (ex: \"Quel est le taux de conversion de cette page ?\").",
        "senior": "Ne se contente pas de pr\u00e9senter des chiffres. Il raconte une histoire avec la donn\u00e9e, identifie des tendances de fond, et transforme une analyse en une recommandation strat\u00e9gique actionnable.",
        "situation": "Tu es PM et un analyste te pr\u00e9sente un slide : \"70% des utilisateurs n'utilisent pas la feature collaboration\". L'\u00e9quipe veut la supprimer pour \u00e9conomiser de la dette. Avant de trancher, tu dois interpr\u00e9ter cette donn\u00e9e correctement et formuler une recommandation au CPO.",
        "tools": "Amplitude, Looker Studio"
    },
    {
        "id": "4.3.1",
        "cat": "4. Culture & Ma\u00eetrise de la Donn\u00e9e",
        "sub": "4.3 Communication & Culture de la Donn\u00e9e",
        "skill": "4.3.1 Visualisation & Communication",
        "description": "Cr\u00e9ation de supports visuels clairs et de tableaux de bord intuitifs pour rendre les performances du produit accessibles \u00e0 tous.",
        "junior": "Sait cr\u00e9er des graphiques clairs et lisibles pour pr\u00e9senter des r\u00e9sultats.",
        "senior": "Ma\u00eetrise l'art de la visualisation de donn\u00e9es. Choisit le bon type de graphique pour le bon message et con\u00e7oit des dashboards qui communiquent l'\u00e9tat de sant\u00e9 du produit en un coup d'\u0153il.",
        "situation": "Tu es PM et le CODIR te dit ne pas comprendre les performances du produit malgr\u00e9 tes reportings mensuels. Les chiffres sont l\u00e0, mais personne n'agit dessus. Tu dois revoir la fa\u00e7on dont la donn\u00e9e est rendue lisible, exploitable, et appropri\u00e9e par les non-sp\u00e9cialistes.",
        "tools": "Tableau, PowerBI, Looker"
    },
    {
        "id": "4.3.2",
        "cat": "4. Culture & Ma\u00eetrise de la Donn\u00e9e",
        "sub": "4.3 Communication & Culture de la Donn\u00e9e",
        "skill": "4.3.2 Instaurer une Culture Data-Informed",
        "description": "Promotion de l'usage syst\u00e9matique de la donn\u00e9e comme preuve dans les prises de d\u00e9cision \u00e0 tous les niveaux de l'organisation.",
        "junior": "Utilise la donn\u00e9e dans ses sp\u00e9cifications et ses r\u00e9trospectives pour justifier ses choix.",
        "senior": "\u00c9vang\u00e9lise l'utilisation de la donn\u00e9e \u00e0 tous les niveaux. Met en place des rituels et des outils pour que chacun (designers, d\u00e9veloppeurs, marketeurs) ait acc\u00e8s \u00e0 la donn\u00e9e et soit encourag\u00e9 \u00e0 l'utiliser pour prendre de meilleures d\u00e9cisions.",
        "situation": "Tu es PM lead sur une organisation produit o\u00f9 les d\u00e9cisions se prennent encore beaucoup \u00e0 l'intuition ou \"parce que le client l'a demand\u00e9\". Tu veux installer un r\u00e9flexe data dans les arbitrages quotidiens, sans transformer chaque d\u00e9cision en \u00e9tude de 3 semaines.",
        "tools": "Notion, CastorDoc"
    },
    {
        "id": "4.4.1",
        "cat": "4. Culture & Ma\u00eetrise de la Donn\u00e9e",
        "sub": "4.4 Fiabilit\u00e9 & Gouvernance de la Donn\u00e9e",
        "skill": "4.4.1 Qualit\u00e9 & Int\u00e9grit\u00e9",
        "description": "Capacit\u00e9 \u00e0 auditer et garantir la fiabilit\u00e9 de la donn\u00e9e collect\u00e9e en identifiant les anomalies, les doublons ou les biais de collecte.",
        "junior": "Sait identifier une anomalie \u00e9vidente dans un dashboard (ex: chute brutale de trafic) et remonter l'alerte aux \u00e9quipes techniques.",
        "senior": "Met en place des tests de sant\u00e9 de la donn\u00e9e (Data Health Checks) et collabore avec les Data Engineers pour assurer la robustesse des pipelines.",
        "situation": "Tu es PM et tu pr\u00e9sentes les r\u00e9sultats d'un A/B test au CPO : la variante semble gagnante \u00e0 +12%. Avant de g\u00e9n\u00e9raliser, un doute t'effleure sur la fiabilit\u00e9 des logs. Tu dois d\u00e9cider si tu lances le rollout, si tu temporises, et comment expliquer ta position.",
        "tools": "Talend, DataGalaxy, dbt"
    },
    {
        "id": "4.4.2",
        "cat": "4. Culture & Ma\u00eetrise de la Donn\u00e9e",
        "sub": "4.4 Fiabilit\u00e9 & Gouvernance de la Donn\u00e9e",
        "skill": "4.4.2 Gouvernance",
        "description": "Organisation et s\u00e9curisation du cycle de vie de la donn\u00e9e (collecte, stockage, acc\u00e8s, suppression) pour garantir sa disponibilit\u00e9, sa documentation et sa conformit\u00e9 l\u00e9gale (RGPD).",
        "junior": "Sait utiliser le dictionnaire de donn\u00e9es interne, comprend qui poss\u00e8de quelle donn\u00e9e (Ownership) et applique rigoureusement les r\u00e8gles de confidentialit\u00e9 de base.",
        "senior": "D\u00e9finit les standards de documentation (Data Dictionary), pilote la strat\u00e9gie de classification des donn\u00e9es et assure le \"Privacy by Design\" sur des p\u00e9rim\u00e8tres complexes ou multi-pays.",
        "situation": "Tu es PM et tu lances une feature de parrainage qui collecte des donn\u00e9es personnelles suppl\u00e9mentaires (e-mails de tiers, historique). Le DPO te demande un cadrage clair avant le go. Tu dois d\u00e9finir le cycle de vie de la donn\u00e9e et coordonner les bons acteurs.",
        "tools": "Collibra, CastorDoc"
    },
    {
        "id": "5.1.1",
        "cat": "5. Socle Technique & Design",
        "sub": "5.1 Ma\u00eetrise des Principes de Product Design",
        "skill": "5.1.1 Principes d'Ergonomie & Design d'Interaction",
        "description": "Connaissance des lois de l'UX et de la psychologie cognitive pour concevoir des interfaces intuitives et sans friction.",
        "junior": "Comprend et sait appliquer les heuristiques d'ergonomie (ex: Nielsen) et les lois de l'UX pour donner un feedback constructif sur des maquettes.",
        "senior": "Ma\u00eetrise les patterns de design complexes (ex: gestion de donn\u00e9es denses, visualisation). Sait challenger les propositions du designer pour pousser la simplicit\u00e9 et l'efficacit\u00e9 de l'exp\u00e9rience au maximum.",
        "situation": "Tu es PM sur une feature de configuration avanc\u00e9e pour des admins BtoB. Le designer te propose un formulaire de 12 champs sur une seule page. Les utilisateurs tests d\u00e9crochent. Tu dois challenger la proposition design avec des arguments solides sans empi\u00e9ter sur le m\u00e9tier du designer.",
        "tools": "Figma, FigJam"
    },
    {
        "id": "5.1.2",
        "cat": "5. Socle Technique & Design",
        "sub": "5.1 Ma\u00eetrise des Principes de Product Design",
        "skill": "5.1.2 Compr\u00e9hension du Processus de Design",
        "description": "Ma\u00eetrise du cycle de conception centr\u00e9e utilisateur, de la phase d'empathie jusqu'au prototypage haute fid\u00e9lit\u00e9.",
        "junior": "Comprend les diff\u00e9rentes phases du processus de design (recherche, id\u00e9ation, prototypage, test) et y participe activement.",
        "senior": "Collabore avec le Design Lead pour d\u00e9finir la strat\u00e9gie de design. Sait quand utiliser un Design Sprint, quand prototyper en basse ou haute fid\u00e9lit\u00e9, et comment int\u00e9grer le feedback utilisateur en continu.",
        "situation": "Tu es PM face \u00e0 un probl\u00e8me strat\u00e9gique mais ambigu : la r\u00e9tention chute sur les nouveaux clients, et personne ne sait si c'est l'onboarding, le pricing ou la valeur per\u00e7ue. Tu as une \u00e9quipe pluri-disciplinaire mobilisable une semaine. Tu dois choisir la bonne approche de conception.",
        "tools": "Miro, Figma"
    },
    {
        "id": "5.1.3",
        "cat": "5. Socle Technique & Design",
        "sub": "5.1 Ma\u00eetrise des Principes de Product Design",
        "skill": "5.1.3 Culture du Design System",
        "description": "Connaissance et promotion d'une biblioth\u00e8que de composants standardis\u00e9s pour assurer la coh\u00e9rence visuelle et l'efficacit\u00e9 technique.",
        "junior": "Utilise les composants du Design System existant, et leurs noms, dans ses sp\u00e9cifications pour assurer la coh\u00e9rence.",
        "senior": "Agit comme un sponsor du Design System. Collabore avec les designers et les d\u00e9veloppeurs pour le faire \u00e9voluer, en arbitrant entre la cr\u00e9ation d'un nouveau composant et la r\u00e9utilisation d'un existant.",
        "situation": "Tu es PM sur une feature qui n\u00e9cessite un nouveau type d'affichage de donn\u00e9es. Le designer cr\u00e9e un composant ad hoc. Le lead front-end r\u00e2le car cela diverge du Design System. Tu dois arbitrer entre v\u00e9locit\u00e9 de la feature et coh\u00e9rence long terme du produit.",
        "tools": "Figma, Storybook"
    },
    {
        "id": "5.2.1",
        "cat": "5. Socle Technique & Design",
        "sub": "5.2 Ma\u00eetrise des Principes d'Ing\u00e9nierie",
        "skill": "5.2.1 Compr\u00e9hension de l'Architecture Logicielle",
        "description": "Connaissance structurelle du fonctionnement technique du produit (API, BDD, services) pour en comprendre les capacit\u00e9s et les limites.",
        "junior": "Comprend l'architecture de son produit (front-end, back-end, API REST, base de donn\u00e9es).",
        "senior": "A une compr\u00e9hension strat\u00e9gique des choix d'architecture (microservices, monolithe, serverless), de leurs impacts sur la performance, la scalabilit\u00e9 et le co\u00fbt. Sait discuter de ces sujets avec le CTO.",
        "situation": "Tu es PM et la tech te propose deux solutions pour une nouvelle feature : une rapide qui couple deux services existants, et une plus propre bas\u00e9e sur une architecture \u00e9v\u00e9nementielle, deux fois plus co\u00fbteuse. Tu dois comprendre les implications et trancher avec le tech lead.",
        "tools": "Lucidchart, Postman"
    },
    {
        "id": "5.2.2",
        "cat": "5. Socle Technique & Design",
        "sub": "5.2 Ma\u00eetrise des Principes d'Ing\u00e9nierie",
        "skill": "5.2.2 Compr\u00e9hension du Cycle de D\u00e9veloppement",
        "description": "Connaissance des \u00e9tapes techniques de cr\u00e9ation d'un logiciel, de l'\u00e9criture du code jusqu'\u00e0 sa maintenance en production.",
        "junior": "Comprend et participe aux rituels de son \u00e9quipe (Scrum, Kanban). Sait ce qu'est une Pull Request et le versionnement (Git).",
        "senior": "Comprend l'ensemble du cycle de vie du logiciel, y compris les enjeux de CI/CD, de qualit\u00e9 (tests unitaires, E2E) et de la dette technique. Sait n\u00e9gocier l'allocation de bande passante pour la refactorisation.",
        "situation": "Tu es PM et la v\u00e9locit\u00e9 de l'\u00e9quipe baisse depuis 4 sprints. La tech invoque la dette technique et demande 30% de capacity d\u00e9di\u00e9 sur le prochain trimestre. Les sales hurlent car la roadmap glisse. Tu dois trancher et d\u00e9fendre l'arbitrage.",
        "tools": "GitHub, GitLab"
    },
    {
        "id": "5.2.3",
        "cat": "5. Socle Technique & Design",
        "sub": "5.2 Ma\u00eetrise des Principes d'Ing\u00e9nierie",
        "skill": "5.2.3 Fondamentaux du Cloud & Infrastructure",
        "description": "Compr\u00e9hension des concepts d'h\u00e9bergement cloud, de scalabilit\u00e9 et de services manag\u00e9s pour optimiser les performances et les co\u00fbts du produit.",
        "junior": "Comprend les concepts de base du cloud (SaaS, PaaS, IaaS) et sait localiser les services utilis\u00e9s par son produit dans la console.",
        "senior": "Capable de challenger l'architecture cloud pour optimiser la disponibilit\u00e9 (Multi-AZ) et les co\u00fbts. Comprend les enjeux de serverless vs conteneurs.",
        "situation": "Tu es PM et le produit subit un pic de trafic inattendu suite \u00e0 une mention presse, provoquant des lenteurs visibles c\u00f4t\u00e9 clients. Les DevOps proposent plusieurs options (scaling auto, cache, instances d\u00e9di\u00e9es) avec des co\u00fbts tr\u00e8s diff\u00e9rents. Tu dois participer activement \u00e0 l'arbitrage.",
        "tools": "GCP, AWS, Datadog"
    },
    {
        "id": "6.1.1",
        "cat": "6. Product Ops",
        "sub": "6.1 Processus & Outils",
        "skill": "6.1.1 Standardisation des Processus",
        "description": "Cr\u00e9ation et maintenance de m\u00e9thodes de travail uniformes au sein de l'organisation pour am\u00e9liorer l'efficacit\u00e9 collective.",
        "junior": "Applique les processus et les outils d\u00e9finis par l'\u00e9quipe (templates de specs, process de release).",
        "senior": "Con\u00e7oit, d\u00e9ploie et am\u00e9liore les processus de l'organisation Produit (ex: processus de Discovery, de priorisation trimestrielle, de communication de roadmap) pour garantir la coh\u00e9rence et l'efficacit\u00e9 \u00e0 l'\u00e9chelle.",
        "situation": "Tu es Product Ops dans une scale-up BtoB avec 6 PMs qui travaillent chacun \u00e0 leur fa\u00e7on : tickets, specs, rituels, vocabulaire. L'onboarding d'un nouveau PM prend 2 mois. Tu dois proposer une standardisation utile sans tuer l'autonomie de chaque squad.",
        "tools": "Notion, Coda, Confluence"
    },
    {
        "id": "6.1.2",
        "cat": "6. Product Ops",
        "sub": "6.1 Processus & Outils",
        "skill": "6.1.2 Gouvernance de la documentation Produit",
        "description": "Gestion de l'int\u00e9grit\u00e9, de l'accessibilit\u00e9 et de la documentation des donn\u00e9es partag\u00e9es pour assurer une source de v\u00e9rit\u00e9 unique.",
        "junior": "S'assure que les information produit (donn\u00e9es, features, how to...) de son p\u00e9rim\u00e8tre sont fiables et bien document\u00e9es.",
        "senior": "Met en place une gouvernance pour les outils et les donn\u00e9es Produit (ex: un dictionnaire de donn\u00e9es partag\u00e9, des r\u00e8gles claires pour la cr\u00e9ation d'\u00e9v\u00e9nements de tracking) pour que tout le monde s'appuie sur une source de v\u00e9rit\u00e9 unique et fiable.",
        "situation": "Tu es Product Ops et tu constates que la doc produit est \u00e9parpill\u00e9e entre Notion, Confluence, Drive et Slack, avec des versions contradictoires. Les \u00e9quipes perdent un temps fou et prennent des d\u00e9cisions sur des bases obsol\u00e8tes. Tu dois remettre de l'ordre durablement.",
        "tools": "Notion, Slite, Confluence"
    },
    {
        "id": "6.2.1",
        "cat": "6. Product Ops",
        "sub": "6.2 Organisation",
        "skill": "6.2.1 Organisation des \u00e9quipes",
        "description": "D\u00e9finition de la structure, des r\u00f4les et des objectifs pour aligner l'\u00e9quipe sur une vision commune et garantir que chacun comprenne sa contribution.",
        "junior": "Comprend et applique le cadre organisationnel (son r\u00f4le, ses responsabilit\u00e9s, ses objectifs) dans son p\u00e9rim\u00e8tre. contribue \u00e0 la d\u00e9finition de ses propres objectifs (okr) et \u00e0 l'\u00e9valuation de ses comp\u00e9tences.",
        "senior": "Con\u00e7oit et fait \u00e9voluer l'organisation de l'\u00e9quipe produit : d\u00e9finition des r\u00f4les et des responsabilit\u00e9s, alignement sur les objectifs strat\u00e9giques (okr), cr\u00e9ation des fiches de poste et des matrices de comp\u00e9tences pour assurer la performance et le d\u00e9veloppement des talents.",
        "situation": "Tu es Head of Product part-time dans une bo\u00eete qui passe de 4 \u00e0 10 PMs en un an. Les r\u00f4les se chevauchent, les responsabilit\u00e9s sont floues, certains sujets tombent entre deux chaises. Le CEO te demande une nouvelle organisation produit align\u00e9e avec la strat\u00e9gie.",
        "tools": "Miro, Notion"
    },
    {
        "id": "6.2.2",
        "cat": "6. Product Ops",
        "sub": "6.2 Organisation",
        "skill": "6.2.2 Pilotage & Gouvernance",
        "description": "Mise en place des instances, des indicateurs et des rituels n\u00e9cessaires pour piloter la performance de l'organisation produit et assurer l'alignement avec la strat\u00e9gie de l'entreprise et avec les \u00e9quipes M\u00e9tiers & Tech.",
        "junior": "Pr\u00e9pare les supports pour les instances de gouvernance (ex: mise \u00e0 jour des kpi, pr\u00e9paration d'une d\u00e9mo). participe activement aux rituels de son \u00e9quipe (daily, weekly, retro) et comprend comment sa squad contribue aux KPI globaux.",
        "senior": "Con\u00e7oit, met en \u0153uvre et anime les instances de gouvernance produit (comit\u00e9s, rituels) pour assurer la bonne circulation de l'information et l'alignement strat\u00e9gique. il d\u00e9finit les KPI pertinents pour mesurer la performance de l'organisation et construit les tableaux de bord associ\u00e9s.",
        "situation": "Tu es Head of Product en mission et la direction te reproche un manque de visibilit\u00e9 sur ce que font les \u00e9quipes produit. Les PMs, eux, se plaignent d'\u00eatre trop sollicit\u00e9s pour des points de reporting. Tu dois installer un pilotage qui serve les deux c\u00f4t\u00e9s sans alourdir.",
        "tools": "Jira, Looker Studio"
    },
    {
        "id": "6.3.1",
        "cat": "6. Product Ops",
        "sub": "6.3 Culture",
        "skill": "6.3.1 Facilitation et animation d'ateliers",
        "description": "Ma\u00eetrise des techniques de dynamique de groupe pour guider une \u00e9quipe multidisciplinaire vers un objectif de d\u00e9cision, d'id\u00e9ation ou de r\u00e9solution de probl\u00e8mes.",
        "junior": "Participe activement aux ateliers et peut co-animer des ateliers simples (ex: r\u00e9trospective).",
        "senior": "Con\u00e7oit et facilite des ateliers complexes (ex: cadrage strat\u00e9gique, id\u00e9ation) avec des groupes multidisciplinaires et des participants de haut niveau, en s'assurant que l'objectif est atteint.",
        "situation": "Tu es PM et tu dois lancer un projet strat\u00e9gique impliquant 15 personnes de 5 \u00e9quipes diff\u00e9rentes (produit, tech, design, marketing, ventes). Tu disposes d'une journ\u00e9e de kick-off pour aligner tout le monde sur la vision, les risques et la suite. Tu pr\u00e9pares l'atelier.",
        "tools": "Miro, Klaxoon"
    },
    {
        "id": "6.3.2",
        "cat": "6. Product Ops",
        "sub": "6.3 Culture",
        "skill": "6.3.2 Coaching & Mentorat",
        "description": "Accompagnement des membres de l'\u00e9quipe ou des pairs dans leur d\u00e9veloppement professionnel et la mont\u00e9e en comp\u00e9tences de l'organisation.",
        "junior": "Se concentre sur son propre d\u00e9veloppement. Partage ses connaissances de mani\u00e8re informelle avec ses pairs. Donne des feedbacks constructifs \u00e0 ses pairs.",
        "senior": "Agit comme un coach pour l'\u00e9quipe et comme un mentor pour les PMs plus juniors. Contribue activement \u00e0 la mont\u00e9e en comp\u00e9tence de l'organisation produit.",
        "situation": "Tu es PM senior et un PM junior de ton \u00e9quipe te sollicite, bloqu\u00e9 sur une priorisation qu'il doit pr\u00e9senter \u00e0 son stakeholder dans 3 jours. Il te demande \"ce que tu ferais \u00e0 sa place\". Tu dois l'aider sans faire le travail \u00e0 sa place ni le laisser s'enliser.",
        "tools": "Notion, 15Five"
    },
    {
        "id": "7.1.1",
        "cat": "7. Culture et ma\u00eetrise de l'IA",
        "sub": "7.1 Fondamentaux IA",
        "skill": "7.1.1 Fondamentaux et cas d'usage",
        "description": "Comprendre les types de mod\u00e8les (ML, LLM, g\u00e9n\u00e9ratif), les notions cl\u00e9s (entra\u00eenement, fine-tuning, contexte, hallucination). Savoir associer un probl\u00e8me m\u00e9tier au bon type de solution : classification, g\u00e9n\u00e9ration, RAG, agents.",
        "junior": "Distingue le ML classique de l'IA g\u00e9n\u00e9rative. Sait identifier si un probl\u00e8me n\u00e9cessite du RAG ou du Fine-tuning.",
        "senior": "Capable de challenger le choix d'un mod\u00e8le (ex: Llama vs GPT-4) selon la complexit\u00e9 de la t\u00e2che et les contraintes de latence.",
        "situation": "Tu es PM sur un produit de remont\u00e9e d'insights. Le CEO veut \"un moteur de recherche intelligent sur la doc interne\" et la tech h\u00e9site entre fine-tuner un mod\u00e8le, brancher un RAG, ou utiliser un assistant g\u00e9n\u00e9rique. Tu dois cadrer la bonne approche et la d\u00e9fendre en comit\u00e9 technique.",
        "tools": "ChatGPT, Claude, Hugging Face"
    },
    {
        "id": "7.1.2",
        "cat": "7. Culture et ma\u00eetrise de l'IA",
        "sub": "7.1 Fondamentaux IA",
        "skill": "7.1.2 FinOps",
        "description": "Comprendre les mod\u00e8les de co\u00fbts d'un produit IA : tokens, inf\u00e9rence, stockage vectoriel. D\u00e9finir strat\u00e9gie de Build vs Buy vs Fine-tune. \u00c9valuer co\u00fbt / performance / confidentialit\u00e9 / time-to-market.",
        "junior": "Comprend la notion de \"Token\" et sait que l'inf\u00e9rence a un co\u00fbt r\u00e9current. Sait lire une facture API de base.",
        "senior": "Mod\u00e9lise le co\u00fbt d'exploitation \u00e0 l'\u00e9chelle (1M d'utilisateurs) et d\u00e9finit des strat\u00e9gies de mise en cache ou de mod\u00e8les plus petits pour optimiser le ROI.",
        "situation": "Tu es PM sur une feature IA g\u00e9n\u00e9rative d\u00e9j\u00e0 en production. La facture API a tripl\u00e9 en 3 mois et le CFO te demande un plan de r\u00e9duction des co\u00fbts sans d\u00e9grader la qualit\u00e9 per\u00e7ue. Tu dois analyser les leviers (mod\u00e8le, prompt, cache, segmentation des cas) et proposer un arbitrage.",
        "tools": "LangSmith, Helicone"
    },
    {
        "id": "7.1.3",
        "cat": "7. Culture et ma\u00eetrise de l'IA",
        "sub": "7.1 Fondamentaux IA",
        "skill": "7.1.3 Prompt Engineering",
        "description": "R\u00e9diger et it\u00e9rer sur des system prompts. Tester les comportements d'un LLM pour mieux sp\u00e9cifier les features IA et collaborer efficacement avec les \u00e9quipes tech.",
        "junior": "Sait r\u00e9diger des prompts structur\u00e9s (Context, Task, Constraints). Utilise le \"Few-shot prompting\".",
        "senior": "Ma\u00eetrise les techniques avanc\u00e9es (Chain-of-Thought, ReAct). Capable de versionner et de tester syst\u00e9matiquement la robustesse des prompts.",
        "situation": "Tu es PM sur un agent IA de support client. En tests internes, l'agent sort parfois du ton de marque, donne des informations approximatives, ou se laisse manipuler par des questions pi\u00e8ges. Tu dois travailler le system prompt avec l'\u00e9quipe avant le lancement pr\u00e9vu dans 3 semaines.",
        "tools": "OpenAI Playground, PromptPerfect"
    },
    {
        "id": "7.2.1",
        "cat": "7. Culture et ma\u00eetrise de l'IA",
        "sub": "7.2 Strat\u00e9gie & Opportunit\u00e9s IA",
        "skill": "7.2.1 Identification d'opportunit\u00e9s IA",
        "description": "D\u00e9tecter les probl\u00e8mes m\u00e9tiers, construire et prioriser un backlog IA, r\u00e9diger des hypoth\u00e8ses de valeur.",
        "junior": "Identifie des opportunit\u00e9s IA simples. Priorise le backlog en fonction de la faisabilit\u00e9 technique estim\u00e9e par les devs.",
        "senior": "D\u00e9finit une roadmap \"AI-first\" o\u00f9 l'IA apporte un avantage comp\u00e9titif durable (moat). Anticipe les d\u00e9rives de performance.",
        "situation": "Tu es PM sur un produit avec une \u00e9quipe Support de 40 personnes qui croule sous les tickets. Le COO te pousse \u00e0 \"mettre de l'IA l\u00e0-dedans\" et la tech a d\u00e9j\u00e0 prototyp\u00e9 trois pistes (classification, r\u00e9sum\u00e9, r\u00e9ponse auto). Tu dois prioriser et d\u00e9fendre un choix au prochain comit\u00e9.",
        "tools": "Miro, Notion"
    },
    {
        "id": "7.2.2",
        "cat": "7. Culture et ma\u00eetrise de l'IA",
        "sub": "7.2 Strat\u00e9gie & Opportunit\u00e9s IA",
        "skill": "7.2.2 Strat\u00e9gie data & Valeur business",
        "description": "D\u00e9finir les besoins en donn\u00e9es (collecte, labelling, qualit\u00e9). Construire le business case, d\u00e9finir des KPIs adapt\u00e9s (au-del\u00e0 de l'accuracy) et mesurer le ROI.",
        "junior": "Sait quelles donn\u00e9es sont n\u00e9cessaires pour alimenter une feature IA. Suit des KPIs de base (Accuracy).",
        "senior": "D\u00e9finit la strat\u00e9gie d'acquisition et de gestion des donn\u00e9es comme un avantage concurrentiel (\"data moat\"). Met en place des boucles de r\u00e9troaction (\"flywheels\") o\u00f9 le produit g\u00e9n\u00e8re des donn\u00e9es qui am\u00e9liorent le mod\u00e8le, ce qui am\u00e9liore le produit.",
        "situation": "Tu es PM sur une feature de recommandation IA dont le lancement approche. Le CEO veut des KPIs au board. La data science propose de suivre l'accuracy du mod\u00e8le, mais cela ne parlera \u00e0 personne. Tu dois construire un cadre de mesure qui relie performance mod\u00e8le et impact business.",
        "tools": "BigQuery, Google Sheets"
    },
    {
        "id": "7.2.3",
        "cat": "7. Culture et ma\u00eetrise de l'IA",
        "sub": "7.2 Strat\u00e9gie & Opportunit\u00e9s IA",
        "skill": "7.2.3 Pilotage de la valeur & KPIs IA",
        "description": "Piloter la valeur d'initiatives IA apr\u00e8s leur lancement : d\u00e9finir et suivre les KPIs sp\u00e9cifiques (ROI, gain de temps, adoption, r\u00e9duction de co\u00fbt, qualit\u00e9 per\u00e7ue, learning value) au-del\u00e0 des m\u00e9triques techniques, et d\u00e9montrer l'impact business \u00e0 l'\u00e9chelle d'un portefeuille. Le cadrage de la donn\u00e9e en amont comme avantage concurrentiel rel\u00e8ve de 7.2.2.",
        "junior": "Suit des KPIs IA de base (adoption, volume d'usage, satisfaction). Sait expliquer comment un cas d'usage IA contribue \u00e0 un objectif business simple (gain de temps, productivit\u00e9).",
        "senior": "D\u00e9finit un cadre de pilotage de la valeur IA \u00e0 l'\u00e9chelle d'un portefeuille : mod\u00e8le ROI, learning value, co\u00fbt total (tokens/infra), boucle valeur-adoption. Arbitre les investissements IA et d\u00e9fend le business case devant la direction.",
        "situation": "Tu es Manager IA et la direction t'a confi\u00e9 un portefeuille de 4 cas d'usage IA en production depuis 6 mois. Le board te demande de prouver que les investissements IA cr\u00e9ent de la valeur. La tech ne sait te donner que des m\u00e9triques mod\u00e8le (accuracy, latence). Tu dois construire un cadre de pilotage qui relie ces signaux \u00e0 l'impact business et le pr\u00e9senter au prochain comit\u00e9.",
        "tools": "Google Sheets, Looker Studio, Notion"
    },
    {
        "id": "7.3.1",
        "cat": "7. Culture et ma\u00eetrise de l'IA",
        "sub": "7.3 Delivery & Cycle de vie du mod\u00e8le",
        "skill": "7.3.1 Annotation & Pr\u00e9paration des Donn\u00e9es",
        "description": "Supervision du processus de labellisation et de nettoyage des donn\u00e9es pour garantir la fiabilit\u00e9 des jeux d'entra\u00eenement. Mettre en place les boucles de feedback utilisateur pour am\u00e9liorer le mod\u00e8le.",
        "junior": "Comprend l'importance d'un \"Golden Dataset\". Aide \u00e0 d\u00e9finir les labels pour les tests de performance.",
        "senior": "Con\u00e7oit et supervise la strat\u00e9gie d'annotation : choix des outils (ex: Labelbox), mise en place du contr\u00f4le qualit\u00e9, et d\u00e9cision sur l'externalisation ou non (ex: via Scale AI).",
        "situation": "Tu es PM sur un projet de classification automatique de documents B2B. La data team r\u00e9clame un jeu de donn\u00e9es labellis\u00e9 de qualit\u00e9, mais les experts m\u00e9tiers sont peu disponibles et l'annotation externe risque d'introduire des biais. Tu dois cadrer un processus d'annotation fiable et soutenable.",
        "tools": "Labelbox, Scale AI, Argilla"
    },
    {
        "id": "7.3.2",
        "cat": "7. Culture et ma\u00eetrise de l'IA",
        "sub": "7.3 Delivery & Cycle de vie du mod\u00e8le",
        "skill": "7.3.2 \u00c9valuation du mod\u00e8le, Monitoring & red-teaming",
        "description": "Superviser et challenger l'\u00e9valuation d'un mod\u00e8le du point de vue m\u00e9tier : lire et interpr\u00e9ter les m\u00e9triques, arbitrer les trade-offs (faux positifs / faux n\u00e9gatifs), cadrer A/B tests et \u00e9valuations humaines, piloter les alertes de d\u00e9rive et organiser des sessions de red-teaming. Posture de pilotage et de supervision \u2014 l'instrumentation et le monitoring du prototype en run rel\u00e8vent de 8.3.2.",
        "junior": "Sait lire une matrice de confusion. Comprend la diff\u00e9rence entre Pr\u00e9cision et Rappel (Recall).",
        "senior": "D\u00e9finit des seuils d'acceptation m\u00e9tier. Arbitre entre \"faux positifs\" et \"faux n\u00e9gatifs\" selon l'impact utilisateur. Challenge les Data Scientists sur leurs choix.",
        "situation": "Tu es PM sur un d\u00e9tecteur de fraude IA en production depuis 6 mois. Les fausses alertes augmentent et un client important s'en plaint formellement. La data science propose plusieurs ajustements. Tu dois arbitrer sur les bons trade-offs m\u00e9tier et installer un monitoring durable.",
        "tools": "MLflow, Weights & Biases"
    },
    {
        "id": "7.4.1",
        "cat": "7. Culture et ma\u00eetrise de l'IA",
        "sub": "7.4 Exp\u00e9rience utilisateur & IA responsable",
        "skill": "7.4.1 Design d'Interaction pour l'IA",
        "description": "Concevoir des interfaces prenant en compte les sp\u00e9cificit\u00e9s de l'IA : affichage de l'incertitude, gestion des erreurs, explainability, human-in-the-loop. Traduire les contraintes du mod\u00e8le en choix UX.",
        "junior": "Participe \u00e0 la conception d'interfaces pour des fonctionnalit\u00e9s IA, en se concentrant sur la clart\u00e9. Ajoute des mentions \"g\u00e9n\u00e9r\u00e9 par IA\". Pr\u00e9voit des boutons de feedback (thumbs up/down).",
        "senior": "Ma\u00eetrise les patterns de design sp\u00e9cifiques \u00e0 l'IA : comment g\u00e9rer l'incertitude, expliquer les d\u00e9cisions du mod\u00e8le, permettre \u00e0 l'utilisateur de corriger l'IA et de garder le contr\u00f4le.",
        "situation": "Tu es PM sur une feature de recommandation IA dans un produit SaaS BtoB. Les premiers tests utilisateurs montrent une d\u00e9fiance : les gens ne comprennent pas pourquoi tel r\u00e9sultat sort, et n'osent pas l'utiliser pour des d\u00e9cisions importantes. Tu dois repenser l'exp\u00e9rience avec le designer.",
        "tools": "Figma, Google PAIR Guidebook"
    },
    {
        "id": "7.4.2",
        "cat": "7. Culture et ma\u00eetrise de l'IA",
        "sub": "7.4 Exp\u00e9rience utilisateur & IA responsable",
        "skill": "7.4.2 Design conversationnel",
        "description": "Concevoir des interfaces conversationnelles : flux de conversation, gestion des ruptures et sorties hors-scope, calibration du ton et de la personnalit\u00e9.",
        "junior": "Cr\u00e9e des flux lin\u00e9aires (arbres de d\u00e9cision) sur la base d\u2019\u00e9changes avec le m\u00e9tier.",
        "senior": "G\u00e8re le contexte multi-tours, les interruptions et les sorties de scope avec \u00e9l\u00e9gance. Travaille la personnalit\u00e9 de l'IA.",
        "situation": "Tu es PM sur un assistant conversationnel destin\u00e9 \u00e0 aider les \u00e9quipes commerciales en pleine action. Les tests montrent que l'agent perd le fil au bout de 4-5 \u00e9changes, et que les utilisateurs se sentent incompris. Tu dois retravailler le design conversationnel avec l'\u00e9quipe.",
        "tools": "Voiceflow, Botpress"
    },
    {
        "id": "7.4.3",
        "cat": "7. Culture et ma\u00eetrise de l'IA",
        "sub": "7.4 Exp\u00e9rience utilisateur & IA responsable",
        "skill": "7.4.3 \u00c9thique, Conformit\u00e9 & IA Responsable",
        "description": "Identifier les risques de biais et d'usage irresponsable d'un produit IA. Conna\u00eetre les grands principes de l'AI Act et du RGPD pour collaborer avec les \u00e9quipes juridiques et techniques, et int\u00e9grer des garde-fous d\u00e8s la conception.",
        "junior": "Est sensibilis\u00e9 aux biais potentiels dans les donn\u00e9es et les algorithmes. Conna\u00eet l'existence de l'AI Act. V\u00e9rifie que les donn\u00e9es utilis\u00e9es sont conformes au RGPD.",
        "senior": "R\u00e9alise des audits de biais. Documente la \"Fiche de Transparence\" du mod\u00e8le et anticipe les risques de s\u00e9curit\u00e9 (Prompt Injection).",
        "situation": "Tu es PM sur un mod\u00e8le de scoring qui aide les RH \u00e0 pr\u00e9-trier des candidatures. Avant le lancement, le DPO et le legal te remontent des risques de biais et de non-conformit\u00e9 \u00e0 l'AI Act. Tu dois s\u00e9curiser la feature et d\u00e9montrer la rigueur de ta d\u00e9marche au CODIR.",
        "tools": "Giskard, Microsoft Counterfit"
    },
    {
        "id": "7.5.1",
        "cat": "7. Culture et ma\u00eetrise de l'IA",
        "sub": "7.5 Adoption & Diffusion de l'IA",
        "skill": "7.5.1 Conduite du changement & Adoption IA",
        "description": "Accompagner l'appropriation des outils et produits IA par les \u00e9quipes m\u00e9tier : vulgarisation, gestion des r\u00e9sistances et des peurs, formation, cr\u00e9ation d'une dynamique d'usage durable. Transformer un prototype ou un outil IA en pratique r\u00e9ellement adopt\u00e9e.",
        "junior": "Sensibilise ses interlocuteurs \u00e0 un outil IA et sait faire une d\u00e9monstration simple. Rep\u00e8re les premi\u00e8res r\u00e9sistances et remonte les irritants d'usage.",
        "senior": "Con\u00e7oit et pilote une strat\u00e9gie d'adoption IA compl\u00e8te : segmentation des publics, gestion des r\u00e9sistances, sponsors, rituels, mesure de l'adoption. Cr\u00e9e une dynamique d'autonomie o\u00f9 les \u00e9quipes deviennent prescriptrices.",
        "situation": "Tu es \u00c9vang\u00e9liste IA et tu d\u00e9ploies un copilote interne aupr\u00e8s d'une \u00e9quipe de 40 personnes. Trois semaines apr\u00e8s le lancement, l'usage s'effondre : certains ont peur pour leur poste, d'autres ne voient pas l'int\u00e9r\u00eat, et quelques-uns contournent l'outil. La direction s'impatiente. Tu dois relancer l'adoption sans imposer par la contrainte.",
        "tools": "Notion, Loom, Slack"
    },
    {
        "id": "7.5.2",
        "cat": "7. Culture et ma\u00eetrise de l'IA",
        "sub": "7.5 Adoption & Diffusion de l'IA",
        "skill": "7.5.2 \u00c9vang\u00e9lisation, Storytelling & Animation de communaut\u00e9 IA",
        "description": "Diffuser la culture IA en interne et chez les clients : animer une communaut\u00e9 IA (demo days, ateliers, retours d'exp\u00e9rience), produire des contenus et raconter un cas d'usage IA de fa\u00e7on claire pour des publics non-experts. Application au contexte IA du socle de communication & storytelling (cf. 1.2.3) : vulgariser l'IA, lever les peurs et cr\u00e9er une dynamique d'adoption.",
        "junior": "Pr\u00e9sente un cas d'usage IA de fa\u00e7on accessible. Contribue ponctuellement \u00e0 des contenus ou \u00e0 un demo day anim\u00e9 par quelqu'un d'autre.",
        "senior": "Anime une communaut\u00e9 IA p\u00e9renne et la fait grandir. Ma\u00eetrise le storytelling IA pour diff\u00e9rents publics (m\u00e9tier, direction, client). Cr\u00e9e des assets r\u00e9utilisables (d\u00e9mos, contenus, formats d'\u00e9v\u00e9nements) qui essaiment.",
        "situation": "Tu es \u00c9vang\u00e9liste IA et le COO veut faire de l'IA un sujet d'entreprise, pas seulement un sujet d'experts. Tu disposes d'un trimestre pour cr\u00e9er un mouvement : des d\u00e9mos qui marquent, des contenus partag\u00e9s, une communaut\u00e9 active. Tu dois concevoir un plan d'animation qui embarque autant les techniques que les m\u00e9tiers.",
        "tools": "LinkedIn, Notion, Google Slides, Loom"
    },
    {
        "id": "8.1.1",
        "cat": "8. AI building",
        "sub": "8.1 Building & AI Agentic",
        "skill": "8.1.1 Prototypage low-code & no-code",
        "description": "Construire des workflows, agents et apps fonctionnelles sans coder ou avec peu de code. Valider une hypoth\u00e8se produit rapidement. Choisir la bonne plateforme selon le contexte.",
        "junior": "Sait cr\u00e9er un agent conversationnel simple via Vertex AI Agent Builder (Agent Designer) en utilisant des documents PDF ou des URLs comme source de donn\u00e9es.",
        "senior": "Assemble des applications m\u00e9tier complexes avec AppSheet int\u00e9gr\u00e9es \u00e0 Gemini, ou cr\u00e9e des automatisations via Gemini pour Google Workspace (AppScript + IA).",
        "situation": "Tu es PM et tu veux valider en une semaine l'int\u00e9r\u00eat d'un agent IA \"FAQ interne\" pour les \u00e9quipes RH, avant d'embarquer la tech sur un vrai projet. Tu n'as pas de ressource dev disponible mais tu as acc\u00e8s \u00e0 plusieurs plateformes no-code et low-code. Tu construis le prototype toi-m\u00eame.",
        "tools": "Vertex AI Agent Builder, Make, Bubble"
    },
    {
        "id": "8.1.2",
        "cat": "8. AI building",
        "sub": "8.1 Building & AI Agentic",
        "skill": "8.1.2 Architecture agentique & RAG",
        "description": "Concevoir et orchestrer des agents IA autonomes, des pipelines RAG, des architectures multi-agents. Connecter l'IA \u00e0 des sources de donn\u00e9es externes via MCP et APIs.",
        "junior": "Comprend comment connecter un mod\u00e8le Gemini \u00e0 une base BigQuery ou un bucket Cloud Storage. Sait configurer un index vectoriel simple.",
        "senior": "Orchestre des syst\u00e8mes multi-agents complexes \u00e0 l'aide de l'ADK (Agent Development Kit) de Google. Ma\u00eetrise le \"Grounding\" sur Google Search ou sur des donn\u00e9es priv\u00e9es (BigQuery/Vector Search).",
        "situation": "Tu es PM sur un outil d'aide \u00e0 la vente. Tu veux qu'\u00e0 partir d'un e-mail client, le produit g\u00e9n\u00e8re un devis personnalis\u00e9 en interrogeant le catalogue interne et l'historique du compte. Tu dois concevoir avec la tech l'architecture agentique adapt\u00e9e, sans hallucinations critiques.",
        "tools": "Firebase Genkit, LangChain, n8n"
    },
    {
        "id": "8.2.1",
        "cat": "8. AI building",
        "sub": "8.2 Orchestration & Int\u00e9gration",
        "skill": "8.2.1 Orchestration de workflows & Int\u00e9gration via APIs",
        "description": "C\u00e2bler la plomberie d'un produit : connecter outils, services tiers, bases et APIs pour automatiser un processus m\u00e9tier de bout en bout. Concevoir des workflows fiables via plateformes d'automatisation, APIs et webhooks, en g\u00e9rant erreurs, retries et d\u00e9pendances. La conception de l'intelligence elle-m\u00eame (architecture agentique, RAG, grounding) rel\u00e8ve de 8.1.2.",
        "junior": "Construit un workflow automatis\u00e9 simple et lin\u00e9aire reliant 2 ou 3 outils via une plateforme no-code (ex: d\u00e9clencheur \u2192 action IA \u2192 \u00e9criture). Sait consommer une API document\u00e9e et configurer un webhook de base.",
        "senior": "Con\u00e7oit des orchestrations complexes et r\u00e9silientes (branches conditionnelles, gestion d'erreurs, retries, idempotence). Ma\u00eetrise l'int\u00e9gration via APIs, webhooks et files d'attente, et documente la logique m\u00e9tier pour la rendre maintenable et reprenable.",
        "situation": "Tu es AI Product Builder et tu dois automatiser le traitement des demandes entrantes d'un client : \u00e0 r\u00e9ception d'un e-mail, extraire les infos cl\u00e9s, interroger un mod\u00e8le IA, \u00e9crire le r\u00e9sultat dans un CRM et notifier l'\u00e9quipe sur Slack. Tu as acc\u00e8s \u00e0 des plateformes no-code et aux APIs n\u00e9cessaires, mais le flux doit \u00eatre robuste et g\u00e9rer les cas d'\u00e9chec. Tu construis l'orchestration toi-m\u00eame.",
        "tools": "n8n, Make, Zapier, Postman, Langchain/Langgraph"
    },
    {
        "id": "8.3.1",
        "cat": "8. AI building",
        "sub": "8.3 D\u00e9ploiement, Run & Industrialisation",
        "skill": "8.3.1 D\u00e9ploiement l\u00e9ger d'un prototype",
        "description": "Rendre un prototype IA accessible et testable dans un cadre s\u00e9curis\u00e9 : mise en ligne via des plateformes de d\u00e9ploiement simples, gestion des environnements de test, des acc\u00e8s et des secrets (cl\u00e9s API). Permettre une d\u00e9mo r\u00e9elle sans tomber dans le shadow IT.",
        "junior": "Met en ligne un prototype simple via une plateforme de d\u00e9ploiement no-code/low-code (ex: Vercel, sandbox) et g\u00e9n\u00e8re une URL de test. Sait qu'il ne faut pas exposer de secrets et utilise des variables d'environnement.",
        "senior": "D\u00e9ploie des prototypes dans des environnements ma\u00eetris\u00e9s (conteneurs, services manag\u00e9s), s\u00e9curise les acc\u00e8s et les secrets, s\u00e9pare clairement test et production. Anticipe les contraintes de s\u00e9curit\u00e9 et pr\u00e9pare un d\u00e9ploiement reprenable par l'IT/DSI.",
        "situation": "Tu es AI Product Builder : ton prototype fonctionne en local mais le client veut le tester lui-m\u00eame cette semaine. Tu dois le rendre accessible via une URL, sans exposer tes cl\u00e9s API, dans un environnement s\u00e9par\u00e9 de la production et conforme aux r\u00e8gles de s\u00e9curit\u00e9. Tu n'as pas d'\u00e9quipe DevOps d\u00e9di\u00e9e pour t'aider.",
        "tools": "Vercel, Google Cloud Run, Docker, Replit"
    },
    {
        "id": "8.3.2",
        "cat": "8. AI building",
        "sub": "8.3 D\u00e9ploiement, Run & Industrialisation",
        "skill": "8.3.2 \u00c9valuation & Monitoring du prototype IA",
        "description": "Construire et instrumenter soi-m\u00eame l'\u00e9valuation et le monitoring d'un prototype IA en conditions r\u00e9elles : mettre en place les jeux de tests, les boucles de feedback, le suivi des co\u00fbts tokens, de la latence et de la qualit\u00e9, d\u00e9tecter les hallucinations et impl\u00e9menter un human-in-the-loop adapt\u00e9 au risque. Posture de build et d'exploitation \u2014 la supervision/arbitrage m\u00e9tier d'un mod\u00e8le rel\u00e8ve de 7.3.2.",
        "junior": "Met en place un jeu de tests basique et un bouton de feedback (thumbs up/down). Surveille le co\u00fbt tokens et rep\u00e8re les hallucinations manifestes.",
        "senior": "Con\u00e7oit un eval plan structur\u00e9 (cas nominaux et limites), automatise une partie de l'\u00e9valuation, suit qualit\u00e9/co\u00fbt/latence dans le temps et calibre le human-in-the-loop selon l'impact d\u00e9cisionnel du cas d'usage.",
        "situation": "Tu es AI Product Builder et ton agent IA est utilis\u00e9 en test par une \u00e9quipe pilote. Au bout de deux semaines, des r\u00e9ponses douteuses remontent, la facture API grimpe plus vite que pr\u00e9vu, et personne ne sait si la qualit\u00e9 est stable. Tu dois mettre en place une \u00e9valuation et un monitoring l\u00e9gers pour d\u00e9cider si le prototype peut passer \u00e0 l'\u00e9tape suivante.",
        "tools": "LangSmith, Helicone, Langfuse, Google Sheets"
    },
    {
        "id": "8.3.3",
        "cat": "8. AI building",
        "sub": "8.3 D\u00e9ploiement, Run & Industrialisation",
        "skill": "8.3.3 Documentation & Handover vers l'industrialisation",
        "description": "Documenter un prototype pour le rendre transmissible : architecture, d\u00e9pendances, prompts, donn\u00e9es, limites connues et risques. Pr\u00e9parer la passation vers une \u00e9quipe IT/Data/Engineering et formuler les conditions et recommandations pour le passage \u00e0 l'\u00e9chelle.",
        "junior": "R\u00e9dige un README de base d\u00e9crivant ce que fait le prototype, comment le lancer et quelles sont ses principales limites.",
        "senior": "Produit un dossier de handover complet (sch\u00e9ma d'architecture, d\u00e9pendances, prompts, donn\u00e9es, dette technique, risques, conditions d'industrialisation). Cadre la relation avec l'IT/DSI et distingue clairement preuve de valeur et produit scalable.",
        "situation": "Tu es AI Product Builder : ton prototype a convaincu, le client veut l'industrialiser et une \u00e9quipe Engineering va reprendre le sujet. Tu disposes de quelques jours avant la passation. Tu dois produire une documentation qui \u00e9vite de pr\u00e9senter le prototype comme un produit scalable, expose clairement les limites et les risques, et permette \u00e0 l'\u00e9quipe de reprendre sans repartir de z\u00e9ro.",
        "tools": "Notion, Lucidchart, GitHub"
    }
];

// ===== PM PROFILE ARCHETYPES =====
const profileRules = [
  {
    "cat": "1. Stratégie & Vision Produit",
    "title": "Le Stratège Produit",
    "desc": "Vous êtes le garant de la viabilité économique à long terme. Vous savez lire entre les lignes des tendances de marché pour identifier les opportunités de rupture (Product-Led Growth, nouveaux business models) et embarquer les équipes avec vous.",
    "mission": "Pivoter d'un modèle de vente 'on-premise' vers le SaaS, ou définir la stratégie d'internationalisation d'un produit.",
    "improve": "Approfondir la modélisation financière (P&L, LTV/CAC) et la veille technologique anticyclique.",
    "improveWhy": "Avoir une vision sans comprendre l'économie du produit mène à l'échec commercial. La stratégie permet d'arbitrer les fonctionnalités en fonction de leur ROI réel.",
    "improveMission": "Mener une analyse de la menace concurrentielle sur 3 ans et redéfinir le pricing d'une ligne de produit majeure."
  },
  {
    "cat": "2. Découverte (Discovery)",
    "title": "L'Explorateur d'Insights",
    "desc": "Votre obsession est de tuer le risque avant de toucher au code. Vous maîtrisez l'art de l'entretien ethnographique pour déceler ce que les utilisateurs ne disent pas explicitement.",
    "mission": "Lancer un nouveau module sur un marché inconnu ou redresser un produit dont l'usage stagne malgré les nouvelles features.",
    "improve": "Systématiser l'expérimentation rapide (Fake Door, Concierge MVP) pour ne pas rester bloqué en phase d'analyse pure.",
    "improveWhy": "Une Discovery trop longue ou purement théorique devient un 'Analysis Paralysis'. Savoir valider par l'expérience permet de gagner des mois de développement inutile.",
    "improveMission": "Valider la désirabilité d'une nouvelle offre via une campagne de pré-vente ou un prototype interactif testé par 20 clients 'early adopters'."
  },
  {
    "cat": "3. Conception & Livraison (Delivery)",
    "title": "L'Orfèvre du Delivery",
    "desc": "Vous transformez le backlog en une machine de guerre. Votre expertise ne s'arrête pas au ticket Jira : vous pilotez la qualité perçue, la stratégie de rollout et l'adoption post-lancement.",
    "mission": "Gérer une migration technique complexe sans interruption de service ou orchestrer un lancement mondial synchronisé.",
    "improve": "Développer une vision 'Outcomes over Outputs' : ne plus mesurer le succès au nombre de tickets fermés, mais à l'impact réel des livraisons.",
    "improveWhy": "Un delivery performant qui livre les mauvaises choses est un gaspillage industriel. La rigueur doit être mise au service de la valeur, pas seulement du calendrier.",
    "improveMission": "Mettre en place un système de 'Feature Flagging' pour un déploiement progressif et piloter la réduction de la dette technique."
  },
  {
    "cat": "4. Data Culture",
    "title": "Le Data Alchimiste",
    "desc": "Pour vous, une intuition sans donnée est juste une opinion. Vous savez transformer des tera-octets de logs en une narration limpide qui dicte la roadmap via une North Star Metric.",
    "mission": "Définir l'infrastructure de mesure d'un produit complexe ou auditer la performance du funnel de conversion pour identifier des 'quick wins'.",
    "improve": "Maîtriser le SQL pour gagner en autonomie vis-à-vis des data analysts et comprendre les biais statistiques (significativité).",
    "improveWhy": "Savoir manipuler la donnée permet d'identifier des opportunités invisibles à l'œil nu (ex: comportement spécifique d'une cohorte) et de prouver la valeur produite.",
    "improveMission": "Concevoir un dashboard de pilotage pour le CPO et identifier une corrélation entre une feature mineure et la rétention à J+30."
  },
  {
    "cat": "5. Socle Tech & Design",
    "title": "Le Product Architect",
    "desc": "Vous êtes le traducteur universel. Vous comprenez l'architecture microservices autant que les principes de divulgation progressive en UX. Vous construisez des produits scalables par design.",
    "mission": "Superviser la création d'un Design System cross-plateforme ou arbitrer un choix de base de données stratégique.",
    "improve": "Renforcer la culture du Design System et la compréhension des enjeux CI/CD (intégration et déploiement continus).",
    "improveWhy": "Un PM qui ignore les contraintes techniques crée de la frustration en dev ; un PM qui ignore le design crée de la frustration en usage. L'architecture fait le pont.",
    "improveMission": "Mener un audit d'accessibilité (RGAA) ou simplifier un parcours utilisateur complexe en réduisant la charge cognitive."
  },
  {
    "cat": "6. Product Ops",
    "title": "L'Ingénieur de l'Organisation",
    "desc": "Vous êtes le 'PM des PMs'. Vous concevez le système d'exploitation de l'équipe produit pour que l'efficacité soit une conséquence du processus, pas un effort individuel.",
    "mission": "Standardiser les outils de discovery sur 10 squads ou créer le centre de connaissance (Product Playbook) de l'entreprise.",
    "improve": "Mettre en place une gouvernance de la donnée produit et des rituels d'alignement inter-squads.",
    "improveWhy": "À l'échelle, sans Product Ops, l'organisation se fragmente. La standardisation permet de partager les apprentissages et d'éviter que chaque équipe ne réinvente la roue.",
    "improveMission": "Déployer un nouveau framework de priorisation (type RICE) uniformisé et automatiser le reporting de roadmap pour les parties prenantes."
  },
  {
    "cat": "7. Culture et Maîtrise de l'IA",
    "title": "L'AI Manager",
    "desc": "Vous ne voyez pas l'IA comme un gadget, mais comme un nouveau matériau de construction. Vous maîtrisez le cycle de vie des modèles et les boucles de rétroaction de données (flywheels).",
    "mission": "Transformer un service client manuel en une expérience augmentée par un LLM fine-tuné ou automatiser la détection de fraude.",
    "improve": "Approfondir la gestion du 'Model Drift' (dérive des modèles) et les enjeux d'éthique et de biais algorithmiques.",
    "improveWhy": "L'IA introduit une incertitude que le logiciel classique n'a pas. Comprendre le MLOps est crucial pour garantir que le produit reste performant et éthique dans le temps.",
    "improveMission": "Mettre en place une stratégie d'annotation de données 'Human-in-the-loop' pour améliorer la précision d'un modèle prédictif métier."
  },
  {
    "cat": "8. AI Building",
    "title": "Le Solo Builder",
    "desc": "Vous êtes débrouillard et savez utiliser toute la puissance des outils IA pour accélerer le processus de développement.",
    "mission": "Accélérer les cycles d'itération au sein d'une équipe innovation pour dérisquer rapidement une nouvelle idée de produit IA ou construire un prototype fonctionnel en low-code pour valider une hypothèse.",
    "improve": "Maîtriser les plateformes de prototypage no-code/low-code et comprendre les architectures agentiques pour construire des applications IA plus complexes.",
    "improveWhy": "Dans un monde où les outils de développement deviennent de plus en plus accessibles, la capacité à construire rapidement des prototypes IA devient un avantage compétitif pour valider des idées sans mobiliser des ressources techniques lourdes.",
    "improveMission": "Créer un prototype d'assistant virtuel pour les équipes internes en utilisant une plateforme no-code, et itérer rapidement en fonction des retours utilisateurs pour valider l'utilité du concept avant de mobiliser des ressources de développement."
  }
];

const comparisonProfiles = [
  {
    id: 'pm',
    label: 'Data & AI Product Manager',
    hex: '#E8B84B',
    description: "Le PM augmenté IA. Il porte la vision, le business case, la roadmap et le pilotage de la valeur d'un produit à forte composante IA.",
    scores: {
      "1. Stratégie & Vision Produit": 2.64,
      "2. Découverte (Discovery)": 2.70,
      "3. Conception & Livraison (Delivery)": 3.00,
      "4. Data Culture": 2.69,
      "5. Socle Tech & Design": 2.83,
      "6. Product Ops": 2.42,
      "7. Culture et Maîtrise de l'IA": 2.85,
      "8. AI Building": 2.17
    }
  },
  {
    id: 'builder',
    label: 'Agentic Product Builder',
    hex: '#F0654E',
    description: "Il prototype, orchestre des agents, déploie en léger et maîtrise le prompt et l'architecture agentique.",
    scores: {
      "1. Stratégie & Vision Produit": 2.14,
      "2. Découverte (Discovery)": 2.90,
      "3. Conception & Livraison (Delivery)": 2.60,
      "4. Data Culture": 2.63,
      "5. Socle Tech & Design": 3.00,
      "6. Product Ops": 1.58,
      "7. Culture et Maîtrise de l'IA": 2.92,
      "8. AI Building": 3.50
    }
  },
  {
    id: 'ops',
    label: 'AI Product Ops',
    hex: '#B08CE0',
    description: "Il standardise les process, structure l'organisation produit, coache, pilote la gouvernance et évangélise l'IA en interne.",
    scores: {
      "1. Stratégie & Vision Produit": 3.21,
      "2. Découverte (Discovery)": 2.60,
      "3. Conception & Livraison (Delivery)": 2.30,
      "4. Data Culture": 2.56,
      "5. Socle Tech & Design": 2.67,
      "6. Product Ops": 3.58,
      "7. Culture et Maîtrise de l'IA": 2.73,
      "8. AI Building": 1.58
    }
  }
];

