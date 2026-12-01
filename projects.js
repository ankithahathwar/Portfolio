/* ================= YOUR PROJECTS =================
   Add new projects inside window.PROJECTS.

   Required fields:
     domain, title, text, tech, links

   Optional fields:
     status, metric, flow, notes, image

   A new domain automatically creates a filter group.
   ================================================== */

window.PROJECTS = [

  // 01. US Healthcare Performance Intelligence
  {
    domain: "Data engineering & analytics",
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


  // 02. TRACE
  {
    domain: "Cybersecurity & systems",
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
      ["GitHub", "https://github.com/VK-Amogh/TRACE"],
      ["My GitHub", "https://github.com/ankithahathwar/TRACE"]
    ]
  },


  // 03. UIDAI Data Hackathon
  {
    domain: "Data engineering & analytics",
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


  // 04. Air Quality Index
  {
    domain: "Data engineering & analytics",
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


  // 05. DataQuest Apex
  {
    domain: "Data engineering & analytics",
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


  // 06. AgriShield
  {
    domain: "Blockchain & applied ML",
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


  // 07. AI Concierge
  {
    domain: "AI & intelligent systems",
    title: "AI Concierge and E-Commerce RAG Engine",
    status: "In progress",

    text: "A retrieval-augmented e-commerce assistant over a 160-product catalogue, with query routing to control retrieval and automated evaluation of generated answers.",

    tech: "Python · FastAPI · Llama 3.1 · Gemini embeddings · PostgreSQL/pgvector · Docker · LLM-as-a-judge",

    flow: [
      "Customer query",
      "Context-aware routing",
      "Vector retrieval",
      "Llama generation",
      "Response evaluation"
    ],

    metric: ["95.45%", "reported accuracy across 22 scenarios"],

    notes: [
      [
        "Retrieval architecture",
        "Embedded catalogue content for semantic retrieval using pgvector and used a routing layer (Context Safety Net) to reduce semantic drift."
      ],
      [
        "Evaluation",
        "Built an automated LLM-as-a-judge evaluation workflow informed by RAGAS principles; reported 95.45% accuracy across 22 test scenarios. This is a scenario-level evaluation, not general-purpose model accuracy."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/ankithahathwar/Agents_For_E-Business"],
      ["Demo", "https://agents-for-e-business.vercel.app?_vercel_share=Px06XqBZJP3voyAorKNH6IA00c5BJ8g8"]
    ]
  },


  // 08. PDF Indexer
  {
    domain: "AI & intelligent systems",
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


  // 09. Shooting Error Analysis
  {
    domain: "Computer vision & applied ML",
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


  // 10. Shot Placement Detection
  {
    domain: "Computer vision & applied ML",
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


  // 11. Autonomous Trajectory
  {
    domain: "Computer vision & applied ML",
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
  },


  // 12. YOLF - Released Python Package
  {
    domain: "AI research",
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


  // 13. SRAC
  {
    domain: "AI research",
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


  // 14. Olist Customer Satisfaction
  {
    domain: "Machine learning & forecasting",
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


  // 15. AcadPortal
  {
    domain: "Software engineering",
    title: "AcadPortal: Academic Resource Organizer",
    status: "Academic team project",

    text: "A full-stack academic resource sharing application with teacher verification, role-based access and a searchable library of approved materials.",

    tech: "MongoDB · Express.js · React · Node.js · JWT · Docker",

    flow: [
      "Student upload",
      "Metadata and role checks",
      "Teacher verification",
      "Approved resource library"
    ],

    notes: [
      [
        "Resource lifecycle",
        "Students submit resources with metadata; teachers verify submissions before they appear in the shared library."
      ],
      [
        "Backend design",
        "Role-based JWT authentication and MongoDB TTL indexing support authorization and automated expiry of unverified uploads after seven days."
      ],
      [
        "Software engineering",
        "Uses a MERN application architecture, Docker tooling and an Agile/Scrum team development process."
      ]
    ],

    links: [
      ["GitHub", "https://github.com/ankithahathwar/Agile_AcademicCollaborator"],
      ["Demo", "https://agile-academic-collaborator.vercel.app"]
    ]
  },


  // 16. QR Decomposition
  {
    domain: "Academic studies",
    title: "QR Decomposition for Robot Localization",
    status: "Academic case study",

    text: "A numerical computing case study applying QR decomposition and least-squares estimation to an overdetermined sensor-fusion localization problem.",

    tech: "Linear algebra · QR decomposition · Least squares · Python / Octave",

    flow: [
      "Sensor observations",
      "QR factorization",
      "Least-squares solve",
      "Position estimate"
    ],

    notes: [
      [
        "Method",
        "Used a 6×3 observation matrix and QR factorization to formulate and solve a least-squares localization example."
      ],
      [
        "Analysis",
        "Explored residual error and the role of numerical methods in combining sensor observations; the example is not a deployed robot system."
      ]
    ],

    links: []
  },


  // 17. Data Structures
  {
    domain: "Academic studies",
    title: "Data Structures: Three Application Case Studies",
    status: "Academic case study",

    text: "An academic implementation study applying binary search trees, stacks and hash tables to practical software problems.",

    tech: "C · BST · Stacks · Hash tables · Complexity analysis",

    flow: [
      "Application problem",
      "Data structure selection",
      "Core operations",
      "Complexity analysis"
    ],

    notes: [
      [
        "Implementations",
        "Book-store management using a BST, browser navigation using stacks, and student attendance tracking using a hash table."
      ],
      [
        "Analysis",
        "Compared operations, time complexity and collision-resolution techniques including linear probing, quadratic probing and double hashing."
      ]
    ],

    links: []
  },


  // 18. UPI Payments Architecture
  {
    domain: "Academic studies",
    title: "UPI Real-Time Payments Stack",
    status: "Academic architecture study",

    text: "A FinTech systems study examining the architecture and transaction lifecycle of India's Unified Payments Interface.",

    tech: "FinTech · Payment architecture · Sequence diagrams · Systems analysis",

    flow: [
      "Payment initiation",
      "Transaction routing",
      "Bank processing",
      "Success or failure response"
    ],

    notes: [
      [
        "System analysis",
        "Studied payment participants, transaction flow, success and failure paths, architecture and the evolution of UPI."
      ],
      [
        "Market analysis",
        "Examined payment use cases and compared UPI with card-based payment systems. This is an architecture study, not a payment platform implementation."
      ]
    ],

    links: []
  }

];
