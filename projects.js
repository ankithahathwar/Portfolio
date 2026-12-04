/* ================= PORTFOLIO PROJECTS =================
   Projects are ordered by technical depth, demonstrated
   results and portfolio relevance.

   Categories:
   - Data Engineering & Analytics
   - AI & Machine Learning
   - Research
   - Systems & Security

   Required: domain, title, text, tech, links
   Optional: status, metric, flow, notes, image
   ===================================================== */

window.PROJECTS = [

  // 01. YOLF
  {
    domain: "AI & Machine Learning",
    title: "YOLF: You Only Look Focused",
    status: "Released · v1.0.1 · Research software",

    text: "A released, training-free adaptive inference library for small-object detection in high-resolution imagery. Wraps existing frozen detectors and allocates inference across global discovery, spatial coverage and targeted refinement without retraining model weights.",

    tech: "Python · PyTorch · OpenCV · Ultralytics · Torchvision · Adaptive inference · Geometry-aware fusion · Flask · Docker · PyPI",

    flow: [
      "High-resolution image",
      "Global discovery / coverage grid",
      "Adaptive zoom routing",
      "Detector inference",
      "Geometry-aware global fusion",
      "Structured detections and telemetry"
    ],

    metric: [
      "2.6×",
      "reported reduction factor in tile-seam fragmentation (24.2% to 9.3%)"
    ],

    notes: [
      [
        "Research architecture",
        "Three paradigms: balanced Base YOLF, refinement-first YOLF-A and static-first YOLF-S. The framework uses adaptive crop routing, scale-aware filtering and centrality-based global fusion to reduce duplicate and truncated detections."
      ],
      [
        "Detector-independent integration",
        "Adapter-based inference supports Ultralytics YOLO/RT-DETR, Torchvision, Hugging Face and custom detector integrations; model-specific decoding remains inside the adapter."
      ],
      [
        "Benchmark evaluation",
        "Under fixed 640 px input and locked evaluation settings, YOLF-A leads the evaluated tiled methods across five imaging domains, and Base YOLF leads the evaluated comparators across five detector architectures on VisDrone-val. Reported seam fragmentation rate drops from 24.2% to 9.3%; dynamic high-resolution single-pass inference can still win in some regimes."
      ],
      [
        "Software engineering and distribution",
        "Released as yolf v1.0.1 with a typed Python API, CLI and REST server, optional dependency groups, configuration presets, structured outputs and inference telemetry. GitHub release records document PyPI and CPU Docker distribution, with public technical documentation."
      ],
      [
        "Runtime portability",
        "The project documents CPU, NVIDIA CUDA, Intel XPU, OpenVINO CPU/GPU, ONNX Runtime and native TensorRT support; other runtime backends are marked preview."
      ],
      [
        "Research authorship",
        "Co-authored research software; listed in the project citation metadata. Source repository remains private; public package, documentation and benchmark links are provided."
      ]
    ],

    links: [
      ["PyPI", "https://pypi.org/project/yolf/"],
      ["Documentation", "https://auraflaa.github.io/yolf/"],
      ["Benchmarks", "https://auraflaa.github.io/yolf/benchmarks/"],
      ["Docker Hub", "https://hub.docker.com/r/priyangshuxmukherjee/yolf"]
    ]
  },

  // 02. DAV
  {
    domain: "Data Engineering & Analytics",
    title: "US Healthcare Performance Intelligence (DAV)",
    status: "Completed · Documented Power BI project",

    text: "A multi-source healthcare analytics and business intelligence project integrating CMS hospital performance and US Census demographics in Power BI. Includes version-controlled semantic model definitions, Power Query transformations, DAX measures and six analytical report pages.",

    tech: "Power BI · Power Query M · DAX · TMDL · PBIP · Data modelling · CMS · US Census ACS",

    flow: [
      "CMS + Census CSV inputs",
      "Power Query cleaning and reshaping",
      "State and facility keys",
      "Multi-fact semantic model",
      "DAX measures",
      "Six Power BI report pages"
    ],

    metric: ["49", "explicit DAX measures across 6 report pages"],

    notes: [
      [
        "Data integration",
        "Integrates eight state-level healthcare subject areas, facility information and Census demographics. Reshapes a 213-column demographic export into a state-level dimension using unpivot, metric mapping, pivot and a state-code lookup."
      ],
      [
        "Semantic model",
        "Separates facility descriptors from facility quality measures using a shared staging query; links state-level subject tables to a common geographic dimension. The model contains 11 business data tables plus analytical helpers and automatic date tables."
      ],
      [
        "Analytical measures",
        "49 explicit DAX measures cover rating coverage, clinical outcome comparisons, infection benchmarks, readmissions, Medicare spending ratios and population-normalized hospital availability."
      ],
      [
        "Report and reproducibility",
        "Six pages cover executive overview, patient experience, safety and outcomes, care effectiveness, spending and efficiency, and regional demographics. GitHub includes PBIP/TMDL source, a PDF report, a model diagram and documentation of data sources, cleaning, modelling and DAX."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/ankithahathwar/US-Healthcare-Performance-Intelligence"],
      ["View report (PDF)", "https://github.com/ankithahathwar/US-Healthcare-Performance-Intelligence/blob/main/dashboard%20and%20modelling/Healthcare-Analytics-Report.pdf"],
      ["Documentation", "https://github.com/ankithahathwar/US-Healthcare-Performance-Intelligence/tree/main/documentation"]
    ]
  },


  // 03. TRACE
  {
    domain: "Systems & Security",
    title: "TRACE: Threat Reconnaissance & Attack-path Correlation Engine",
    status: "HackSprint team project",

    text: "An offline-first security analysis engine that combines static source-code analysis, attack-path graphs and AI-assisted vulnerability triage to produce evidence-backed findings and remediation guidance.",

    tech: "Python · Tree-sitter · NetworkX · SQLite · SecureBERT · Laya · CLI · MCP · SARIF",

    flow: [
      "Source repository",
      "AST + framework adapters",
      "Attack-path graph",
      "Candidate classification and checks",
      "Evidence-backed report"
    ],

    notes: [
      [
        "Static analysis",
        "Uses Tree-sitter and framework-aware adapters for Express, FastAPI, Django and Spring to extract code structure, endpoints and relationships into a typed attack-path graph."
      ],
      [
        "Graph-based correlation",
        "Connects source-code relationships to potential attack paths, with graph traversal and SQLite-backed storage supporting offline-first analysis."
      ],
      [
        "AI-assisted triage",
        "SecureBERT supports vulnerability classification and Laya assists candidate prioritization and routing; deterministic checks and source evidence support findings rather than relying on model predictions alone."
      ],
      [
        "Developer integration",
        "Produces file-and-line evidence, remediation guidance and rescans, with CLI, Markdown, SARIF and MCP interfaces. The reviewed prototype was tested on vulnerable fixtures; runtime exploit verification is not claimed."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/VK-Amogh/TRACE"]
    ]
  },


  // 04. Saral AI
  {
    domain: "AI & Machine Learning",
    title: "Saral AI: Agentic Task Automation Platform",
    status: "In development",

    text: "An agentic AI platform that translates natural-language requests into multi-step digital workflows, combining intelligent service discovery, autonomous browser interaction, secure user input and verified task execution.",

    tech: "Python · FastAPI · Flutter · Playwright · LLM Tool Calling · WebSockets · Supabase · PostgreSQL",

    flow: [
      "Natural-language request",
      "Intent interpretation",
      "Service discovery",
      "Agentic browser execution",
      "Human-in-the-loop verification",
      "Verified task completion"
    ],

    notes: [
      [
        "Agentic AI",
        "Uses LLM-driven reasoning, tool calling and dynamic browser interaction to execute multi-step workflows across digital services."
      ],
      [
        "System architecture",
        "Integrates a mobile application, asynchronous backend services and an isolated browser execution environment with real-time task communication."
      ],
      [
        "Security and privacy",
        "Incorporates secure input handling, session isolation, domain restrictions and human-in-the-loop authorization for sensitive operations."
      ],
      [
        "Reliability",
        "Supports stateful task execution, bounded retries, error recovery, resumable workflows and independent output verification."
      ]
    ],

    links: []
  },


  // 05. AgriShield
  {
    domain: "Systems & Security",
    title: "AgriShield: Blockchain-Based Parametric Crop Insurance",
    status: "Local prototype",

    text: "A parametric insurance prototype combining weather-data pipelines, rainfall-risk estimation and smart contracts to determine crop-insurance claim eligibility against predefined rainfall thresholds.",

    tech: "Solidity · Chainlink CRE · Open-Meteo · TypeScript · Foundry · Anvil · Python · Scikit-learn · FastAPI · Next.js · Ethers.js",

    flow: [
      "Policy parameters",
      "Open-Meteo observations",
      "CRE validation and report",
      "Solidity eligibility check",
      "Claim and payout"
    ],

    metric: ["44", "tests passed in recorded runs"],

    notes: [
      [
        "Oracle and data pipeline",
        "Integrates Open-Meteo weather observations with Chainlink CRE and authenticated report forwarding to Solidity contracts."
      ],
      [
        "Temporal validation",
        "Handles hourly and daily granularity, UTC alignment, exact policy-window slicing and consecutive-hour validation before reporting."
      ],
      [
        "Risk modelling",
        "Random Forest and Logistic Regression support rainfall-risk estimation through FastAPI. Claim eligibility is determined separately by observed rainfall and policy thresholds."
      ],
      [
        "End-to-end testing",
        "Validated policy enrollment, oracle reporting, payout and claim handling locally on Anvil, including duplicate-claim rejection. Recorded runs passed 9 workflow tests and 35 Foundry tests."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/anu-082006/rainfall-crop-insurance"]
    ]
  },


  // 06. UIDAI Data Hackathon
  {
    domain: "Data Engineering & Analytics",
    title: "UIDAI Data Hackathon 2026",

    text: "A data integration and exploratory analytics pipeline that reconciles fragmented Aadhaar enrolment, demographic and biometric datasets to identify geographic and temporal demand patterns.",

    tech: "Python · Pandas · NumPy · Regex · BigQuery · Fuzzy matching · Matplotlib",

    flow: [
      "Raw UIDAI datasets",
      "Geographic normalization",
      "Data integration",
      "Exploratory analysis",
      "Demand indicators"
    ],

    metric: ["50+", "state-name variants standardized"],

    notes: [
      [
        "Data engineering",
        "Standardized 50+ state-name variants and addressed hundreds of district-level naming anomalies using regex, fuzzy matching and diagnostic profiling."
      ],
      [
        "Integration",
        "Consolidated datasets using State–District–Pincode identifiers to support consistent geographic comparisons."
      ],
      [
        "Analytics",
        "Explored temporal and regional trends, Pareto concentration, correlations and indicators of saturation or displacement."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/ankithahathwar/UIDAI-Data-Hackathon-2026"],
      ["Report", "https://drive.google.com/file/d/1Qf1irw_66KI1htPbQUZKp0CA84fagD9I/view?usp=sharing"]
    ]
  },


  // 07. DataQuest Apex
  {
    domain: "Data Engineering & Analytics",
    title: "DataQuest Apex: NexaCart E-Commerce Analytics",

    text: "An e-commerce operational analytics workflow that integrates transactional data to investigate revenue, seller reliability, logistics bottlenecks and customer satisfaction.",

    tech: "Python · Pandas · OpenPyXL · Matplotlib · Seaborn · Jupyter",

    flow: [
      "Nine Excel sheets",
      "Data profiling and cleaning",
      "Geographic aggregation",
      "Multi-table integration",
      "Operational and customer analytics"
    ],

    metric: ["113,314", "rows in integrated master table"],

    notes: [
      [
        "Data integration",
        "Audits nine worksheets, cleans dates and product fields, standardizes strings and integrates orders, items, customers, sellers, products, categories and reviews. The notebook reports 113,314 rows and 31 columns in the resulting master table."
      ],
      [
        "Geographic processing",
        "Aggregates 1,000,163 geolocation records into 19,015 ZIP-prefix groups as a separate preprocessing step."
      ],
      [
        "Business analytics",
        "Engineers actual and estimated delivery duration, delay and order-item value; analyzes revenue trends, seller performance, review scores and regional demand. Master-table metrics are row-level, not necessarily unique-order metrics."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/ankithahathwar/dataquest_apex"]
    ]
  },


  // 08. AI Concierge
  // 08. Agent Boutique
  {
    domain: "AI & Machine Learning",
    title: "Agent Boutique: Agentic AI & E-Commerce RAG Platform",
    status: "Full-stack prototype",

    text: "A full-stack agentic e-commerce platform combining LLM function calling, semantic product retrieval and conversational garment customization. Integrates a React storefront with a FastAPI backend, multi-model inference fallback and persistent order management.",

    tech: "Python · FastAPI · React · Vite · Groq · Qwen · GPT-OSS · Gemini Embedding 2 · PostgreSQL/pgvector · Docker · LLM-as-a-judge",

    flow: [
      "Customer query and session context",
      "LLM reasoning and tool calling",
      "Semantic retrieval / SQL fallback",
      "Context-grounded LLM response",
      "Interactive frontend actions",
      "Product customization and order persistence"
    ],

    metric: ["22", "scenarios in the API-level evaluation suite"],

    notes: [
      [
        "Agentic architecture",
        "Uses native LLM function calling and a bounded iterative tool-execution loop to dynamically retrieve catalog information. Maintains multi-turn session memory and incorporates prompt-based scope guardrails and ambiguity clarification."
      ],
      [
        "Retrieval and data infrastructure",
        "Generates 3,072-dimensional Gemini embeddings for product and fabric content, combining pgvector cosine-distance search with SQL metadata filtering and keyword-search fallback. Includes catalog ingestion, embedding generation and missing-embedding synchronization pipelines."
      ],
      [
        "Inference reliability",
        "Implements automatic model switching across three Groq-hosted Qwen and GPT-OSS models to handle API rate limits and recoverable inference errors."
      ],
      [
        "Agent-driven frontend integration",
        "Translates LLM-generated links into interactive React state changes, enabling product previews, garment selection, fabric and lining customization, and cart management through a conversational interface."
      ],
      [
        "Backend and deployment",
        "Implements FastAPI REST endpoints for catalog retrieval, conversational interactions and order submission. Persists product configurations and order records in PostgreSQL, with Docker Compose for containerization and Vercel and Render deployment configurations."
      ],
      [
        "AI evaluation",
        "Implements an automated 22-scenario evaluation framework targeting the deployed conversational API. Combines catalog validation and LLM-as-a-judge scoring to assess retrieval performance, groundedness, answer relevance, ambiguity clarification and off-topic query refusal."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/ankithahathwar/Agents_For_E-Business"],
      ["Demo", "https://agents-for-e-business.vercel.app?_vercel_share=Px06XqBZJP3voyAorKNH6IA00c5BJ8g8"]
    ]
  },

  // 09. Shot Placement Detection
  {
    domain: "AI & Machine Learning",
    title: "Shot Placement Detection System",

    text: "A hybrid YOLOv8 and classical computer vision system that detects marks on 10 m air-pistol sporting targets and maps their image positions to real-world millimetre coordinates.",

    tech: "Python · YOLOv8 · OpenCV · Roboflow · NumPy",

    flow: [
      "Target image",
      "YOLOv8 detection",
      "OpenCV target contours",
      "360-ray radial calibration",
      "Millimetre coordinates"
    ],

    metric: ["95.1%", "mAP@50 (94.1% precision)"],

    notes: [
      [
        "Detection pipeline",
        "Combines YOLOv8 object detection with OpenCV target localization and calibration to extract mark locations relative to the target centre."
      ],
      [
        "Geometric calibration",
        "Uses 360-ray radial profile scanning with median filtering for robust target-boundary estimation and conversion of pixel offsets to physical millimetres."
      ],
      [
        "Evaluation",
        "Reported 95.1% mAP@50 and 94.1% precision on ScattDB target-image evaluation. These metrics describe detection performance, not coordinate measurement error."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/ankithahathwar/shot-placement-detection"]
    ]
  },


  // 10. Shooting Error Analysis
  {
    domain: "AI & Machine Learning",
    title: "Shooting Error Analysis Using Deep Learning",

    text: "A custom YOLOv8 computer vision project exploring recognition of four labeled error categories in sporting-shooting images, with dataset preparation, model training and comparative evaluation.",

    tech: "Python · YOLOv8 · Ultralytics · PyTorch · Intel Extension for PyTorch · Intel Arc XPU · Roboflow",

    flow: [
      "Labeled image dataset",
      "Cleaning and augmentation",
      "YOLOv8 training",
      "Fine-tuning and comparison",
      "Validation and confusion matrices"
    ],

    notes: [
      [
        "Model development",
        "Includes custom YOLOv8n training, four labeled categories, data preparation, raw and comparative baseline training scripts, and checkpoint-based fine-tuning."
      ],
      [
        "GPU engineering",
        "Adapts the training workflow to Intel Arc XPU with PyTorch and Intel Extension for PyTorch, addressing CUDA-specific assumptions and training stability."
      ],
      [
        "Evaluation",
        "Includes validation and test scripts, confusion-matrix generation and two saved model checkpoints. No numerical accuracy is claimed without a verified evaluation report."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/ankithahathwar/Shooting_Error_Analysis"]
    ]
  },


  // 11. PDF Indexer
  {
    domain: "AI & Machine Learning",
    title: "PDF Indexer: Hierarchical Document Structure Extraction",

    text: "A document intelligence pipeline that converts PDF text into a structured, hierarchical JSON index with section titles, page ranges and node identifiers.",

    tech: "Python · PyPDF2 · LiteLLM · Regular expressions · JSON · LLM-based verification",

    flow: [
      "PDF text extraction",
      "Table of contents detection",
      "LLM structure extraction",
      "Page-level verification",
      "Hierarchical JSON index"
    ],

    notes: [
      [
        "Adaptive document parsing",
        "Handles documents with a table of contents with page numbers, without page numbers, or with no table of contents. Uses physical page tags when inferring section locations."
      ],
      [
        "Structure and verification",
        "Extracts section codes and page references, checks titles against assigned page text using an LLM, assigns page ranges and builds a nested tree with unique node IDs."
      ],
      [
        "Reliability and scope",
        "Includes JSON parsing and retry handling for rate limits. The current implementation extracts embedded PDF text; scanned-image OCR is not implemented."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/ankithahathwar/pdf_indexer"]
    ]
  },


  // 12. SRAC
  {
    domain: "Research",
    title: "SRAC: Semantic Representation-Aware Calibration",
    status: "Ongoing research",

    text: "Research exploring whether representation-space geometry can complement conventional model confidence to better characterize prediction reliability.",

    tech: "Python · Deep learning · Model fine-tuning · Confidence calibration · Representation analysis",

    flow: [
      "Model and data",
      "Fine-tuning",
      "Representation extraction",
      "Calibration conditions",
      "Reliability evaluation"
    ],

    notes: [
      [
        "Research question",
        "Investigates whether geometry in learned representation spaces can complement prediction confidence when assessing model reliability."
      ],
      [
        "Methodology",
        "Combines model fine-tuning, representation analysis and calibration evaluation to study predictive performance and confidence reliability."
      ]
    ],

    links: []
  },


  // 13. Olist Customer Satisfaction
  {
    domain: "AI & Machine Learning",
    title: "Investigating the Drivers of Customer Satisfaction on the Olist Platform using Predictive Modeling",
    status: "Academic ML project",

    text: "A supervised learning and business analytics study of customer satisfaction using Brazilian e-commerce order, customer, review, payment and product data.",

    tech: "Python · Logistic Regression · Decision Tree · Random Forest · Model evaluation",

    flow: [
      "Olist order data",
      "Preprocessing and features",
      "Model comparison",
      "Model evaluation",
      "Business insights"
    ],

    notes: [
      [
        "Model development",
        "Compared Logistic Regression, Decision Tree and Random Forest models to predict customer satisfaction; selected Random Forest in the documented project workflow."
      ],
      [
        "Interpretability",
        "Used confusion matrices, ROC/AUC and feature importance to examine model behaviour and factors such as delivery delay, order value and payment characteristics."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/ankithahathwar/Olist_Analysis"]
    ]
  },


  // 14. Air Quality Index
  {
    domain: "Data Engineering & Analytics",
    title: "Air Quality Analysis & Risk Assessment",

    text: "An environmental data science project analyzing pollution patterns across Indian cities, using missing-data treatment, dimensionality reduction and exploratory risk scoring.",

    tech: "Python · Pandas · NumPy · Scikit-learn · Matplotlib · Seaborn · PCA",

    flow: [
      "Air quality observations",
      "Interpolation and imputation",
      "Exploratory analysis",
      "PCA and pollution profiling",
      "Composite risk index"
    ],

    metric: ["110+", "Indian cities analyzed (project report)"],

    notes: [
      [
        "Data quality",
        "Uses linear interpolation and mean imputation to handle missing observations in sensor time series."
      ],
      [
        "Multivariate analysis",
        "Explores correlations among 12 pollutants and uses PCA to characterize different pollution profiles."
      ],
      [
        "Risk assessment",
        "Develops an exploratory composite risk index combining pollutant exposure indicators; it is not a clinically validated health-risk model."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/ankithahathwar/Air_Quality_Index"],
      ["Report", "https://drive.google.com/file/d/12mOAvwoEtR1SeBpJ9cK3xSnfQ2ImTTje/view"]
    ]
  },


  // 15. Autonomous Trajectory
  {
    domain: "AI & Machine Learning",
    title: "Autonomous Trajectory and Safety Controller",
    status: "Team project",

    text: "A team project investigating vehicle-path forecasting and statistical safety zones using vehicle tracking and map data.",

    tech: "Python · Machine learning · Data processing · Statistical modelling",

    flow: [
      "Vehicle tracking + map data",
      "Data cleaning",
      "Hybrid forecasting model",
      "Dynamic safety zones"
    ],

    notes: [
      [
        "Data pipeline and forecasting",
        "Processes vehicle tracking and map data to support a hybrid machine learning model for vehicle-path forecasting."
      ],
      [
        "Safety framework",
        "Uses statistical modelling to generate dynamic safety zones around predicted trajectories."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/ShravyaRHegde/Trajectory"]
    ]
  }

];

// ================= PROJECT DISPLAY ORDER =================

// Interchange selected project positions
function swapProjects(titleA, titleB) {
  const a = window.PROJECTS.findIndex(
    p => p.title === titleA
  );

  const b = window.PROJECTS.findIndex(
    p => p.title === titleB
  );

  if (a !== -1 && b !== -1) {
    [window.PROJECTS[a], window.PROJECTS[b]] =
      [window.PROJECTS[b], window.PROJECTS[a]];
  }
}

// Air Quality before DataQuest
swapProjects(
  "DataQuest Apex: NexaCart E-Commerce Analytics",
  "Air Quality Analysis & Risk Assessment"
);

// AgriShield before TRACE
swapProjects(
  "TRACE: Threat Reconnaissance & Attack-path Correlation Engine",
  "AgriShield: Blockchain-Based Parametric Crop Insurance"
);

// PDF Indexer before Shooting Error Analysis
swapProjects(
  "Shooting Error Analysis Using Deep Learning",
  "PDF Indexer: Hierarchical Document Structure Extraction"
);

// Move YOLF to AI & Machine Learning and feature it first
const yolfIndex = window.PROJECTS.findIndex(
  p => p.title === "YOLF: You Only Look Focused"
);

if (yolfIndex !== -1) {
  const [yolf] = window.PROJECTS.splice(yolfIndex, 1);

  yolf.domain = "AI & Machine Learning";

  window.PROJECTS.unshift(yolf);
}