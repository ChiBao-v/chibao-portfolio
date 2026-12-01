/*
 * Project data: single source of truth for cards + case-study modal.
 * To add a project: copy one object, fill the fields, drop a cover image into /images.
 *   domains : "supply" | "fintech" | "people" | "ai"       (used for filter chips)
 *   roles   : "da" | "ae" | "ml" | "ai" | "web"
 *   repo    : GitHub repo name (README is fetched live from it)
 */
const GH_USER = "ChiBao-v";

const PROJECTS = [
    {
        id: "logistics",
        badge: "FLAGSHIP · END-TO-END",
        kicker: "SUPPLY CHAIN · ROOT CAUSE · WHAT-IF",
        theme: "amber",
        featured: true,
        title: "Logistics Delivery Performance Analysis",
        tagline: "61.6% of road-freight bookings arrive late, and most of it isn't the trucks' fault.",
        domains: ["supply"],
        roles: ["da", "ae"],
        domainLabel: "Supply Chain",
        repo: "logistics-delivery-performance-analysis",
        cover: "images/logistics-delivery-project6.png",
        stack: ["Python", "pandas", "Power BI", "DAX", "Power Query", "Star schema", "PBIP / TMDL", "ReportLab"],
        metrics: [
            { value: "3,582", label: "bookings analysed" },
            { value: "74.3%", label: "long-haul ETAs physically infeasible" },
            { value: "-10.1 pp", label: "delay rate from fixing the ETA rule" },
            { value: "6", label: "Power BI pages + 7-page PDF report" }
        ],
        problem:
            "A domestic road-transport operator serving automotive & industrial plants (L&T, Ford, Daimler…) delivers more than 6 in 10 bookings after the planned ETA, typically ~5 days late. Where do the delays come from, and where should the business intervene first?",
        approach: [
            "Audited & cleaned raw tracking data to 1 row per booking; flagged (not deleted) invalid timelines; 99.1% of bookings KPI-eligible.",
            "Engineered delay metrics, route type, distance band and an ETA-feasibility flag (allowed time vs. distance ÷ 250 km/day).",
            "Built a star schema (fact_delivery_trip + 5 dimensions) and DAX measures with stable network baselines via REMOVEFILTERS.",
            "Designed a 6-page story: what is happening → why → where → who → is it really improving → what to do.",
            "Created a Carrier Performance Index (actual ÷ expected delays for the same difficulty) and a what-if impact simulator."
        ],
        insights: [
            "The system sets a fixed 100-hour ETA on every lane, so 74.3% of long-haul trips can't make it. Those trips are late 88.5% vs 29.2% when feasible.",
            "Five customers hold 78.5% of delays, each for a different reason (ETA problem at L&T, execution problem at Ford).",
            "Raw delay rate misjudges carriers: only 3 of 24 are truly worse than expected after adjusting for trip difficulty.",
            "The August 2020 “improvement” is mostly customer mix. Mix-adjusted, the rate would still be 66.4%, not 32.6%."
        ],
        impact:
            "Replacing the fixed ETA with departure + distance ÷ 250 km/day + loading time is the largest single lever: delay rate 61.6% → 51.4%, ~359 fewer late trips.",
        gallery: [
            { src: "images/01_Overview.png", caption: "Overview: state of delivery performance" },
            { src: "images/02_ETA-Planning.png", caption: "ETA Planning: the root-cause page" },
            { src: "images/03_Customers-Route.png", caption: "Customer & Route: Pareto of delays" },
            { src: "images/04_Vendors.png", caption: "Carrier: Performance Index scorecard" },
            { src: "images/05_Trend.png", caption: "Trend & Mix: is the improvement real?" },
            { src: "images/06_Impact-Action.png", caption: "Impact & Action: what-if simulator" },
            { src: "images/08_Data-Modeling.png", caption: "Star-schema data model" },
            { src: "images/07_report_preview.png", caption: "7-page insight report (PDF)" }
        ]
    },
    {
        id: "churn",
        badge: "SHIPPED AS API + APP",
        kicker: "CUSTOMER RISK · CLASSIFICATION",
        theme: "green",
        title: "Customer Churn Prediction System",
        tagline: "Risk-scoring customers and recommending retention actions, served via API and dashboard.",
        domains: ["fintech"],
        roles: ["ml", "da"],
        domainLabel: "Fintech · Customer risk",
        repo: "Customer-Churn-Prediction-System",
        cover: "images/customer-churn-project4.png",
        stack: ["Python", "scikit-learn", "XGBoost", "SHAP", "FastAPI", "Pydantic", "Streamlit", "Docker"],
        metrics: [
            { value: "0.842", label: "ROC-AUC (XGBoost)" },
            { value: "0.53 → 0.76", label: "recall after threshold tuning" },
            { value: "0.3", label: "business-tuned decision threshold" },
            { value: "3", label: "risk tiers with recommended actions" }
        ],
        problem:
            "Losing existing customers erodes revenue and raises acquisition cost. It is the same retention problem banks, wallets and lenders face. Can we flag high-risk customers early enough to act, and explain why?",
        approach: [
            "EDA on contract, tenure, billing and service features to surface churn drivers.",
            "Reproducible preprocessing pipeline (imputation, OneHotEncoder, StandardScaler) persisted for inference.",
            "Compared Logistic Regression, Random Forest and XGBoost on Accuracy / Precision / Recall / F1 / ROC-AUC.",
            "Tuned the decision threshold for the business objective: missing a churner costs more than a wasted offer.",
            "Explained predictions with SHAP; shipped a FastAPI /predict service, a Streamlit UI and a Docker image."
        ],
        insights: [
            "Month-to-month contracts, short tenure and high monthly charges are the strongest churn signals.",
            "Electronic-check payers and customers without Online Security / Tech Support churn more.",
            "Highest accuracy ≠ best model: Logistic Regression had the best raw recall, a deliberate trade-off discussion."
        ],
        impact:
            "Lowering the threshold to 0.3 lifts recall from 0.53 to 0.76, so retention teams reach ~3 in 4 churners instead of ~1 in 2. Every prediction ships with a risk level and next-best action.",
        gallery: [
            { src: "reports/figures/Architecture.png", caption: "System architecture" },
            { src: "reports/figures/shap_summary_plot.png", caption: "SHAP summary plot" },
            { src: "reports/figures/shap_feature_importance.png", caption: "SHAP feature importance" }
        ]
    },
    {
        id: "mlops",
        badge: "AIO 2025 · MLOPS",
        kicker: "ML PLATFORM · DATA & MODEL OPS",
        theme: "blue",
        title: "MLOps End-to-End Churn Platform",
        tagline: "From versioned data to a monitored model in production: feature store, registry, serving.",
        domains: ["fintech"],
        roles: ["ae", "ml"],
        domainLabel: "MLOps · Platform",
        repo: "aio2025-mlops-project01",
        cover: null,
        coverIcon: "fa-server",
        stack: ["DVC", "Feast", "Redis", "MLflow", "XGBoost", "FastAPI", "Gradio", "Airflow", "Kafka", "PostgreSQL", "MinIO", "Docker", "Kubernetes"],
        metrics: [
            { value: "3", label: "pipelines: data · model · serving" },
            { value: "10+", label: "infra services orchestrated" },
            { value: "K8s", label: "Docker Compose & Kubernetes ready" }
        ],
        problem:
            "A model in a notebook isn't a product. How do you make churn predictions reproducible, versioned, servable and observable, the way production risk models need to be?",
        approach: [
            "Data pipeline: DVC-versioned data on S3/MinIO, Feast feature definitions, Redis online feature serving.",
            "Model pipeline: XGBoost training with MLflow experiment tracking, model registry and automated evaluation.",
            "Serving pipeline: FastAPI prediction service + Gradio UI, loading the registered model from MLflow.",
            "Infrastructure: PostgreSQL, MinIO, MLflow, Kafka, Airflow and a monitoring stack via Docker / Kubernetes."
        ],
        insights: [
            "Feature store separates offline training features from low-latency online features: same definitions, no skew.",
            "Model registry turns 'which model is in prod?' into an auditable answer."
        ],
        impact:
            "A reference architecture for the analytics-engineering side of ML: the same pattern applies to credit-scoring and fraud models in fintech.",
        gallery: []
    },
    {
        id: "hr",
        badge: "SQL + PYTHON + POWER BI",
        kicker: "OPERATIONS · WORKFORCE ANALYTICS",
        theme: "violet",
        title: "HR Analytics: Workforce Performance",
        tagline: "Linking attrition, training and satisfaction to store-level business outcomes.",
        domains: ["people", "supply"],
        roles: ["da"],
        domainLabel: "Operations · People",
        repo: "hr-analytics-workforce-performance",
        cover: "images/hr-analytics-project2.png",
        stack: ["SQL", "SQLite", "Python", "pandas", "Power BI"],
        metrics: [
            { value: "19.9%", label: "overall attrition rate" },
            { value: "100.1%", label: "sales achievement vs target" },
            { value: "10", label: "business questions answered" },
            { value: "5", label: "dashboard pages" }
        ],
        problem:
            "Across 2022 to 2024, which departments lose people, does training actually improve performance, and which stores and employees drive results?",
        approach: [
            "SQL data-quality checks, joins and aggregations across 5 tables (employees, stores, monthly performance, role KPIs, business outcomes).",
            "Python EDA: attrition, salary, monthly performance, manager ranking, training vs performance, age vs performance.",
            "Weighted promotion-potential score from performance, satisfaction, engagement and manager evaluation.",
            "5-page Power BI report: Executive, Attrition, Performance, Business Impact, Talent & Promotion."
        ],
        insights: [
            "Attrition concentrates in HR and Logistics/Warehousing; the latter also has the lowest satisfaction.",
            "Early-tenure and lower-salary groups carry the highest attrition risk.",
            "Training hours correlate positively but weakly with performance: effectiveness, not volume, matters.",
            "Top-performing stores are mostly Superstores in large cities."
        ],
        impact:
            "Prioritised intervention list: onboarding for early-tenure staff, targeted retention for Logistics/Warehousing, and data-driven succession planning.",
        gallery: [
            { src: "images/executive_overview.png", caption: "Executive overview" },
            { src: "images/attrition_analysis.png", caption: "Attrition analysis" },
            { src: "images/performance_analysis.png", caption: "Performance analysis" },
            { src: "images/business_impact.png", caption: "Business impact" },
            { src: "images/talent_promotion.png", caption: "Talent & promotion" }
        ]
    },
    {
        id: "videorag",
        badge: "LLM APPLICATION",
        kicker: "AI · RETRIEVAL-AUGMENTED GENERATION",
        theme: "rose",
        title: "Video RAG Assistant",
        tagline: "Ask questions about any YouTube video, with answers grounded in transcript chunks with timestamps.",
        domains: ["ai"],
        roles: ["ai", "web"],
        domainLabel: "AI · LLM",
        repo: "Video-RAG-Assistant",
        cover: "images/video-rag-project5.png",
        stack: ["Python", "YouTube Data API", "yt-dlp", "Sentence Transformers", "FAISS", "Gemini API", "HTML/CSS/JS"],
        metrics: [
            { value: "2", label: "flows: ingest/index · query/answer" },
            { value: "FAISS", label: "vector search + reranking" },
            { value: "Gemini", label: "grounded answer generation" }
        ],
        problem:
            "Long videos hide knowledge behind linear playback. Can we turn a video into a searchable knowledge base and answer questions with cited sources?",
        approach: [
            "Ingest: fetch metadata (YouTube Data API) and transcripts (yt-dlp, with local transcription fallback).",
            "Clean & chunk transcripts, embed with Sentence Transformers, build a FAISS index.",
            "Query: semantic search + reranking → top chunks → Gemini answer with sources and timestamps.",
            "Local web app with per-video chat history and a CLI for scraping, indexing and testing."
        ],
        insights: [
            "Showing the retrieved chunks next to the answer makes the LLM output auditable, a must for regulated domains like finance."
        ],
        impact:
            "A reusable RAG pattern: the same pipeline can answer questions over policy documents, contracts or SOPs.",
        gallery: [
            { src: "image/architecture.png", caption: "RAG architecture" },
            { src: "image/ui.png", caption: "Web interface" }
        ]
    },
    {
        id: "rice",
        badge: "3 MODELS BENCHMARKED",
        kicker: "COMPUTER VISION · CLASSIFICATION",
        theme: "teal",
        title: "Rice Leaf Disease Classification",
        tagline: "YOLOv8 crops + CNN classifiers to detect 3 rice leaf diseases, up to 95% accuracy.",
        domains: ["ai"],
        roles: ["ml"],
        domainLabel: "Computer Vision",
        repo: "Rice-Leaf-Disease-Classification",
        cover: "images/rice_leaf_disease_project1.png",
        stack: ["Python", "PyTorch", "YOLOv8", "EfficientNet", "MobileNetV3", "OpenCV"],
        metrics: [
            { value: "95%", label: "accuracy (EfficientNet-B0)" },
            { value: "4", label: "classes" },
            { value: "3", label: "architectures benchmarked (acc · F1 · FPS)" }
        ],
        problem:
            "Farmers need fast, field-ready diagnosis. Which architecture gives the best accuracy-vs-speed trade-off for classifying rice leaf diseases?",
        approach: [
            "Merged Kaggle + Mendeley datasets, removed duplicates, augmented (rotation, flip, brightness).",
            "Used YOLOv8 to detect and crop diseased regions before classification.",
            "Trained a custom BasicCNN (SE blocks + residuals), MobileNetV3 and EfficientNet-B0; 70/15/15 split.",
            "Benchmarked accuracy, weighted F1 and inference FPS; confusion matrices per model."
        ],
        insights: [
            "EfficientNet-B0 95% · MobileNetV3 94% · BasicCNN 92%. Lighter models trade ~1 pt for much higher FPS."
        ],
        impact: "",
        gallery: []
    },
    {
        id: "score",
        badge: "TEAM OF 4",
        kicker: "WEB APP · ROLE-BASED SYSTEM",
        theme: "slate",
        title: "Score Input Management System",
        tagline: "Role-based web app for teachers, students and admins to manage academic scores.",
        domains: [],
        roles: ["web"],
        domainLabel: "Web App · Team project",
        repo: "Score-Input",
        cover: "images/score-input_project3.png",
        stack: ["HTML", "CSS", "JavaScript", "Gmail API"],
        metrics: [
            { value: "3", label: "roles: teacher · student · admin" },
            { value: "4", label: "team members (frontend & deploy)" }
        ],
        problem: "Manual score entry is error-prone and opaque. Build a secure, role-based system for entering and looking up scores.",
        approach: [
            "Owned frontend, presentation and deployment in a 4-person team.",
            "Role-based access: teachers enter/edit scores, students view, admins manage accounts and permissions.",
            "Responsive UI with profile management and password reset."
        ],
        insights: [],
        impact: "",
        gallery: []
    }
];

const ROLE_LABELS = { da: "Data Analytics", ae: "Analytics Eng.", ml: "Machine Learning", ai: "AI / LLM", web: "Web" };

/*
 * Skills grid. `icon` = file in images/icons/<icon>.svg ; `fa` = Font Awesome class when no brand logo exists.
 */
const SKILLS = [
    {
        group: "Databases & Warehousing", fa: "fa-solid fa-database",
        items: [
            { name: "SQL", fa: "fa-solid fa-terminal" }, { name: "PostgreSQL", icon: "postgresql" },
            { name: "ClickHouse", icon: "clickhouse" }, { name: "SQLite", icon: "sqlite" },
            { name: "Redis", icon: "redis" }, { name: "Star schema", fa: "fa-solid fa-star-of-life" }
        ]
    },
    {
        group: "Business Intelligence", fa: "fa-solid fa-chart-simple",
        items: [
            { name: "Power BI", icon: "powerbi" }, { name: "DAX", glyph: "Σ" },
            { name: "Metabase", icon: "metabase" }, { name: "Tableau", icon: "tableau" },
            { name: "Excel", icon: "excel" }, { name: "KPI design", fa: "fa-solid fa-gauge-high" }
        ]
    },
    {
        group: "Programming & Analysis", fa: "fa-solid fa-code",
        items: [
            { name: "Python", icon: "python" }, { name: "Pandas", icon: "pandas" },
            { name: "NumPy", icon: "numpy" }, { name: "Jupyter", icon: "jupyter" },
            { name: "Matplotlib", icon: "matplotlib" }, { name: "JavaScript", icon: "javascript" }
        ]
    },
    {
        group: "Data Engineering & Ops", fa: "fa-solid fa-layer-group",
        items: [
            { name: "Airflow", icon: "apacheairflow" }, { name: "Kafka", icon: "apachekafka" },
            { name: "Docker", icon: "docker" }, { name: "Kubernetes", icon: "kubernetes" },
            { name: "DVC", icon: "dvc" }, { name: "Git", icon: "git" }
        ]
    },
    {
        group: "Machine Learning", fa: "fa-solid fa-brain",
        items: [
            { name: "scikit-learn", icon: "scikitlearn" }, { name: "XGBoost", fa: "fa-solid fa-tree" },
            { name: "PyTorch", icon: "pytorch" }, { name: "TensorFlow", icon: "tensorflow" },
            { name: "MLflow", icon: "mlflow" }, { name: "SHAP", fa: "fa-solid fa-scale-balanced" }
        ]
    },
    {
        group: "AI & Serving", fa: "fa-solid fa-robot",
        items: [
            { name: "Gemini API", icon: "googlegemini" }, { name: "RAG", fa: "fa-solid fa-magnifying-glass" },
            { name: "FAISS", fa: "fa-solid fa-vector-square" }, { name: "FastAPI", icon: "fastapi" },
            { name: "Streamlit", icon: "streamlit" }, { name: "Grafana", icon: "grafana" }
        ]
    }
];
