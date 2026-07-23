// --- CONFIGURATION ---
const CONFIG = {
    // URL to fetch skill data (Google Sheet JSON endpoint)
    DATA_SOURCE_URL: "https://docs.google.com/spreadsheets/d/1m--XVOJLco3R0rRCb5cx6KIWmuMAAvpY/gviz/tq?tqx=out:json&gid=2147291852",
    // Your Google Apps Script URL for saving results
    SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyIEkYOOkI1Ib4w4V1gHCREzhOOQ71IgewiBnQt0ZxU7Wh8WXvlIJEpENKE6rHqlKU/exec"
};

// --- 1. DATA LOADING (API) ---
async function loadSkillsFromSheet() {
    AppState.explorerData = await ApiService.fetchSkills(CONFIG.DATA_SOURCE_URL, explorerData);
    UI.updateExplorerMetrics(AppState.explorerData);
    UI.renderCategoryFilter(AppState.explorerData, AppState.currentFilter);
    renderExplorer();
}

// --- 2. NAVIGATION & UI ---
const VALID_VIEWS = ['explorer', 'profiles', 'test', 'parcours'];

function switchTab(view, pushHistory = true) {
    const homePage = document.getElementById('home-page');
    const appShell = document.getElementById('app-shell');

    if (view === 'home') {
        homePage.classList.remove('is-hidden');
        appShell.classList.add('is-hidden');
        if (pushHistory) history.pushState({ view: 'home' }, '', location.pathname);
        return;
    }

    homePage.classList.add('is-hidden');
    appShell.classList.remove('is-hidden');

    UI.setActiveTab(view);
    document.getElementById('view-explorer').classList.toggle('is-hidden', view !== 'explorer');
    document.getElementById('view-profiles').classList.toggle('is-hidden', view !== 'profiles');
    document.getElementById('view-parcours').classList.toggle('is-hidden', view !== 'parcours');
    document.getElementById('view-test').classList.toggle('is-hidden', view !== 'test');

    if (view === 'profiles') ProfilesUI.init();
    if (view === 'parcours') ParcoursUI.init();

    if (view === 'test') {
        const hasResults = Boolean(AppState.latestResults);
        document.getElementById('results-container').classList.toggle('is-hidden', !hasResults);
        document.getElementById('onboarding-screen').classList.toggle('is-hidden', hasResults || AppState.userName !== "");
        document.getElementById('assessment-container').classList.toggle('is-hidden', hasResults || AppState.userName === "");
    }

    if (pushHistory) history.pushState({ view }, '', '#' + view);
}

function handleCategoryChange(value) {
    AppState.currentFilter = value;
    renderExplorer();
}

function handleSearch(value) {
    AppState.searchQuery = value.trim().toLowerCase();
    renderExplorer();
}

// --- 3. ASSESSMENT LOGIC ---
function startAssessment() {
    const nameInput = document.getElementById('user-name-input');
    const emailInput = document.getElementById('user-email-input');

    if (nameInput.value.trim().length < 2) {
        UI.setNameError("Veuillez entrer un nom d'au moins 2 caracteres.");
        nameInput.focus();
        return;
    }
    UI.setNameError("");

    const email = emailInput.value.trim().toLowerCase();
    if (!email.endsWith('@converteo.com')) {
        setEmailError("Seuls les emails @converteo.com sont autorisés.");
        emailInput.focus();
        return;
    }
    setEmailError("");

    AppState.userName = nameInput.value.trim();
    AppState.userEmail = email;
    AppState.latestResults = null;
    document.getElementById('onboarding-screen').classList.add('is-hidden');
    document.getElementById('assessment-container').classList.remove('is-hidden');
    document.getElementById('results-container').classList.add('is-hidden');
    renderQuestion();
}

function setEmailError(message) {
    document.getElementById('user-email-error').textContent = message;
    document.getElementById('user-email-input').classList.toggle('is-error', message !== "");
}

function renderQuestion() {
    const skill = AppState.explorerData[AppState.currentStep];
    const total = AppState.explorerData.length;

    UI.updateProgress(AppState.currentStep, total);
    UI.renderQuestionCard(skill);
}

async function handleAnswer(val) {
    const skill = AppState.explorerData[AppState.currentStep];
    AppState.userRatings[skill.id] = val;
    
    if (AppState.currentStep < AppState.explorerData.length - 1) {
        AppState.currentStep++;
        renderQuestion();
    } else {
        await finishAssessment();
    }
}

function goToPreviousQuestion() {
    if (AppState.currentStep === 0) return;
    AppState.currentStep--;
    renderQuestion();
}

// --- 4. RESULTS & DATA SUBMISSION ---
async function finishAssessment() {
    document.getElementById('loading-screen').classList.remove('is-hidden');

    const finalAverages = AppState.getCalculatedResults();
    AppState.latestResults = finalAverages;

    const shareUrl = generateShareUrl();

    // Fire-and-forget: don't block the UI waiting for the Google Apps Script response
    ApiService.saveResults(AppState.userName, finalAverages, CONFIG.SCRIPT_URL, {
        shareUrl,
        email: AppState.userEmail,
        detailedSkills: AppState.explorerData.map(skill => ({
            id: skill.id,
            cat: AppState.normalizeCategoryKey(skill.cat),
            sub: skill.sub.replace(/^[\d.]+\s/, ''),
            skill: skill.skill.split(' ').slice(1).join(' '),
            score: AppState.userRatings[skill.id] || 0
        }))
    }).catch(e => console.error("Save error:", e));

    showResultsPage(finalAverages);
}

function computeProfileMatch(averages, profile) {
    const cats = Object.keys(averages);
    let coveredSum = 0, archSum = 0, metCount = 0;
    cats.forEach(cat => {
        const u = Number(averages[cat]);
        const a = profile.scores[cat] ?? 2;
        coveredSum += Math.min(u, a);
        archSum += a;
        if (u >= a - 0.05) metCount++;
    });
    return {
        matchRate: Math.round((coveredSum / archSum) * 100),
        metCount,
        total: cats.length
    };
}

function getPrioritySkills(profileId, topN = 6) {
    const pIdx = PROFILE_IDX[profileId];
    if (pIdx === undefined) return [];
    return PROFILE_SKILLS
        .map(s => {
            const expSkill = AppState.explorerData.find(e => e.id === s.id);
            return {
                id: s.id, cat: s.cat, sub: s.sub, name: s.name,
                description: expSkill?.description || '',
                userScore: Number(AppState.userRatings[s.id]) || 0,
                archTarget: s.values[pIdx],
                gap: (Number(AppState.userRatings[s.id]) || 0) - s.values[pIdx]
            };
        })
        .filter(s => s.gap < -0.05 && s.archTarget >= 2)
        .sort((a, b) => a.gap - b.gap)
        .slice(0, topN);
}

function goToProfile(key) {
    switchTab('profiles');
    setTimeout(() => ProfilesUI.openProfile(key), 80);
}

function populateComparisonSelect() {
    const select = document.getElementById('comparison-profile-select');
    if (!select) return;
    select.innerHTML = comparisonProfiles.map(p =>
        `<option value="${p.id}">${p.label}</option>`
    ).join('');
    select.value = AppState.selectedComparisonProfileId || 'pm';
}

function updateComparisonProfile(profileId) {
    AppState.selectedComparisonProfileId = profileId;
    const averages = AppState.currentAverages;
    if (!averages) return;

    const profile = comparisonProfiles.find(p => p.id === profileId) || comparisonProfiles[0];
    const labels = Object.keys(averages);
    const benchmarkData = labels.map(l => profile.scores[l] ?? 2.0);

    AppState.myRadarChart = UI.renderChart(
        labels.map(l => l.split('. ')[1] || l),
        Object.values(averages),
        benchmarkData,
        AppState.myRadarChart,
        profile.label
    );

    const skillsByCategory = {};
    AppState.explorerData.forEach(skill => {
        const cat = AppState.normalizeCategoryKey(skill.cat);
        if (!skillsByCategory[cat]) skillsByCategory[cat] = [];
        skillsByCategory[cat].push(skill);
    });
    UI.renderScoreList(averages, skillsByCategory, AppState.userRatings, profile.scores);

    const matchData = computeProfileMatch(averages, profile);
    UI.renderComparisonMatch(matchData, profile);
    UI.renderPrioritySkills(getPrioritySkills(profileId), profile);

    const descEl = document.getElementById('comparison-profile-desc');
    if (descEl) {
        const profData = PROFILE_DATA.profiles.find(p => p.key === profileId);
        const desc = profData ? profData.desc : '';
        descEl.innerHTML = desc
            ? `<p class="cmp-prof-desc-text">${desc}</p>
               <button class="button button-secondary cmp-prof-link" onclick="goToProfile('${profileId}')">
                 Voir le profil complet
                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
               </button>`
            : '';
    }
}

function showResultsPage(averages) {
    document.getElementById('onboarding-screen').classList.add('is-hidden');
    document.getElementById('assessment-container').classList.add('is-hidden');
    document.getElementById('loading-screen').classList.add('is-hidden');
    document.getElementById('results-container').classList.remove('is-hidden');
    document.getElementById('results-container').scrollIntoView({ behavior: 'smooth' });

    const isShared = AppState.isSharedView;
    const name = AppState.userName;
    document.getElementById('results-title').textContent = isShared ? `Résultats de ${name}` : 'Vos résultats';
    document.getElementById('results-copy').textContent = isShared
        ? `Profil Product Manager de ${name} — comparaison avec le benchmark Converteo.`
        : 'Découvrez votre profil de Product Manager par rapport aux profils de Converteo. Identifiez facilement vos points fortes et vos axes d\'amélioration.';
    document.getElementById('shared-view-banner').classList.toggle('is-hidden', !isShared);
    if (isShared) document.getElementById('shared-banner-text').textContent = `Vous consultez les résultats de ${name}.`;
    document.getElementById('share-btn').classList.toggle('is-hidden', isShared);
    document.getElementById('restart-btn').classList.toggle('is-hidden', isShared);

    AppState.currentAverages = averages;
    if (!AppState.selectedComparisonProfileId) AppState.selectedComparisonProfileId = 'pm';

    populateComparisonSelect();

    const activeProfile = comparisonProfiles.find(p => p.id === AppState.selectedComparisonProfileId) || comparisonProfiles[0];
    const labels = Object.keys(averages);
    const dataValues = Object.values(averages);
    const benchmarkData = labels.map(l => activeProfile.scores[l] ?? 2.0);

    // Radar Chart
    AppState.myRadarChart = UI.renderChart(
        labels.map(l => l.split('. ')[1] || l),
        dataValues,
        benchmarkData,
        AppState.myRadarChart,
        activeProfile.label
    );

    // Profile Descriptions
    const sorted = Object.entries(averages).sort((a,b) => Number(b[1]) - Number(a[1]));
    const topProfileCard = buildProfileCard(sorted[0], 'Mon profil principal');
    const secondProfileCard = buildProfileCard(sorted[1] || sorted[0], 'Mon deuxième profil');
    const lowestProfileCard = buildProfileCard(sorted[sorted.length - 1], 'Mon axe d\'amélioration');

    const skillsByCategory = {};
    AppState.explorerData.forEach(skill => {
        const cat = AppState.normalizeCategoryKey(skill.cat);
        if (!skillsByCategory[cat]) skillsByCategory[cat] = [];
        skillsByCategory[cat].push(skill);
    });

    UI.renderScoreList(averages, skillsByCategory, AppState.userRatings, activeProfile.scores);

    const matchData = computeProfileMatch(averages, activeProfile);
    UI.renderComparisonMatch(matchData, activeProfile);
    UI.renderPrioritySkills(getPrioritySkills(AppState.selectedComparisonProfileId), activeProfile);

    const descEl = document.getElementById('comparison-profile-desc');
    if (descEl) {
        const profData = PROFILE_DATA.profiles.find(p => p.key === activeProfile.id);
        const desc = profData ? profData.desc : '';
        descEl.innerHTML = desc
            ? `<p class="cmp-prof-desc-text">${desc}</p>
               <button class="button button-secondary cmp-prof-link" onclick="goToProfile('${activeProfile.id}')">
                 Voir le profil complet
                 <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
               </button>`
            : '';
    }
}

// --- 5. EXPLORER RENDERER ---
function renderExplorer() {
    const grid = document.getElementById('skills-grid');
    const query = AppState.searchQuery;

    let data = AppState.currentFilter === 'all'
        ? AppState.explorerData
        : AppState.explorerData.filter(item => item.cat === AppState.currentFilter);

    if (query) {
        data = data.filter(item =>
            item.skill.toLowerCase().includes(query) ||
            item.sub.toLowerCase().includes(query) ||
            item.cat.toLowerCase().includes(query) ||
            (item.description && item.description.toLowerCase().includes(query)) ||
            (item.tools && item.tools.toLowerCase().includes(query))
        );
    }

    if (data.length === 0) {
        const msg = query
            ? `Aucune compétence ne correspond à « ${AppState.searchQuery} ».`
            : 'Aucune compétence trouvée pour la catégorie sélectionnée.';
        grid.innerHTML = `<div class="empty-state">${msg}</div>`;
        return;
    }

    grid.innerHTML = data.map(item => `
        <button class="skill-card skill-card-flat" type="button" data-skill-id="${item.id}">
            <span class="skill-card-header">
                <span class="skill-card-id">${item.cat}</span>
                <span class="skill-card-open-btn" data-tooltip="Fiche complète" aria-label="Fiche complète">
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true"><path d="M1.5 11.5L11.5 1.5M11.5 1.5H6.5M11.5 1.5V6.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </span>
            </span>
            <div class="skill-card-body">
                <span class="skill-card-subcategory">${item.sub}</span>
                <h3 class="skill-card-title">${item.skill.split(' ').slice(1).join(' ')}</h3>
            </div>
        </button>
    `).join('');
}

function buildProfileCard(entry, label) {
    const [category, score] = entry;
    const normalizedCategory = AppState.normalizeCategoryKey(category);
    const profile = profileRules.find(item => normalizedCategory.includes(item.cat)) || profileRules[0];

    return {
        label,
        title: profile.title,
        desc: profile.desc,
        mission: profile.mission,
        improve: profile.improve,
        improveWhy: profile.improveWhy,
        improveMission: profile.improveMission,
        category: normalizedCategory,
        score,
        tone: label === 'Mon profil principal' ? 'top' : (label === 'Mon deuxième profil' ? 'second' : 'weak')
    };
}

// --- INITIALIZATION ---
function openModal(item) {
    document.getElementById('modal-id').textContent = item.id;
    document.getElementById('modal-title').textContent = item.skill.split(' ').slice(1).join(' ');
    document.getElementById('modal-category').textContent = item.cat.replace(/^\d+\.\s*/, '');
    document.getElementById('modal-sub').textContent = item.sub.replace(/^[\d.]+\s/, '');
    document.getElementById('modal-description').textContent = item.description || 'Cette compétence précise les attendus de maîtrise du niveau junior au niveau senior.';
    document.getElementById('modal-junior').textContent = item.junior;
    document.getElementById('modal-senior').textContent = item.senior;
    document.getElementById('modal-situation').textContent = item.situation;

    const toolsContainer = document.getElementById('modal-tools-tags');
    const tools = (item.tools || '').split(',').map(tool => tool.trim()).filter(Boolean);
    toolsContainer.innerHTML = '';
    if (tools.length === 0) {
        const emptyTag = document.createElement('span');
        emptyTag.className = 'tool-tag';
        emptyTag.textContent = 'Non renseigné';
        toolsContainer.appendChild(emptyTag);
    } else {
        tools.forEach(tool => {
            const tag = document.createElement('span');
            tag.className = 'tool-tag';
            tag.textContent = tool;
            toolsContainer.appendChild(tag);
        });
    }

    UI.setModalOpen(true);
}

function closeModal() { UI.setModalOpen(false); }

function openModalById(id) {
    const skill = AppState.explorerData.find(s => s.id === id);
    if (skill) openModal(skill);
}

function handleModalBackdrop(event) {
    if (event.target.id === 'modal') closeModal();
}

function toggleAccordion(id) {
    UI.toggleAccordionById(id);
}

function exportExcel() {
    if (typeof XLSX === 'undefined') { alert('Bibliothèque XLSX non chargée.'); return; }
    const wb = XLSX.utils.book_new();

    const catRows = Object.entries(AppState.latestResults).map(([cat, avg]) => ({
        'Catégorie': cat.replace(/^\d+\.\s*/, ''),
        'Score moyen': Number(Number(avg).toFixed(2)),
        'Score / 4': `${Number(avg).toFixed(2)} / 4`
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(catRows), 'Scores par catégorie');

    const skillRows = AppState.explorerData.map(skill => ({
        'ID': skill.id,
        'Catégorie': AppState.normalizeCategoryKey(skill.cat).replace(/^\d+\.\s*/, ''),
        'Sous-catégorie': skill.sub.replace(/^[\d.]+\s/, ''),
        'Compétence': skill.skill.replace(/^[\d.]+ /, ''),
        'Score (1-4)': AppState.userRatings[skill.id] || 0
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(skillRows), 'Scores par compétence');

    XLSX.writeFile(wb, `${AppState.userName || 'Assessment'}_PM_Profile.xlsx`);
}

async function copyRadarPng(btn) {
    const canvas = document.getElementById('radarChart');
    try {
        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        const orig = btn.innerHTML;
        btn.textContent = 'Copié !';
        setTimeout(() => { btn.innerHTML = orig; }, 2000);
    } catch {
        const link = document.createElement('a');
        link.download = `${AppState.userName || 'radar'}_radar.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }
}

// --- SHARE LINK ---
function generateShareUrl() {
    const payload = { n: AppState.userName, r: AppState.userRatings };
    const encoded = btoa(encodeURIComponent(JSON.stringify(payload)));
    return window.location.origin + window.location.pathname + '?share=' + encoded;
}

async function copyShareUrl(btn) {
    const url = generateShareUrl();
    try {
        await navigator.clipboard.writeText(url);
        const orig = btn.innerHTML;
        btn.textContent = 'Lien copié !';
        setTimeout(() => { btn.innerHTML = orig; }, 2500);
    } catch {
        prompt('Copiez ce lien pour partager vos résultats :', url);
    }
}

async function loadSharedResults(shareParam) {
    try {
        const payload = JSON.parse(decodeURIComponent(atob(shareParam)));
        AppState.userName = payload.n || '';
        AppState.userRatings = payload.r || {};
        AppState.isSharedView = true;
        AppState.latestResults = AppState.getCalculatedResults();
        switchTab('test', false);
        showResultsPage(AppState.latestResults);
    } catch (e) {
        console.warn('Lien de partage invalide :', e);
    }
}

function startOwnAssessment() {
    AppState.isSharedView = false;
    restartTest();
}

function restartTest() {
    AppState.currentStep = 0;
    AppState.userRatings = {};
    AppState.userName = "";
    AppState.latestResults = null;
    AppState.isSharedView = false;
    UI.setNameError("");
    document.getElementById('user-name-input').value = "";
    const cb = document.getElementById('consent-checkbox');
    if (cb) { cb.checked = false; document.getElementById('start-assessment-btn').disabled = true; }
    history.replaceState({ view: 'test' }, '', '#test');
    switchTab('test', false);
}

// Start
document.getElementById('skills-grid').addEventListener('click', e => {
    const btn = e.target.closest('[data-skill-id]');
    if (!btn) return;
    const skill = AppState.explorerData.find(s => s.id === btn.dataset.skillId);
    if (skill) openModal(skill);
});

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

window.addEventListener('popstate', e => {
    const view = e.state?.view || window.location.hash.slice(1) || 'home';
    switchTab(VALID_VIEWS.includes(view) ? view : 'home', false);
});

(async () => {
    await loadSkillsFromSheet();
    const shareParam = new URLSearchParams(window.location.search).get('share');
    if (shareParam) {
        await loadSharedResults(shareParam);
    } else {
        const initView = window.location.hash.slice(1);
        if (VALID_VIEWS.includes(initView)) switchTab(initView, false);
    }
})();