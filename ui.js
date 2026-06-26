// ui.js
const UI = {
    setActiveTab(view) {
        document.getElementById('nav-explorer').classList.toggle('is-active', view === 'explorer');
        document.getElementById('nav-test').classList.toggle('is-active', view === 'test');
    },

    updateExplorerMetrics(data) {
        const categories = new Set(data.map(item => item.cat));
        const subCategories = new Set(data.map(item => item.sub));

        document.getElementById('metric-skills').textContent = data.length;
        document.getElementById('metric-domains').textContent = categories.size;
        const subEl = document.getElementById('metric-subdomains');
        if (subEl) subEl.textContent = subCategories.size;
    },

    renderCategoryFilter(data, currentFilter) {
        const select = document.getElementById('category-filter');
        const categories = [...new Set(data.map(item => item.cat))].sort((a, b) => a.localeCompare(b));

        select.innerHTML = [
            '<option value="all">Toutes les catégories</option>',
            ...categories.map(category => `<option value="${category}">${category}</option>`)
        ].join('');

        select.value = currentFilter;
    },

    setNameError(message) {
        const input = document.getElementById('user-name-input');
        const error = document.getElementById('user-name-error');
        error.textContent = message;
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
        input.classList.toggle('is-error', Boolean(message));
    },

    // Updates the progress bar
    updateProgress(current, total) {
        const percent = Math.round((current / total) * 100);
        document.getElementById('progress-bar').style.width = percent + "%";
        document.getElementById('progress-text').textContent = `Competence ${current + 1} / ${total}`;
        document.getElementById('assessment-back-button').disabled = current === 0;
    },

    // Renders a single question card
    renderQuestionCard(skill) {
        document.getElementById('q-category').textContent = skill.cat;
        document.getElementById('q-sub').textContent = skill.sub;
        document.getElementById('q-title').textContent = skill.skill.split(' ').slice(1).join(' ');
        document.getElementById('q-description').textContent = skill.description || '';
        document.getElementById('q-tools').textContent = skill.tools;
        document.getElementById('q-situation').textContent = skill.situation;
    },

    renderScoreList(averages, skillsByCategory, userRatings, benchmarks) {
        const container = document.getElementById('results-score-list');
        const entries = Object.entries(averages).sort((a, b) => {
            const bRef = benchmarks?.[b[0]] ?? Number(b[1]);
            const aRef = benchmarks?.[a[0]] ?? Number(a[1]);
            return bRef - aRef;
        });
        const chevronSvg = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 5l4 4 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        const checkSvg = `<svg class="score-check-icon" width="13" height="13" viewBox="0 0 13 13" fill="none" aria-label="Objectif atteint"><circle cx="6.5" cy="6.5" r="6" stroke="currentColor" stroke-width="1.3"/><path d="M3.5 6.5L5.5 8.5L9.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

        container.innerHTML = entries.map(([label, value], index) => {
            const score = Number(value);
            const shortLabel = label.replace(/^\d+\.\s*/, '');
            const rowDelay = index * 65;
            const barDelay = rowDelay + 180;

            const benchScore = benchmarks?.[label] ?? null;

            // Percentage vs archetype when benchmark available
            const pct = benchScore !== null
                ? Math.min(100, Math.round((score / benchScore) * 100))
                : null;
            const width = pct !== null ? pct : Math.max(4, Math.min(100, (score / 4) * 100));

            // Delta-based tier when benchmark is available, absolute otherwise
            let tier;
            if (pct !== null) {
                if (pct >= 100)      tier = 'rel-great';
                else if (pct >= 90)  tier = 'rel-good';
                else if (pct >= 75)  tier = 'rel-neutral';
                else if (pct >= 55)  tier = 'rel-below';
                else                 tier = 'rel-bad';
            } else {
                tier = score >= 3.5 ? 'top' : score >= 2.5 ? 'high' : score >= 1.5 ? 'mid' : 'low';
            }

            const meetsAverage = pct !== null && pct >= 100;
            const benchMark = '';

            const skills = skillsByCategory?.[label] ?? [];
            const arrowIcon = `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
            const skillRows = skills.map(skill => {
                const rating = Number(userRatings?.[skill.id]) || 0;
                const skillName = skill.skill.replace(/^[\d.]+ /, '');
                const subName = skill.sub.replace(/^[\d.]+ /, '');
                const dots = [1, 2, 3, 4].map(d =>
                    `<span class="rating-dot${d <= rating ? ` is-filled tier-${tier}` : ''}"></span>`
                ).join('');
                return `<div class="skill-detail-row" onclick="openModalById('${skill.id}')">
                    <span class="skill-detail-name">${skillName}</span>
                    <span class="skill-detail-sub">${subName}</span>
                    <div class="skill-detail-dots">${dots}</div>
                    <span class="skill-detail-arrow">${arrowIcon}</span>
                </div>`;
            }).join('');

            return `<div class="score-row" style="animation-delay:${rowDelay}ms">
                <button class="score-row-trigger" aria-expanded="false" onclick="UI.toggleScoreDetail(this)">
                    <div class="score-header">
                        <span class="score-name">${shortLabel}</span>
                        <div class="score-header-right">
                            ${meetsAverage ? checkSvg : ''}
                            <span class="score-badge score-badge--${tier}">${pct !== null ? `${pct}%` : `${score.toFixed(2)}<span class="score-denom"> / 4</span>`}</span>
                            <span class="score-chevron">${chevronSvg}</span>
                        </div>
                    </div>
                    <div class="score-bar-wrap">
                        <div class="score-bar"><div class="score-bar-fill score-bar-fill--${tier}" style="--tw:${width}%;animation-delay:${barDelay}ms"></div></div>
                        ${benchMark}
                    </div>
                </button>
                <div class="score-detail"><div class="skill-detail-list">${skillRows}</div></div>
            </div>`;
        }).join('');
    },

    toggleScoreDetail(trigger) {
        const detail = trigger.closest('.score-row').querySelector('.score-detail');
        const isOpen = detail.classList.contains('is-open');
        detail.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
        trigger.querySelector('.score-chevron').classList.toggle('is-rotated', !isOpen);
    },

    renderProfileSummary(cards) {
        const container = document.getElementById('profile-summary-grid');
        if (!container) return;
        container.innerHTML = cards.map(card => {
            const score = Number(card.score);
            const shortCat = card.category.replace(/^\d+\.\s*/, '');
            const scorePill = `<span class="profile-score-pill">${score.toFixed(2)} / 4</span>`;

            if (card.tone !== 'weak') {
                return `
                <article class="profile-summary-card profile-summary-card-${card.tone}">
                    <div class="profile-summary-head">
                        <span class="pill">${card.label} : ${card.title}</span>
                        ${scorePill}
                    </div>
                    <p class="profile-category-tag">${shortCat}</p>
                    <p class="result-lead">${card.desc}</p>
                    <div class="inline-card"><strong>Mission :</strong> ${card.mission}</div>
                </article>`;
            } else {
                return `
                <article class="profile-summary-card profile-summary-card-weak">
                    <div class="profile-summary-head">
                        <span class="pill">${card.label} : ${shortCat}</span>
                        ${scorePill}
                    </div>
                    <div class="improvement-section">
                        <h4 class="improvement-title">Comment progresser</h4>
                        <p class="improvement-text"><strong>Domaine :</strong> ${card.improve}</p>
                        <p class="improvement-text"><strong>Pourquoi :</strong> ${card.improveWhy}</p>
                    </div>
                    <div class="mission-box">
                        <h4 class="mission-title">Exemple de mission pour progresser</h4>
                        <p class="mission-text">${card.improveMission}</p>
                    </div>
                </article>`;
            }
        }).join('');
    },

    renderComparisonMatch(matchData, profile) {
        const container = document.getElementById('comparison-match-header');
        if (!container) return;
        const { matchRate, metCount, total } = matchData;
        const hex = profile.hex || '#6366f1';
        const tier = matchRate >= 85 ? 'Excellent' : matchRate >= 70 ? 'Bon niveau' : matchRate >= 50 ? 'En progression' : 'À développer';
        container.innerHTML = `
            <div class="cmp-match" style="--cmp-color:${hex}">
                <div class="cmp-match-left">
                    <span class="cmp-pct">${matchRate}%</span>
                    <span class="cmp-tier">${tier}</span>
                </div>
                <div class="cmp-match-right">
                    <div class="cmp-bar-wrap">
                        <div class="cmp-bar-fill" style="width:${matchRate}%"></div>
                    </div>
                    <div class="cmp-stats">
                        <span class="cmp-stats-met">${metCount}/${total} catégories atteintes</span>
                        <span class="cmp-stats-gap">${total - metCount} à renforcer</span>
                    </div>
                </div>
            </div>`;
    },

    renderPrioritySkills(skills, profile) {
        const container = document.getElementById('comparison-analysis-panel');
        if (!container) return;
        const hex = profile.hex || '#6366f1';
        const catNames = ['Stratégie & Vision', 'Discovery', 'Delivery', 'Donnée', 'Technique & Design', 'Product Ops', 'Maîtrise IA', 'AI Building'];

        if (!skills.length) {
            container.innerHTML = `<div class="priority-empty">Vous atteignez ou dépassez les cibles de ce profil sur toutes les compétences évaluées. Bravo !</div>`;
            return;
        }

        const cards = skills.map(s => {
            const catName = catNames[s.cat] || '';
            const gapStr = s.gap.toFixed(1);
            const userDots = [1,2,3,4].map(d =>
                `<span class="pdot${d <= Math.round(s.userScore) ? ' pdot-user' : ''}"></span>`
            ).join('');
            const archDots = [1,2,3,4].map(d =>
                `<span class="pdot${d <= Math.round(s.archTarget) ? ' pdot-arch' : ''}"></span>`
            ).join('');
            return `<div class="priority-skill-card" style="--cmp-color:${hex}">
                <div class="psc-meta">
                    <span class="psc-cat">${catName}</span>
                    <span class="psc-gap">${gapStr}</span>
                </div>
                <div class="psc-name">${s.name}</div>
                <div class="psc-sub">${s.sub}</div>
                ${s.description ? `<p class="psc-desc">${s.description}</p>` : ''}
                <div class="psc-scores">
                    <div class="psc-score-row">
                        <span class="psc-score-lbl">Vous</span>
                        <div class="psc-dots">${userDots}</div>
                        <span class="psc-score-val">${s.userScore}</span>
                    </div>
                    <div class="psc-score-row">
                        <span class="psc-score-lbl">Cible</span>
                        <div class="psc-dots">${archDots}</div>
                        <span class="psc-score-val">${s.archTarget}</span>
                    </div>
                </div>
            </div>`;
        }).join('');

        container.innerHTML = `
            <div class="priority-section" style="--cmp-color:${hex}">
                <div class="priority-header">
                    <h3 class="priority-title">Compétences prioritaires à développer</h3>
                    <p class="priority-subtitle">Pour se rapprocher du profil <strong>${profile.label}</strong> — top ${skills.length} écarts les plus importants</p>
                </div>
                <div class="priority-grid">${cards}</div>
            </div>`;
    },

    toggleAccordionById(id) {
        const button = document.getElementById(`accordion-header-${id}`);
        const panel = document.getElementById(`accordion-panel-${id}`);
        if (!button || !panel) return;

        const expanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        panel.classList.toggle('is-hidden', expanded);
    },

    setModalOpen(isOpen) {
        document.getElementById('modal').classList.toggle('is-hidden', !isOpen);
    },

    // Renders the Radar Chart (Logic moved from your old showResults)
    renderChart(labels, userValues, benchmarkValues, existingChart = null, benchmarkLabel = 'Référence') {
        const ctx = document.getElementById('radarChart').getContext('2d');
        if (existingChart) existingChart.destroy();
        
        // Split long labels into two lines
        const processedLabels = labels.map(label => {
            if (label.length > 12) {
                const words = label.split(' ');
                const firstLine = words.slice(0, Math.ceil(words.length / 2)).join(' ');
                const secondLine = words.slice(Math.ceil(words.length / 2)).join(' ');
                return [firstLine, secondLine];
            }
            return label;
        });
        
        return new Chart(ctx, {
            type: 'radar',
            data: {
                labels: processedLabels,
                datasets: [
                    {
                        label: 'Vous',
                        data: userValues,
                        borderColor: '#2D2B6B',
                        backgroundColor: 'rgba(45, 43, 107, 0.13)',
                        pointBackgroundColor: '#2D2B6B',
                        pointBorderColor: '#ffffff',
                        pointHoverBackgroundColor: '#00B2B2'
                    },
                    {
                        label: benchmarkLabel,
                        data: benchmarkValues,
                        borderColor: '#94a3b8',
                        backgroundColor: 'rgba(148, 163, 184, 0.08)',
                        borderDash: [6, 6],
                        pointBackgroundColor: '#94a3b8'
                    }
                ]
            },
            options: {
                plugins: {
                    legend: {
                        labels: {
                            boxWidth: 12,
                            color: '#52525b',
                            font: { family: 'Inter', size: 12, weight: '600' }
                        }
                    }
                },
                scales: {
                    r: {
                        min: 0,
                        max: 4,
                        ticks: {
                            stepSize: 1,
                            backdropColor: 'transparent',
                            color: '#71717a'
                        },
                        grid: { color: '#e4e4e7' },
                        angleLines: { color: '#e4e4e7' },
                        pointLabels: {
                            color: '#09090b',
                            font: { family: 'Inter', size: 11, weight: '600' },
                            padding: 12
                        }
                    }
                }
            }
        });
    }
};