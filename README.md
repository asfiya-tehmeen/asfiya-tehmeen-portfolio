# Asfiya Tehmeen · AI Engineer Portfolio

General AI-engineering portfolio (site name: **asfiya-tehmeen-portfolio**): LLM agents, evals and guardrails, data platforms and applied ML across fintech, marketplaces, operations and healthcare. Same design system as the healthcare portfolio (`../portfolio`, live at asfiya-healthtech-portfolio.vercel.app). Plain HTML, CSS and JavaScript, so there is no build step.

## Pages

| Page | What it is |
|---|---|
| `index.html` | Home, laid out as numbered frames: cover, about + certifications, question threads, work (tabs: AI agents, data engineering, ML & product, healthcare), concept map preview, lab notebook, dashboards, impact, work experience, domains, notes, toolkit, contact |
| `project.html?p=<slug>` | Case study for each of the 27 projects in an 8-part outline, with "Concepts in this project" chips |
| `concepts.html` | Concept map: 56 interview-ready concepts with a definition, the trade-off worth knowing, and links to the projects that use each one |
| `dashboards.html` | Power BI, Streamlit and Databricks SQL dashboards, product screens, and live PharmaDash dashboards |
| `notes.html` | Obsidian vaults read live from GitHub |

## Edit content

- **Projects, numbers, dashboards, build log:** `assets/js/data.js`. Each project has `tracks` (any of `agents`, `data`, `ml`, `health`), a `status` (`running`, `early`, `shipped`) and an optional `img` folder name under `assets/img/`.
- **Case-study write-ups:** `assets/js/casestudies.js` (8 sections per project).
- **Concepts:** `assets/js/concepts.js`. Only link a project to a concept if the concept is genuinely in its code.
- **Homepage text (about, experience, toolkit):** `index.html`. **Notes vaults:** `assets/js/notes.js`.

After changing anything in `assets/`, bump the `?v=` tag in the HTML files (`index`, `project`, `concepts`, `dashboards`, `notes`, `404`).

## Run locally

```bash
python -m http.server 8000      # then open http://localhost:8000
```

## Deploy on Vercel

Push this folder to its own GitHub repository (for example `asfiya-tehmeen-portfolio`), import it in Vercel with framework preset **Other** and no build command. Naming the Vercel project `asfiya-tehmeen-portfolio` gives the URL `asfiya-tehmeen-portfolio.vercel.app`.

## Data honesty

Every number comes from the projects' own results or the honesty-checked bullets in `rawresume.md`. Projects not yet built (Synthetic Index Integrity Auditor, FAERS) and unverified write-ups are not included. Simulated and synthetic data is labelled on every card and case study.
