# IDAV Finals Master Guide (AKTU BCDS501 / KDS-501 · Units I–V)

> Complete end-semester exam guide for **Introduction to Data Analytics & Visualization (IDAV)** covering **all 5 Units (CO1–CO5)**, **108 fully answered questions**, **4 AKTU past papers (Jan 2023, 2023–24, Jan 2025, Jan 2026)**, **step-by-step solved numericals**, and a **dual-layer Intuitive vocabulary system**.

Built with clean HTML5, CSS3, and Vanilla JavaScript — zero external runtime dependencies, 100% offline-ready, dark-mode enabled, responsive, and print-friendly.

---

## Key Features

- **Complete 5-Unit Syllabus Coverage:** Units I–V (`unit1.html`–`unit5.html`) with chapter maps, clean offline HTML/Unicode math (zero CDN dependency), SVG diagrams, comparison tables, and direct PYQ links.
- **Dual-Layer Theory & Intuition Notes:** Every major concept and long answer pairs official AKTU terminology with an **Intuition** summary box and **Key Terms** list — toggleable via **`Notes: On/Off`** in the top bar.
- **Glossary Glossary (`glossary.html`):** 55+ core IDAV terms with clear explanations and concise definitions.
- **AKTU Past Papers Hub (`pyq.html`):** Exact Section A, B & C layouts for **BCDS501 Jan 2026**, **BCDS501 Jan 2025**, **KDS-501 Jan 2023**, and **KDS-501 2023–24 Bonus**, plus a Repeat-Trend Cheat Table and 1-click links to answers.
- **108 Exam Answers + Solved Numericals:**
  - `short-answers.html`: **44 Short Answers (2 Marks)** across Units I–V (`Q1–Q4, Q6–Q17, Q45, Q51–Q77`).
  - `long-answers.html`: **64 Long Answers (7/10 Marks)** across Units I–V (`Q5, Q18–Q44, Q46–Q50, Q78–Q108`), including exact worked numericals for **PCA (Class 1 & 2)**, **AMS 2nd Moment ($F_2$)**, **DGIM**, **Apriori (T1–T9)**, and **K-Means**.
- **Study UX:** Unified live search (`/` or `Ctrl+K`), filter chips (Unit I–V, 2M/7M, AKTU PYQs, Numericals), per-question **Mark Revised** tracker (`localStorage`), **Dark/Light Mode**, **Serif/Sans** toggle, and reading progress bar.

---

## Quick Start

Open `index.html` directly in any browser, or run a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`.

---

## Repository Structure

```
.
├── index.html          # Finals Master Portal (5-Unit hub + live 108-question search)
├── pyq.html            # AKTU Past Papers Hub (2023, 2024, 2025, 2026 + repeat trends)
├── glossary.html       # 55-term searchable subject glossary
├── unit1.html          # Unit I: Intro to Data Analytics, Big Data, Hadoop, Pig & Lifecycle
├── unit2.html          # Unit II: Regression, Bayesian, SVM, Time Series, NN, PCA & Fuzzy
├── unit3.html          # Unit III: Mining Data Streams (DSMS, Reservoir, Bloom, FM, AMS, DGIM, RTAP)
├── unit4.html          # Unit IV: Frequent Itemsets & Clustering (Apriori, PCY, K-Means, CLIQUE, CluStream)
├── unit5.html          # Unit V: Data Visualization & Human Vision (Stages, Gestalt, Captions, Nav Links)
├── short-answers.html  # 44 Two-Mark Short Answers (Units I–V)
├── long-answers.html   # 64 Seven/Ten-Mark Long Answers + Solved Numericals (Units I–V)
├── shared.js           # Navigation, global search modal, Notes/Dark/Font toggles, revision tracker
├── style.css           # Editorial Burgundy & Teal design system, Dark Mode & print CSS
├── syllabus.md         # Course syllabus breakdown
└── questions.md        # Consolidated ST-1 & AKTU 2023–2026 question bank
```
