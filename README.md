# Product Academy — Converteo Skills Platform

A client-side web application for Converteo Product Managers to explore skills, self-assess competencies, compare against reference profiles, and follow structured learning paths.

---

## Table of Contents

- [Overview](#overview)
- [Main Functionalities](#main-functionalities)
  - [Skills Explorer](#1-skills-explorer)
  - [Target Profiles (Profils Cibles)](#2-target-profiles-profils-cibles)
  - [Self Assessment](#3-self-assessment)
  - [Product Tracks (Parcours)](#4-product-tracks-parcours)
- [Data Sources & Connections](#data-sources--connections)
  - [Google Sheets — Skills Data](#google-sheets--skills-data)
  - [Google Apps Script — Results Submission](#google-apps-script--results-submission)
  - [Embedded Local Data (Fallback)](#embedded-local-data-fallback)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Running the App](#running-the-app)

---

## Overview

Product Academy is a single-page application (SPA) that maps all product management competencies expected at Converteo across **8 skill categories** and **3 PM archetypes**. It enables Product Managers to:

- Browse and filter the full skills catalog
- Visualize reference profiles on radar charts
- Run a self-assessment quiz and get a personalized gap analysis
- Navigate a two-cycle learning path tailored to their profile

The application is entirely **frontend-only** — no backend server, no authentication layer. Data is fetched from Google Sheets at runtime, with an embedded fallback for offline or restricted environments.

---

## Main Functionalities

### 1. Skills Explorer

A searchable, filterable catalog of **56+ product management skills** organized across 8 competency categories:

- **Search** by keyword in real time
- **Filter** by category (e.g., Data, AI, Design, Tech, Consulting…)
- **Skill cards** display: description, junior-level expectations, senior-level expectations, context situation, and recommended tools
- Each skill maps to the broader competency framework used in assessments and profiles

### 2. Target Profiles (Profils Cibles)

Visualization of the three Converteo PM archetypes:

| Archetype | Code | Description |
|---|---|---|
| **Data & AI Product Manager** | PM | Well-rounded PM carrying vision, business case, roadmap and value delivery |
| **Agentic Product Builder** | Builder | Technical builder who prototypes, orchestrates AI agents, and deploys lightweight solutions |
| **AI Product Ops** | Ops | Organization-focused role standardizing processes, coaching, and evangelizing AI culture |

Features:
- Interactive **radar chart** comparing skill levels across the 8 competency dimensions
- Profile selector to overlay and compare archetypes
- Detailed view: signature, missions, and per-category competency breakdown

### 3. Self Assessment

A guided quiz that generates a personalized skill profile:

1. User enters their name and gives GDPR consent
2. Rates themselves on all 56+ skills using a **1–4 scale**
3. Results are displayed as a **radar chart** overlaid on the chosen reference profile
4. Gap analysis highlights **priority development areas** with skill-level deltas
5. Detailed score report broken down by category

**Export & Sharing:**
- Download results as an **Excel file** (category scores + individual skill ratings)
- Download the radar chart as a **PNG image**
- Generate a **shareable read-only link** to results via URL parameters
- Results are submitted asynchronously to Google Apps Script for aggregation

### 4. Product Tracks (Parcours)

A structured two-cycle learning framework:

- **Cycle 1 — Common Foundation** (mandatory for all profiles):
  - Consulting by Converteo (Posture, Mission cadring)
  - AI Foundation (Fundamentals, Prompting, Ethics)
  - Data Foundation (Fundamentals, Quality, Analysis)
  - Design & Tech Foundation (Cloud/GCP, Architecture, Design)
  - PM Basics (PSPO 1 & 2 Certifications)

- **Cycle 2 — Specialization** (tailored per archetype):
  - Profile-specific learning with 2 majors + 1 minor
  - Multiple learning formats
  - Validation projects per specialization

---

## Data Sources & Connections

### Google Sheets — Skills Data

| Property | Value |
|---|---|
| **Type** | Read-only, public JSON export |
| **URL** | `https://docs.google.com/spreadsheets/d/1m--XVOJLco3R0rRCb5cx6KIWmuMAAvpY/gviz/tq?tqx=out:json&gid=2147291852` |
| **When** | On every page load (fetched via the Fetch API) |
| **Format** | Google Visualization Query Language JSON response, parsed client-side |

**Data structure per skill row:**

| Column | Content |
|---|---|
| ID | Unique skill identifier |
| Category | One of 8 competency categories |
| Subcategory | Finer grouping within category |
| Skill name | Display label |
| Description | What the skill covers |
| Junior level | Expected behaviors at junior level |
| Senior level | Expected behaviors at senior level |
| Situation / Context | When this skill is applied |
| Tools | Associated tools or methods |

If the fetch fails (network error, CORS issue, offline), the application falls back to the data embedded in `data.js`.

---

### Google Apps Script — Results Submission

| Property | Value |
|---|---|
| **Type** | Write-only HTTP endpoint (POST) |
| **URL** | `https://script.google.com/macros/s/AKfycbyIEkYOOkI1Ib4w4V1gHCREzhOOQ71IgewiBnQt0ZxU7Wh8WXvlIJEpENKE6rHqlKU/exec` |
| **When** | After each completed self-assessment |
| **Pattern** | Fire-and-forget — no response is awaited |

**Payload sent (JSON via POST):**

```json
{
  "name": "User name",
  "timestamp": "ISO 8601 datetime",
  "shareUrl": "https://…?results=…",
  "categoryAverages": { "Category A": 2.8, "Category B": 3.1, … },
  "skillScores": { "skill-id-1": 3, "skill-id-2": 2, … }
}
```

The Apps Script writes this payload to a connected Google Sheet for team-level aggregation and analytics. The submission is non-blocking — assessment results are displayed to the user regardless of submission success.

---

### Embedded Local Data (Fallback)

All data is also statically embedded in the JavaScript bundle for resilience:

| File | Content | Size |
|---|---|---|
| `data.js` | All 56+ skills, profile definitions, benchmark scores | 79 KB |
| `profiles.js` | Archetype details, radar chart configuration | 28 KB |
| `parcours.js` | Full learning track definitions (Cycle 1 & 2) | 11 KB |

These files are loaded synchronously at startup. If the Google Sheets fetch succeeds, the fetched data overrides the embedded data. If it fails, the embedded data is used transparently.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (single file: `index.html`) |
| Styling | CSS3 with custom properties, 88 KB (`style.css`) |
| Logic | Vanilla JavaScript ES6+ — no framework, no bundler |
| Charts | [Chart.js](https://www.chartjs.org/) (CDN) — radar chart rendering |
| Excel export | [SheetJS / XLSX.js](https://sheetjs.com/) (CDN) |
| Fonts | Google Fonts — Inter & Space Grotesk |
| Data API | Google Sheets Visualization API (gviz/tq) |
| Results API | Google Apps Script HTTP endpoint |

**No build step required.** The application runs directly from static files.

---

## Project Structure

```
skills-product-v3/
├── index.html          # Single HTML entry point — loads all modules in order
├── style.css           # All styling and design tokens
│
├── state.js            # Global application state + category alias map
├── api.js              # Google Sheets fetch + Apps Script submission
├── ui.js               # UI component rendering and modal management
├── app.js              # Main orchestration, routing, assessment flow
│
├── data.js             # Embedded skill definitions + profile benchmarks (primary data)
├── profiles.js         # Archetype profile data + radar chart logic
├── parcours.js         # Learning track (Cycle 1 & 2) definitions
│
└── skills_extracted.json   # Extracted skills reference (JSON format)
```

**Load order** (defined in `index.html`):
1. External CDN libraries (Chart.js, XLSX)
2. `state.js` → `api.js` → `ui.js`
3. `data.js` → `profiles.js` → `parcours.js`
4. `app.js` (initializes the app last)

---

## Running the App

No installation, no build step. Open `index.html` in any modern browser:

```bash
# Option 1 — direct file open
open index.html

# Option 2 — local HTTP server (avoids CORS restrictions on local files)
npx serve .
# or
python -m http.server 8080
```

> **Note:** The Google Sheets data fetch may be blocked when opening the file directly via `file://`. Use a local HTTP server for full functionality.

The app will load skills from Google Sheets on startup and fall back to the embedded data if the fetch fails.
