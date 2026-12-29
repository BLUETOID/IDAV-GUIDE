/* IDAV Finals Guide (BCDS501 / KDS-501) — Shared Navigation, Search, Intuition Toggle & Revision Tracker */
(function () {
    'use strict';

    var readingKey = 'idav-reading-sans';
    var themeKey = 'idav-theme-dark';
    var simpleKey = 'idav-hide-simple';
    var revisedKey = 'idav-revised-qs';

    var unitRoman = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V' };

    var questionsData = [
        /* Existing ST-1 Questions (Q1–Q50) with AKTU PYQ Year Tags */
        { id: 'q1', num: 1, unit: 1, marks: 2, years: ['2026'], text: 'Define data analytics and its importance in decision making.', page: 'short-answers.html' },
        { id: 'q2', num: 2, unit: 1, marks: 2, years: ['2023', '2024'], text: 'List any 5 Data Visualization tools and libraries.', page: 'short-answers.html' },
        { id: 'q3', num: 3, unit: 1, marks: 2, years: [], text: 'List key roles required for successful analytic projects.', page: 'short-answers.html' },
        { id: 'q4', num: 4, unit: 1, marks: 2, years: ['2023', '2024'], text: 'Describe the role and features of a Big Data platform in data analytics.', page: 'short-answers.html' },
        { id: 'q5', num: 5, unit: 1, marks: 7, years: ['2023', '2026'], text: 'Describe the major phases of Data Analytics Lifecycle with neat diagram and example.', page: 'long-answers.html' },
        { id: 'q6', num: 6, unit: 1, marks: 2, years: ['2023', '2024'], text: 'Explain why Data Analytics is needed in modern organizations.', page: 'short-answers.html' },
        { id: 'q7', num: 7, unit: 1, marks: 2, years: [], text: 'List any 4 sources of data used in data analytics.', page: 'short-answers.html' },
        { id: 'q8', num: 8, unit: 2, marks: 2, years: [], text: 'Write short notes on Fuzzy Logic.', page: 'short-answers.html' },
        { id: 'q9', num: 9, unit: 2, marks: 2, years: [], text: 'Explain multivariate analysis, and why it is important in data analysis.', page: 'short-answers.html' },
        { id: 'q10', num: 10, unit: 2, marks: 2, years: [], text: 'Define Competitive learning in Neural Networks.', page: 'short-answers.html' },
        { id: 'q11', num: 11, unit: 2, marks: 2, years: [], text: 'Explain Principal Component Analysis (PCA).', page: 'short-answers.html' },
        { id: 'q12', num: 12, unit: 2, marks: 2, years: [], text: 'Explain how Time Series Analysis can be used for analyzing time-dependent data.', page: 'short-answers.html' },
        { id: 'q13', num: 13, unit: 2, marks: 2, years: [], text: 'Explain Rule Induction? Give one example of a rule generated from data.', page: 'short-answers.html' },
        { id: 'q14', num: 14, unit: 2, marks: 2, years: [], text: 'How can a Kernel function be applied in SVM to classify non-linearly separable data.', page: 'short-answers.html' },
        { id: 'q15', num: 15, unit: 2, marks: 2, years: [], text: 'Explain Stochastic Search? Mention one application in data analysis.', page: 'short-answers.html' },
        { id: 'q16', num: 16, unit: 2, marks: 2, years: [], text: 'Explain Bayesian Networks? State their main components.', page: 'short-answers.html' },
        { id: 'q17', num: 17, unit: 2, marks: 2, years: ['2023', '2026'], text: 'Define Regression Analysis, list its types, and mention two applications.', page: 'short-answers.html' },
        { id: 'q18', num: 18, unit: 1, marks: 7, years: ['2026'], text: 'Explain the need and role of data analytics in modern organizations and how it evolved.', page: 'long-answers.html' },
        { id: 'q19', num: 19, unit: 1, marks: 7, years: [], text: 'Compare and contrast analysis and reporting in the context of data analytics.', page: 'long-answers.html' },
        { id: 'q20', num: 20, unit: 2, marks: 7, years: [], text: 'Explain Principal Component Analysis (PCA) and discuss its main steps with a simple example.', page: 'long-answers.html' },
        { id: 'q21', num: 21, unit: 1, marks: 7, years: [], text: 'Illustrate five differences between supervised and unsupervised learning with examples.', page: 'long-answers.html' },
        { id: 'q22', num: 22, unit: 2, marks: 7, years: ['2026'], text: 'Explain the regression models used in data analysis, their limitations, and applications.', page: 'long-answers.html' },
        { id: 'q23', num: 23, unit: 1, marks: 7, years: [], text: 'Discuss the evolution of analytic scalability from traditional to real-time and predictive analytics.', page: 'long-answers.html' },
        { id: 'q24', num: 24, unit: 1, marks: 7, years: ['2023', '2026'], text: 'Differentiate between structured, semi-structured, and unstructured data with examples.', page: 'long-answers.html' },
        { id: 'q25', num: 25, unit: 2, marks: 7, years: ['2023', '2026'], text: 'Explain Bayesian modeling and Bayesian networks in detail with an example.', page: 'long-answers.html' },
        { id: 'q26', num: 26, unit: 2, marks: 7, years: [], text: 'Explain Linear systems analysis and nonlinear dynamics in time series analysis.', page: 'long-answers.html' },
        { id: 'q27', num: 27, unit: 2, marks: 7, years: [], text: 'Explain regression modeling and how multivariate regression extends it with examples.', page: 'long-answers.html' },
        { id: 'q28', num: 28, unit: 2, marks: 7, years: [], text: 'Evaluate the suitability of SVM and Neural Networks for data classification.', page: 'long-answers.html' },
        { id: 'q29', num: 29, unit: 2, marks: 7, years: [], text: 'Explain Kernel Methods and list the commonly used Kernel functions in SVM.', page: 'long-answers.html' },
        { id: 'q30', num: 30, unit: 2, marks: 7, years: ['2025'], text: 'Explain the concept of Rule Induction in data mining and how it derives meaningful patterns.', page: 'long-answers.html' },
        { id: 'q31', num: 31, unit: 2, marks: 7, years: [], text: 'Define Neural Networks. List their major components and applications.', page: 'long-answers.html' },
        { id: 'q32', num: 32, unit: 2, marks: 7, years: [], text: 'Define Univariate Analysis and Multivariate Analysis with their major characteristics.', page: 'long-answers.html' },
        { id: 'q33', num: 33, unit: 2, marks: 7, years: [], text: 'Design an integrated data analysis approach for multi-variable time-dependent datasets.', page: 'long-answers.html' },
        { id: 'q34', num: 34, unit: 1, marks: 7, years: ['2026'], text: 'Explain sources, nature, characteristics, and classification of data with examples.', page: 'long-answers.html' },
        { id: 'q35', num: 35, unit: 1, marks: 7, years: [], text: 'Compare analysis and reporting; how does predictive analytics provide more value?', page: 'long-answers.html' },
        { id: 'q36', num: 36, unit: 1, marks: 7, years: ['2023', '2025'], text: 'Describe Big Data characteristics (5Vs), modern tools, and why advanced platforms are needed.', page: 'long-answers.html' },
        { id: 'q37', num: 37, unit: 1, marks: 7, years: [], text: 'Discuss challenges of managing Big Data and how Volume, Velocity, Variety, Veracity impact analysis.', page: 'long-answers.html' },
        { id: 'q38', num: 38, unit: 1, marks: 7, years: ['2023', '2026'], text: 'Explain the 6 phases of the Data Analytics Lifecycle in detail.', page: 'long-answers.html' },
        { id: 'q39', num: 39, unit: 2, marks: 7, years: [], text: 'Explain SVM and Kernel methods; compare linear vs nonlinear kernels.', page: 'long-answers.html' },
        { id: 'q40', num: 40, unit: 2, marks: 7, years: [], text: 'Explain Neural Networks: learning, generalization, and competitive learning.', page: 'long-answers.html' },
        { id: 'q41', num: 41, unit: 1, marks: 7, years: [], text: 'Analyse Hadoop architecture (HDFS, YARN, MapReduce) with diagram.', page: 'long-answers.html' },
        { id: 'q42', num: 42, unit: 1, marks: 7, years: [], text: 'Explain real-world applications of data analytics across industries.', page: 'long-answers.html' },
        { id: 'q43', num: 43, unit: 1, marks: 7, years: [], text: 'Apply the analytics process and tools to transform multi-source raw sales data into insights.', page: 'long-answers.html' },
        { id: 'q44', num: 44, unit: 1, marks: 7, years: [], text: 'Why is Discovery crucial? Explain Communicating Results & Operationalization.', page: 'long-answers.html' },
        { id: 'q45', num: 45, unit: 2, marks: 2, years: ['2025'], text: 'Differentiate between stochastic search methods and deterministic optimization techniques (with use cases).', page: 'short-answers.html' },
        { id: 'q46', num: 46, unit: 2, marks: 7, years: [], text: 'Explain learning and generalization in neural networks, overfitting, and underfitting.', page: 'long-answers.html' },
        { id: 'q47', num: 47, unit: 2, marks: 7, years: [], text: 'Discuss the relationship between PCA and Neural Networks (Autoencoders & GHA).', page: 'long-answers.html' },
        { id: 'q48', num: 48, unit: 2, marks: 7, years: [], text: 'Explain Fuzzy Inference System (FIS) components and step-by-step Mamdani working.', page: 'long-answers.html' },
        { id: 'q49', num: 49, unit: 2, marks: 7, years: [], text: 'Extract fuzzy models from data & compare conventional vs fuzzy decision trees.', page: 'long-answers.html' },
        { id: 'q50', num: 50, unit: 2, marks: 7, years: [], text: 'Discuss Supervised, Unsupervised (Competitive), and Reinforcement learning in NNs.', page: 'long-answers.html' },

        /* NEW Finals Short Answers (Q51–Q77) — Units I–V & AKTU PYQs */
        { id: 'q51', num: 51, unit: 1, marks: 2, years: ['2025'], text: 'What are the challenges and solutions associated with scaling analytics in modern organizations?', page: 'short-answers.html' },
        { id: 'q52', num: 52, unit: 1, marks: 2, years: ['2025'], text: 'How do modern tools bridge the gap between analysis and reporting?', page: 'short-answers.html' },
        { id: 'q53', num: 53, unit: 1, marks: 2, years: ['2023'], text: 'Define sharding and database shard.', page: 'short-answers.html' },
        { id: 'q54', num: 54, unit: 1, marks: 2, years: ['2024'], text: 'Differentiate between Apache Pig and SQL.', page: 'short-answers.html' },
        { id: 'q55', num: 55, unit: 2, marks: 2, years: ['2025'], text: 'Compare and contrast Bayesian modeling with neural networks in terms of their applications.', page: 'short-answers.html' },
        { id: 'q56', num: 56, unit: 2, marks: 2, years: ['2025'], text: 'How do linear and nonlinear dynamics influence the accuracy of predictions?', page: 'short-answers.html' },
        { id: 'q57', num: 57, unit: 2, marks: 2, years: ['2023'], text: 'What are the components of a time series?', page: 'short-answers.html' },
        { id: 'q58', num: 58, unit: 2, marks: 2, years: ['2024'], text: 'What is a Decision Tree?', page: 'short-answers.html' },
        { id: 'q59', num: 59, unit: 2, marks: 2, years: ['2024'], text: 'What do you mean by Learning Rate in neural networks?', page: 'short-answers.html' },
        { id: 'q60', num: 60, unit: 3, marks: 2, years: ['2026'], text: 'Define data streams with one real-time example.', page: 'short-answers.html' },
        { id: 'q61', num: 61, unit: 3, marks: 2, years: ['2024'], text: 'What is real-time analysis?', page: 'short-answers.html' },
        { id: 'q62', num: 62, unit: 3, marks: 2, years: ['2023', '2024'], text: 'What is sentiment analysis?', page: 'short-answers.html' },
        { id: 'q63', num: 63, unit: 3, marks: 2, years: ['2025'], text: 'Analyze the challenges of real-time sentiment analysis.', page: 'short-answers.html' },
        { id: 'q64', num: 64, unit: 3, marks: 2, years: ['2023'], text: 'What are the problems in the Flajolet-Martin (FM) algorithm?', page: 'short-answers.html' },
        { id: 'q65', num: 65, unit: 3, marks: 2, years: ['2024'], text: 'Define a stream data model and a decaying window.', page: 'short-answers.html' },
        { id: 'q66', num: 66, unit: 4, marks: 2, years: ['2023'], text: 'What is Market Basket Analysis?', page: 'short-answers.html' },
        { id: 'q67', num: 67, unit: 4, marks: 2, years: ['2026'], text: 'What is frequent itemset mining?', page: 'short-answers.html' },
        { id: 'q68', num: 68, unit: 4, marks: 2, years: ['2023'], text: 'Explain the hierarchical method of clustering.', page: 'short-answers.html' },
        { id: 'q69', num: 69, unit: 4, marks: 2, years: ['2024'], text: 'List various methods/types of clustering.', page: 'short-answers.html' },
        { id: 'q70', num: 70, unit: 4, marks: 2, years: ['2025'], text: 'How do methods like CLIQUE and ProCLUS overcome traditional clustering limitations?', page: 'short-answers.html' },
        { id: 'q71', num: 71, unit: 4, marks: 2, years: [], text: 'State the Apriori property (anti-monotonicity principle).', page: 'short-answers.html' },
        { id: 'q72', num: 72, unit: 5, marks: 2, years: ['2026'], text: 'State two principles of human vision used in data visualization.', page: 'short-answers.html' },
        { id: 'q73', num: 73, unit: 5, marks: 2, years: ['2025'], text: 'What are the trade-offs between static and dynamic visualizations?', page: 'short-answers.html' },
        { id: 'q74', num: 74, unit: 5, marks: 2, years: [], text: 'What is pre-attentive processing in visual perception?', page: 'short-answers.html' },
        { id: 'q75', num: 75, unit: 5, marks: 2, years: [], text: 'What is Tufte\'s Lie Factor in data visualization?', page: 'short-answers.html' },
        { id: 'q76', num: 76, unit: 5, marks: 2, years: [], text: 'Differentiate between visual objects and data objects.', page: 'short-answers.html' },
        { id: 'q77', num: 77, unit: 5, marks: 2, years: ['2026'], text: 'List the stages of data visualization in brief.', page: 'short-answers.html' },

        /* NEW Finals Long Answers (Q78–Q108) — Units I–V, AKTU PYQs & Solved Numericals */
        { id: 'q78', num: 78, unit: 1, marks: 7, years: ['2023'], text: 'Define HDFS. Discuss the HDFS architecture and HDFS commands in brief.', page: 'long-answers.html' },
        { id: 'q79', num: 79, unit: 1, marks: 7, years: ['2023'], text: 'Differentiate between MapReduce and Apache Pig.', page: 'long-answers.html' },
        { id: 'q80', num: 80, unit: 1, marks: 7, years: ['2025'], text: 'How has the need for data analytics evolved with IoT and real-time systems? Provide examples.', page: 'long-answers.html' },
        { id: 'q81', num: 81, unit: 1, marks: 7, years: ['2025'], text: 'Define analytic lifecycle and explain how stakeholder roles vary across its phases.', page: 'long-answers.html' },
        { id: 'q82', num: 82, unit: 2, marks: 7, years: ['2023'], isNumerical: true, text: '[NUMERICAL] Describe PCA algorithm and compute the principal component on Class 1 (X=2,3,4; Y=1,5,3) & Class 2 (X=5,6,7; Y=6,7,8).', page: 'long-answers.html' },
        { id: 'q83', num: 83, unit: 2, marks: 7, years: ['2023'], text: 'Describe the grid-based fuzzy model in detail.', page: 'long-answers.html' },
        { id: 'q84', num: 84, unit: 2, marks: 7, years: ['2025'], text: 'Critically analyze challenges of multivariate analysis in high-dimensional datasets and their solutions.', page: 'long-answers.html' },
        { id: 'q85', num: 85, unit: 2, marks: 7, years: ['2026'], text: 'Compare regression modeling and Bayesian modeling; discuss regression limitations.', page: 'long-answers.html' },
        { id: 'q86', num: 86, unit: 3, marks: 7, years: ['2023', '2026'], text: 'Describe the stream data model and architecture of a Data Stream Management System (DSMS) with a neat diagram.', page: 'long-answers.html' },
        { id: 'q87', num: 87, unit: 3, marks: 7, years: ['2026'], text: 'Explain sampling (Reservoir Sampling) and filtering (Bloom Filters) techniques in data streams.', page: 'long-answers.html' },
        { id: 'q88', num: 88, unit: 3, marks: 7, years: ['2023'], isNumerical: true, text: '[NUMERICAL] Explain Alon-Matias-Szegedy (AMS) algorithm for second moments on {a,b,c,b,d,a,c,d,a,b,d,c,a,a,b}.', page: 'long-answers.html' },
        { id: 'q89', num: 89, unit: 3, marks: 7, years: ['2023'], isNumerical: true, text: 'Explain the DGIM algorithm for counting oneness (1s) in a window with a worked example.', page: 'long-answers.html' },
        { id: 'q90', num: 90, unit: 3, marks: 7, years: ['2025'], text: 'Describe decaying windows in stream analytics and how they manage memory and compute resources.', page: 'long-answers.html' },
        { id: 'q91', num: 91, unit: 3, marks: 7, years: ['2025'], text: 'Discuss the role of Real-Time Analytics Platforms (RTAP) in modern enterprises with a case study.', page: 'long-answers.html' },
        { id: 'q92', num: 92, unit: 3, marks: 7, years: ['2025'], text: 'Describe steps to build a real-time stock market prediction system using stream analytics and key considerations.', page: 'long-answers.html' },
        { id: 'q93', num: 93, unit: 3, marks: 7, years: ['2026'], text: 'Analyze challenges in mining high-speed data streams.', page: 'long-answers.html' },
        { id: 'q94', num: 94, unit: 4, marks: 7, years: ['2023', '2026'], isNumerical: true, text: '[NUMERICAL] Find frequent itemsets and association rules using Apriori on T1–T9 (Min Support=2, Min Confidence=50%).', page: 'long-answers.html' },
        { id: 'q95', num: 95, unit: 4, marks: 7, years: ['2023'], text: 'Explain Market Basket Analysis with a real-world example (Support, Confidence, Lift).', page: 'long-answers.html' },
        { id: 'q96', num: 96, unit: 4, marks: 7, years: ['2023', '2026'], isNumerical: true, text: '[NUMERICAL] Explain K-Means clustering, its partitioning algorithm, and analyze its working with a worked example.', page: 'long-answers.html' },
        { id: 'q97', num: 97, unit: 4, marks: 7, years: ['2025', '2026'], text: 'Compare Hierarchical clustering and K-Means clustering; explain clustering techniques in data mining.', page: 'long-answers.html' },
        { id: 'q98', num: 98, unit: 4, marks: 7, years: ['2024', '2025'], text: 'Explain high-dimensional clustering using CLIQUE and ProCLUS algorithms.', page: 'long-answers.html' },
        { id: 'q99', num: 99, unit: 4, marks: 7, years: ['2025'], text: 'What is parallelism in clustering algorithms? How does it improve performance on large datasets?', page: 'long-answers.html' },
        { id: 'q100', num: 100, unit: 4, marks: 7, years: ['2025'], text: 'How is clustering applied to streaming data (CluStream)? Discuss modifications to traditional clustering.', page: 'long-answers.html' },
        { id: 'q101', num: 101, unit: 4, marks: 7, years: [], text: 'Explain main-memory frequent itemset algorithms (PCY, SON, Toivonen, Lossy Counting) and BFR/CURE.', page: 'long-answers.html' },
        { id: 'q102', num: 102, unit: 5, marks: 7, years: ['2026'], text: 'Explain the stages of data visualization and the Visualization Reference Model pipeline.', page: 'long-answers.html' },
        { id: 'q103', num: 103, unit: 5, marks: 7, years: ['2023'], text: 'Discuss various classifications of data visualization techniques with examples.', page: 'long-answers.html' },
        { id: 'q104', num: 104, unit: 5, marks: 7, years: ['2026'], text: 'Explain the challenges involved in effective data visualization.', page: 'long-answers.html' },
        { id: 'q105', num: 105, unit: 5, marks: 7, years: ['2025', '2026'], text: 'Explain the role of human vision in visualization design and evaluate space & time limitations.', page: 'long-answers.html' },
        { id: 'q106', num: 106, unit: 5, marks: 7, years: ['2025'], text: 'Explain navigation links in data visualization and how they improve interaction with complex datasets.', page: 'long-answers.html' },
        { id: 'q107', num: 107, unit: 5, marks: 7, years: ['2025'], text: 'Discuss the importance of figure captions in visual interfaces and how they enhance interpretability.', page: 'long-answers.html' },
        { id: 'q108', num: 108, unit: 5, marks: 7, years: [], text: 'Explain exploration of complex information spaces (Parallel Coordinates, SPLOM, Treemaps), 2D vs 3D, narrative & gestures.', page: 'long-answers.html' }
    ];

    function getRevisedSet() {
        try {
            var raw = localStorage.getItem(revisedKey);
            return raw ? new Set(JSON.parse(raw)) : new Set();
        } catch (e) {
            return new Set();
        }
    }

    function saveRevisedSet(set) {
        try {
            localStorage.setItem(revisedKey, JSON.stringify(Array.from(set)));
        } catch (e) { /* Private browsing */ }
    }

    function updateProgressBadges() {
        var revised = getRevisedSet();
        var el = document.getElementById('hero-revised-count');
        if (el) el.textContent = revised.size + '/' + questionsData.length;
    }

    function init() {
        // Restore theme, font, and simple-mode preferences immediately
        var dark = false, sans = false, hideSimple = false;
        try {
            dark = localStorage.getItem(themeKey) === 'true';
            sans = localStorage.getItem(readingKey) === 'true';
            hideSimple = localStorage.getItem(simpleKey) === 'true';
        } catch (e) { /* Private browsing */ }
        document.body.classList.toggle('theme-dark', dark);
        document.body.classList.toggle('reading-sans', sans);
        document.body.classList.toggle('hide-simple', hideSimple);

        // Reading Progress Bar
        var progressBar = document.createElement('div');
        progressBar.className = 'reading-progress';
        progressBar.setAttribute('aria-hidden', 'true');
        document.body.prepend(progressBar);
        function updateProgress() {
            var h = document.documentElement;
            var max = h.scrollHeight - h.clientHeight;
            progressBar.style.width = max > 0 ? Math.min(100, (window.scrollY / max) * 100) + '%' : '0%';
        }
        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();

        // Build Primary Navigation
        var primaryNav = document.querySelector('body > nav');
        var page = window.location.pathname.split('/').pop() || 'index.html';
        var isUnitPage = /^unit[1-5]\.html$/.test(page);

        if (primaryNav) {
            primaryNav.className = 'site-nav';
            primaryNav.setAttribute('aria-label', 'Primary navigation');
            primaryNav.replaceChildren();

            var brand = document.createElement('a');
            brand.className = 'site-brand';
            brand.href = 'index.html';
            brand.innerHTML = '<span class="brand-mark" aria-hidden="true">I</span><span>IDAV · Finals Guide</span>';
            primaryNav.appendChild(brand);

            var list = document.createElement('ul');
            list.className = 'site-links';

            var homeLi = document.createElement('li');
            var homeA = document.createElement('a');
            homeA.href = 'index.html';
            homeA.textContent = 'Overview';
            if (page === 'index.html') homeA.setAttribute('aria-current', 'page');
            homeLi.appendChild(homeA);
            list.appendChild(homeLi);

            // Units I–V Dropdown
            var unitLi = document.createElement('li');
            var unitLabel = isUnitPage ? ('Unit ' + unitRoman[parseInt(page.charAt(4), 10)] + ' ▾') : 'Units I–V ▾';
            unitLi.innerHTML =
                '<details class="nav-details">' +
                '<summary class="' + (isUnitPage ? 'active-unit' : '') + '">' + unitLabel + '</summary>' +
                '<div class="nav-dropdown-menu">' +
                '<a href="unit1.html"' + (page === 'unit1.html' ? ' aria-current="page"' : '') + '>Unit I · Intro &amp; Lifecycle</a>' +
                '<a href="unit2.html"' + (page === 'unit2.html' ? ' aria-current="page"' : '') + '>Unit II · Data Analysis</a>' +
                '<a href="unit3.html"' + (page === 'unit3.html' ? ' aria-current="page"' : '') + '>Unit III · Data Streams</a>' +
                '<a href="unit4.html"' + (page === 'unit4.html' ? ' aria-current="page"' : '') + '>Unit IV · Itemsets &amp; Clustering</a>' +
                '<a href="unit5.html"' + (page === 'unit5.html' ? ' aria-current="page"' : '') + '>Unit V · Data Visualization</a>' +
                '</div></details>';
            list.appendChild(unitLi);

            var mainLinks = [
                ['short-answers.html', 'Short (2M)'],
                ['long-answers.html', 'Long (7M)'],
                ['pyq.html', 'AKTU Papers'],
                ['glossary.html', 'Glossary']
            ];
            mainLinks.forEach(function (item) {
                var li = document.createElement('li');
                var a = document.createElement('a');
                a.href = item[0];
                a.textContent = item[1];
                if (item[0] === page) a.setAttribute('aria-current', 'page');
                li.appendChild(a);
                list.appendChild(li);
            });
            primaryNav.appendChild(list);

            // Header Tools
            var tools = document.createElement('div');
            tools.className = 'site-tools';

            var searchBtn = document.createElement('button');
            searchBtn.type = 'button';
            searchBtn.className = 'nav-tool-btn';
            searchBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg><span class="btn-label-hide">Find</span> <kbd style="font-size:.7em;opacity:.75;">/</kbd>';
            searchBtn.title = 'Search all ' + questionsData.length + ' questions (Press / or Ctrl+K)';
            searchBtn.addEventListener('click', openSearchModal);
            tools.appendChild(searchBtn);

            var simpleBtn = document.createElement('button');
            simpleBtn.type = 'button';
            simpleBtn.className = 'nav-tool-btn';
            function renderSimpleBtn() {
                simpleBtn.classList.toggle('simple-on', !hideSimple);
                simpleBtn.textContent = hideSimple ? 'Notes: Off' : 'Notes: On';
                simpleBtn.title = 'Show or hide intuition summary boxes';
                simpleBtn.setAttribute('aria-pressed', String(!hideSimple));
            }
            renderSimpleBtn();
            simpleBtn.addEventListener('click', function () {
                hideSimple = !hideSimple;
                document.body.classList.toggle('hide-simple', hideSimple);
                renderSimpleBtn();
                try { localStorage.setItem(simpleKey, String(hideSimple)); } catch (e) { }
            });
            tools.appendChild(simpleBtn);

            var fontBtn = document.createElement('button');
            fontBtn.type = 'button';
            fontBtn.className = 'nav-tool-btn';
            function renderFontBtn() {
                fontBtn.textContent = sans ? 'Aa · Serif' : 'Aa · Sans';
                fontBtn.setAttribute('aria-pressed', String(sans));
            }
            renderFontBtn();
            fontBtn.addEventListener('click', function () {
                sans = !sans;
                document.body.classList.toggle('reading-sans', sans);
                renderFontBtn();
                requestAnimationFrame(updateTables);
                try { localStorage.setItem(readingKey, String(sans)); } catch (e) { }
            });
            tools.appendChild(fontBtn);

            var themeBtn = document.createElement('button');
            themeBtn.type = 'button';
            themeBtn.className = 'nav-tool-btn';
            function renderThemeBtn() {
                themeBtn.textContent = dark ? 'Light' : 'Dark';
                themeBtn.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
                themeBtn.setAttribute('aria-label', themeBtn.title);
            }
            renderThemeBtn();
            themeBtn.addEventListener('click', function () {
                dark = !dark;
                document.body.classList.toggle('theme-dark', dark);
                renderThemeBtn();
                try { localStorage.setItem(themeKey, String(dark)); } catch (e) { }
            });
            tools.appendChild(themeBtn);

            primaryNav.appendChild(tools);

            // Close details dropdown when clicking outside
            document.addEventListener('click', function (e) {
                var det = primaryNav.querySelector('.nav-details');
                if (det && det.open && !det.contains(e.target)) det.open = false;
            });
        }

        // Global Keyboard Shortcut for Search (/ or Ctrl+K, ESC to close)
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                if (modalOverlay && !modalOverlay.hidden && modalOverlay.style.display !== 'none') {
                    e.preventDefault();
                    closeSearchModal();
                }
            } else if ((e.key === '/' || (e.ctrlKey && e.key.toLowerCase() === 'k')) && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
                e.preventDefault();
                openSearchModal();
            }
        });

        // Attach Revision Checkboxes to .qa-block elements
        initRevisionCheckboxes();

        // Initialize Homepage Search & Glossary Search if present
        initHomePageSearch();
        initGlossarySearch();
        updateProgressBadges();

        // Responsive Table wrapper
        document.querySelectorAll('table').forEach(function (table) {
            if (table.parentElement.classList.contains('table-scroll')) return;
            var wrapper = document.createElement('div');
            wrapper.className = 'table-scroll';
            table.parentNode.insertBefore(wrapper, table);
            wrapper.appendChild(table);
        });

        function updateTables() {
            document.querySelectorAll('.table-scroll').forEach(function (wrapper) {
                if (wrapper.scrollWidth <= wrapper.clientWidth + 1) {
                    wrapper.removeAttribute('tabindex');
                    wrapper.removeAttribute('role');
                    wrapper.removeAttribute('aria-label');
                    return;
                }
                wrapper.tabIndex = 0;
                wrapper.setAttribute('role', 'region');
                wrapper.setAttribute('aria-label', 'Scrollable data table');
            });
        }
        requestAnimationFrame(updateTables);
        window.addEventListener('resize', updateTables);

        // Back to top button
        var topBtn = document.createElement('button');
        topBtn.type = 'button';
        topBtn.id = 'back-to-top';
        topBtn.textContent = '↑ Top';
        topBtn.hidden = true;
        document.body.appendChild(topBtn);
        topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
        function updateTop() { topBtn.hidden = window.scrollY < 550; }
        window.addEventListener('scroll', updateTop, { passive: true });
        updateTop();
    }

    function initRevisionCheckboxes() {
        var blocks = document.querySelectorAll('.qa-block[id]');
        if (!blocks.length) return;
        var revised = getRevisedSet();

        blocks.forEach(function (block) {
            var qid = block.id;
            var label = block.querySelector('.question-label');
            if (!label || block.querySelector('.revise-btn')) return;

            var headerRow = document.createElement('div');
            headerRow.className = 'qa-header-row';
            label.parentNode.insertBefore(headerRow, label);
            headerRow.appendChild(label);

            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'revise-btn';
            function sync() {
                var isDone = revised.has(qid);
                btn.classList.toggle('checked', isDone);
                btn.textContent = isDone ? 'Revised' : 'Mark Revised';
                block.classList.toggle('is-revised', isDone);
            }
            sync();
            btn.addEventListener('click', function () {
                if (revised.has(qid)) revised.delete(qid);
                else revised.add(qid);
                saveRevisedSet(revised);
                sync();
                updateProgressBadges();
            });
            headerRow.appendChild(btn);
        });
    }

    // Modal Search Component
    var modalOverlay = null;
    function openSearchModal() {
        if (!modalOverlay) {
            modalOverlay = document.createElement('div');
            modalOverlay.className = 'q-modal-overlay';
            modalOverlay.innerHTML = [
                '<div class="q-modal-content" role="dialog" aria-modal="true" aria-label="Search Question Bank">',
                '  <div class="q-modal-header">',
                '    <span class="q-modal-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></span>',
                '    <input type="text" class="q-modal-input" placeholder="Search all 108 questions, AKTU years (2023/2025/2026), or topics (AMS, Apriori, PCA, DGIM, Vision)..." autofocus>',
                '    <button type="button" class="q-modal-close" aria-label="Close dialog">&times;</button>',
                '  </div>',
                '  <div class="q-modal-results"></div>',
                '  <div class="q-modal-hint">',
                '    <span>All ' + questionsData.length + ' Finals Questions (Units I–V · AKTU 2023–2026)</span>',
                '    <span>Press ESC to close</span>',
                '  </div>',
                '</div>'
            ].join('');
            document.body.appendChild(modalOverlay);

            modalOverlay.querySelector('.q-modal-close').addEventListener('click', function (e) {
                e.preventDefault();
                closeSearchModal();
            });
            modalOverlay.addEventListener('click', function (e) {
                if (e.target === modalOverlay) closeSearchModal();
            });

            var input = modalOverlay.querySelector('.q-modal-input');
            input.addEventListener('input', function () {
                renderModalResults(input.value.trim().toLowerCase());
            });
        }

        modalOverlay.hidden = false;
        modalOverlay.style.display = 'flex';
        var inp = modalOverlay.querySelector('.q-modal-input');
        inp.value = '';
        renderModalResults('');
        setTimeout(function () { inp.focus(); }, 40);
    }

    function closeSearchModal() {
        if (modalOverlay) {
            modalOverlay.hidden = true;
            modalOverlay.style.display = 'none';
        }
    }

    function buildBadgesHtml(q) {
        var html = '<span class="q-badge q-badge-u' + q.unit + '">Unit ' + unitRoman[q.unit] + '</span>' +
                   '<span class="q-badge ' + (q.marks === 2 ? 'q-badge-2m' : 'q-badge-7m') + '">' + q.marks + 'M</span>';
        if (q.years && q.years.length) {
            html += '<span class="q-badge q-badge-pyq">AKTU ' + q.years.join('/') + '</span>';
        }
        return html;
    }

    function matchesQuery(q, query) {
        if (!query) return true;
        return ('q' + q.num).includes(query) ||
               ('unit ' + q.unit).includes(query) ||
               ('unit ' + unitRoman[q.unit].toLowerCase()).includes(query) ||
               (q.marks + 'm').includes(query) ||
               (q.isNumerical && 'numerical'.includes(query)) ||
               (q.years && q.years.join(' ').includes(query)) ||
               q.text.toLowerCase().includes(query);
    }

    function renderModalResults(query) {
        if (!modalOverlay) return;
        var container = modalOverlay.querySelector('.q-modal-results');
        container.replaceChildren();

        var filtered = questionsData.filter(function (q) { return matchesQuery(q, query); });
        if (filtered.length === 0) {
            var empty = document.createElement('div');
            empty.className = 'q-empty-msg';
            empty.textContent = 'No questions match "' + query + '". Try: 2026, 2025, 2023, PCA, Apriori, AMS, DGIM, CLIQUE, Vision, or Numerical.';
            container.appendChild(empty);
            return;
        }

        filtered.forEach(function (q) {
            var a = document.createElement('a');
            a.href = q.page + '#' + q.id;
            a.addEventListener('click', closeSearchModal);

            var topRow = document.createElement('div');
            topRow.className = 'q-card-top';
            topRow.innerHTML = '<span class="q-card-id">Q' + q.num + '</span><div class="q-badges">' + buildBadgesHtml(q) + '</div>';

            var txt = document.createElement('p');
            txt.className = 'q-card-text';
            txt.textContent = q.text;

            a.appendChild(topRow);
            a.appendChild(txt);
            container.appendChild(a);
        });
    }

    // Homepage Interactive Question Search & Filter
    function initHomePageSearch() {
        var grid = document.getElementById('home-questions-grid');
        var input = document.getElementById('home-questions-input');
        if (!grid || !input) return;

        var activeFilter = 'all';

        function updateGrid() {
            var query = input.value.trim().toLowerCase();
            grid.replaceChildren();

            var filtered = questionsData.filter(function (q) {
                if (activeFilter === 'unit1' && q.unit !== 1) return false;
                if (activeFilter === 'unit2' && q.unit !== 2) return false;
                if (activeFilter === 'unit3' && q.unit !== 3) return false;
                if (activeFilter === 'unit4' && q.unit !== 4) return false;
                if (activeFilter === 'unit5' && q.unit !== 5) return false;
                if (activeFilter === '2m' && q.marks !== 2) return false;
                if (activeFilter === '7m' && q.marks !== 7) return false;
                if (activeFilter === 'pyq' && (!q.years || q.years.length === 0)) return false;
                if (activeFilter === 'num' && !q.isNumerical) return false;
                return matchesQuery(q, query);
            });

            var countEl = document.getElementById('q-filter-count');
            if (countEl) countEl.textContent = filtered.length + ' of ' + questionsData.length + ' questions';

            if (filtered.length === 0) {
                var empty = document.createElement('div');
                empty.className = 'q-empty-msg';
                empty.textContent = 'No questions match the current filter and search.';
                grid.appendChild(empty);
                return;
            }

            filtered.forEach(function (q) {
                var card = document.createElement('a');
                card.className = 'q-card-item';
                card.href = q.page + '#' + q.id;
                card.innerHTML =
                    '<div class="q-card-top"><span class="q-card-id">Q' + q.num + '</span><div class="q-badges">' + buildBadgesHtml(q) + '</div></div>' +
                    '<p class="q-card-text"></p>';
                card.querySelector('.q-card-text').textContent = q.text;
                grid.appendChild(card);
            });
        }

        input.addEventListener('input', updateGrid);
        document.querySelectorAll('.q-filter-chips .filter-chip').forEach(function (chip) {
            chip.addEventListener('click', function () {
                document.querySelectorAll('.q-filter-chips .filter-chip').forEach(function (c) { c.classList.remove('active'); });
                chip.classList.add('active');
                activeFilter = chip.getAttribute('data-filter') || 'all';
                updateGrid();
            });
        });
        updateGrid();
    }

    // Glossary Page Search & Unit Filter
    function initGlossarySearch() {
        var input = document.getElementById('glossary-search-input');
        var cards = document.querySelectorAll('.glossary-card');
        if (!input || !cards.length) return;

        var activeUnit = 'all';
        function filterCards() {
            var q = input.value.trim().toLowerCase();
            var shown = 0;
            cards.forEach(function (card) {
                var unit = card.getAttribute('data-unit') || '';
                var text = card.textContent.toLowerCase();
                var ok = (activeUnit === 'all' || unit === activeUnit) && (!q || text.includes(q));
                card.style.display = ok ? '' : 'none';
                if (ok) shown++;
            });
            var countEl = document.getElementById('glossary-count');
            if (countEl) countEl.textContent = shown + ' of ' + cards.length + ' terms';
        }

        input.addEventListener('input', filterCards);
        document.querySelectorAll('.glossary-chips .filter-chip').forEach(function (chip) {
            chip.addEventListener('click', function () {
                document.querySelectorAll('.glossary-chips .filter-chip').forEach(function (c) { c.classList.remove('active'); });
                chip.classList.add('active');
                activeUnit = chip.getAttribute('data-unit') || 'all';
                filterCards();
            });
        });
        filterCards();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
}());
