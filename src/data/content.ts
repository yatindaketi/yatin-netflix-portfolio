export type PortfolioLink = {
  label: string;
  href: string;
};

export type PortfolioCard = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  href?: string;
  /** Optional banner image displayed at top of the detail modal. Put files in public/. */
  imageSrc?: string;
  /** Optional banner image alt text. */
  imageAlt?: string;
  /** Extra paragraphs shown in the detail modal (use \\n for breaks). */
  detail?: string;
  /** Bullet list in the modal (e.g. impact, stack, outcomes). */
  highlights?: string[];
  /** Extra buttons in the modal (GitHub, demo, paper). Avoid duplicating the same URL as `href`. */
  links?: PortfolioLink[];
  gradient: string;
};

/** URLs shown as action buttons in the detail modal. */
export function getCardActionLinks(item: PortfolioCard): PortfolioLink[] {
  const seen = new Set<string>();
  const result: PortfolioLink[] = [];

  if (item.href) {
    const http = item.href.startsWith("http");
    seen.add(item.href);
    result.push({
      label: http ? "Open link" : "Open",
      href: item.href,
    });
  }

  for (const link of item.links ?? []) {
    if (seen.has(link.href)) continue;
    seen.add(link.href);
    result.push(link);
  }

  return result;
}

export const profile = {
  name: "YATIN DAKETI",
  title: "SWE · ML Engineer · Data Scientist | Agentic AI & LLMs | Python · SQL · PyTorch | MS CS @ ASU (4.0) | New Grad 2026",
  tagline:
    "DL entusiast",
  ctaPrimary: { label: "View experience", href: "/experience" },
  ctaSecondary: { label: "Browse projects", href: "/projects" },
  ctaTertiary: { label: "View publications", href: "/publications" },
};

export const experience: PortfolioCard[] = [
  {
    id: "e1",
    title: "Graduate Service Assistant",
    subtitle: "VRP LAB - ASU · March 2025 — Present",
    description:
      "AI Research in medical industry",
    imageSrc: "/images/Screenshot 2026-04-06 at 15.31.56.png",
    highlights: [
      "Built a two-stage 3D detection pipeline (detection + pixel-wise clustering) for cerebral microbleed identification in MRI scans, reaching 96% precision — a clinically meaningful result in collaboration with Mayo Clinic. ",
      "Improved MEDYOLO's detection capability by 65% by integrating the FRST channel; fine-tuned MEDSAM2 via LoRA and SAM decoder adapters to reduce false negatives in medical segmentation.",
      "Invented a patch-wise training strategy that boosted segmentation accuracy by 20% with RAM-caching to cut runtime — now the lab's standard training approach.",
      "Engineered a multimodal Clinical Skills Assessment pipeline on 340 clinical videos, combining BERT (text) and I3D-RGB (video) features with MSTCN/ASFormer architectures for action segmentation.",
      "Designed an LLM-based reporting layer using Llama-3.1-8B and quantized DeepSeek/Qwen variants (handling up to ~160GB GPU footprint via half-bit quantization) that auto-generates clinician feedback by comparing predicted vs. expected task timelines.",
    ],
    tags: ["Deep learning Archietcture", "LLM finetuning", "GPU training"],
    gradient: "from-red-700/90 to-rose-900/80",
  },
  {
    id: "e2",
    title: "Research Intern",
    subtitle: "Samsung R&D · July 2022 — July 2023",
    description:
      "Research....",
    imageSrc: "/images/Screenshot 2026-04-06 at 15.33.10.png",
    highlights: [
      "Designed an end-to-end image personalization pipeline using state-of-the-art diffusion models with text embedding injection — enabling user-specific image translation without retraining.",
      "Implemented and benchmarked image segmentation, captioning, and text-to-image modules as a modular pre-processing stack, studying how parameter changes propagate through deep diffusion architectures.",
      "Led end-to-end data collection from 70 participants via Samsung smartwatch sensors; processed multivariate time-series signals to build a real-time emotion classification system.",
      "Achieved 93.75% accuracy with an MLP model deployed directly on-device, enabling zero-shot emotion prediction without server round-trips.",
      "Built two Android Studio apps — one for sensor data collection, one for live inference — backed by Firebase for real-time data streaming and storage."
    ],
    tags: ["Android", "Kotlin", "Diffusion"],
    gradient: "from-amber-600/90 to-orange-800/80",
  },

];

export const projects: PortfolioCard[] = [
  {
    id: "p1",
    title: "Pharmacy pipeline",
    subtitle: "Automated data pipeline",
    imageSrc: '/images/Screenshot 2026-04-06 at 14.55.08.png',
    description:
      "RAG on GDPR data",
    highlights: ["Architected a Serverless Medallion Data Platform on GCP ingesting heterogeneous OpenFDA (JSON) and synthetic prescription (CSV) records into a unified BigQuery warehouse — 100% data reliability enforced via automated Python + Great Expectations quarantine gates.",
      "Pre-aggregated million-row datasets using BigQuery Dataform (SQLX) views, reducing analytical query latency by 60% — without touching the underlying raw tables",
      "Built a Natural Language → SQL interface (NL2SQL) using Gemini 1.5 Flash + LangChain with schema-grounded prompting and low-temperature sampling — generated SQL strictly anchored to validated warehouse dimensions, eliminating hallucinated queries.",
      "Deployed self-service AI agents via Vertex AI Agent Builder, cutting ad-hoc reporting backlog by 40% — executives query state-level drug spend trends in plain English, no analyst needed.",
      "Applied fine-grained IAM roles and environment variable config throughout — architected to senior production standards, not student-project defaults."
    ],

    detail: "Longer write-up for the modal: architecture, data sources, and results.",

    tags: ["GCP", "Vertex AI", "SQL"],
    gradient: "from-indigo-600/90 to-slate-900/80",
  },
  {
    id: "p2",
    title: "Audit RAG",
    subtitle: "RAG on GDPR document",
    imageSrc: "/images/Screenshot 2026-04-06 at 14.57.10.png",
    description:
      "FAISS",
    highlights: [
      "Designed and deployed a production-grade RAG microservice on AWS Fargate to automate GDPR regulatory queries end-to-end — cutting information retrieval time by 90% versus manual lookup.",
      "Solved the lost context problem in standard RAG by building a Parent-Child Indexing strategy with LangChain + FAISS: retrieval vectors are decoupled from LLM context, boosting citation accuracy by ~40%.",
      "Enforced grounded generation using AWS Bedrock (Claude 3 Sonnet) with strict L2 distance thresholds (<0.8) — zero hallucinations in high-stakes legal output, validated across GDPR document corpus.",
      "Provisioned entire infrastructure via AWS CDK (IaC), compiled for ARM64/Graviton — achieving 20% lower compute cost at x86-equivalent performance. Production-deployment ready, not a prototype.",
      "Built FastAPI backend + HTML/TypeScript frontend as a unified, containerized service — full stack from vector store to browser UI."
    ],
    tags: ["FAISS", "AWS", "IAAC"],
    links: [{ label: "Github", href: "https://github.com/yatindaketi/AuditSafe-RAG" }],
    gradient: "from-cyan-600/90 to-blue-900/80",
  },
  {
    id: "p3",
    title: "RL in Toy Grid world ",
    subtitle: "RL for kids(me)",
    imageSrc: '/images/Screenshot 2026-04-06 at 15.03.52.png',
    description:
      "Basic RL simulations for toy grid world",
    highlights: ["Implemented and benchmarked four classical search algorithms (BFS, UCS, Greedy Best-First, A*) with custom admissible heuristics — custom A* outperformed Manhattan distance baseline through measurably reduced node expansions.",
      "Designed a Q-learning agent with reward shaping, epsilon-greedy exploration, and decay strategies; validated optimal policy convergence inside a Linux/ROS simulation environment.",
      "Modeled planning problems in PDDL with downward refinement of actions — bridging symbolic AI planning and numeric RL in a single project across multiple AI paradigms.",
      "Conducted empirical performance analysis generating comparative plots of execution time and nodes expanded across varying environment sizes."],

    tags: ["PDDL", "python", "Bellman"],
    links: [{ label: "Github", href: "https://github.com/yatindaketi/programmingassignment3-yatindaketi" }],
    gradient: "from-purple-600/90 to-violet-950/80",
  },
  {
    id: "p4",
    title: "Context-Aware Health Monitoring App",
    subtitle: "Android app",
    description:
      "Android app to capture heart rate and respiratory rate",
    imageSrc: "/images/Screenshot 2026-04-06 at 15.07.10.png",
    highlights: ["Measured heart rate via camera + flash video analysis (rPPG technique) entirely on-device — no external hardware or wearable required.",
      "Estimated respiratory rate from accelerometer x/y/z-axis data over a 45-second recording interval by detecting chest movement patterns to infer breathing cycles.",
      "Stored health profiles — heart rate, respiratory rate, and 10 symptom intensity levels (0–5 scale) — in a local Room SQLite database with full CRUD support.",
      "Implemented robust camera and sensor permission handling within the Android Manifest, ensuring stable hardware access across physical Android devices."],
    tags: ["Kotlin", "android studio", "sensors"],
    links: [{ label: "Github", href: "https://github.com/yatindaketi/Context-Aware-Health-Monitoring-Android-Application-" }],
    gradient: "from-emerald-600/90 to-teal-950/80",
  },
  {
    id: "p5",
    title: "Misere Tic-Tac-Toe Android Application with Bluetooth P2P & AI ",
    subtitle: "Android app",
    imageSrc: "/images/Screenshot 2026-04-06 at 15.08.54.png",
    highlights: ["Shipped a fully serverless multiplayer Android game over Bluetooth RFCOMM sockets — offline P2P between two devices, no internet or backend server required.",
      "Implemented Minimax with Alpha-Beta pruning across three AI difficulty tiers, providing mathematically optimal move selection at the highest difficulty level.",
      "Engineered a multi-threaded network architecture with dedicated AcceptThread and ConnectedThread, decoupling blocking socket I/O from the main UI thread to prevent ANR across all Android versions.",
      "Persisted full game history and statistics in Room Database; built a responsive UI with Jetpack Compose and custom XML layouts — production-quality UX."],
    description:
      "reverse tic tac toe with AI and bluetooth shit",
    tags: ["Kotlin", "android studio", "bluetooth P2P"],
    links: [{ label: "Github", href: "https://github.com/yatindaketi/Misere-Tic-Tac-Toe-Android-Application-with-Bluetooth-P2P-AI-" }],
    gradient: "from-sky-600/90 to-blue-950/80",
  },
  {
    id: "p6",
    title: "Real-Time ID Fraud Detection System with In-Database ML Inference",
    subtitle: "Data base + ML",
    imageSrc: "/images/Screenshot 2026-04-06 at 15.10.37.png",
    description:
      "Basically inducing up CNN into SQL",
    highlights: ["Pushed CNN inference directly inside SQL query execution via custom C++ wrappers on Meta's Velox VectorFunction interface — 25–45% faster than decoupled ML/database baselines by eliminating all data movement overhead.",
      "Designed and trained a specialized PyTorch CNN achieving 100% validation accuracy detecting in-painting and crop-replace manipulations in identity documents.",
      "Managed tensor conversions and memory lifecycle within Velox's vectorized processing pipeline — queries on image data execute inside the DB engine without external serialization.",
      "Resolved Docker shared-memory constraints and PyTorch DataLoader edge cases for stable containerized inference — production-hardened, not a proof of concept."],
    tags: ["CNN", "Velox", "SQL"],

    gradient: "from-amber-500/90 to-orange-950/80",
  },
  {
    id: "p7",
    title: "AI-Driven Poetry Generation System",
    subtitle: "First RAG work",
    imageSrc: "/images/Screenshot 2026-04-06 at 15.11.59.png",
    description:
      "Bascially calling LLM to write a poem for me",
    highlights: ["Fine-tuned Hugging Face large language models (Mistral 7B, LLaMA) leveraging PyTorch and LangChain for context-aware generative text outputs",
      "Additionally connected the whole architecture to external search via DuckDuckGo API and Made neat chattable type interface with streamlit",
      "Showcased expertise in prompt engineering and scalable generative AI solutions"],
    tags: ["Langchain", "LLM", "python"],

    gradient: "from-fuchsia-600/90 to-purple-950/80",
  },
  {
    id: "p8",
    title: "Cyclone Intensity Prediction using INSAT-3D IMAGES",
    subtitle: "YOLO on cyclones",
    imageSrc: "/images/Screenshot 2026-04-06 at 15.12.55.png",
    description:
      "Detecting cyclone intensity using opencv",
    highlights: ["Built a custom INSAT-3D satellite image dataset across 5 cyclone intensity classes — performed manual cyclone eye segmentation to create precise ground truth, demonstrating end-to-end dataset ownership.",
"Trained YOLO for cyclone eye localization achieving 90% accuracy, then chained a CNN classifier to predict storm intensity — a two-stage pipeline mirroring real meteorological assessment workflows."],
    tags: ["Yolo", "opencv", "python"],
    gradient: "from-cyan-600/90 to-slate-950/80",
  },
  {
    id: "p9",
    title: "Extension of Java Minibase for Vector Data Types with LSH Forest Index",
    subtitle: "Worked my ass of for this project",
    imageSrc: "/images/Screenshot 2026-04-06 at 15.14.13.png",
    description:
      "Accomadating vectors to RDBMS beacuse why not",
    tags: ["java", "vector", "RDBMS"],
    highlights: ["Extended a full DBMS kernel with native 100-dimensional vector attribute types — wiring constructors, comparison operators, and Euclidean distance computation directly into SQL predicate evaluation.",
"Designed and implemented a complete LSH Forest index subsystem from scratch: header/inner/leaf pages, layer management, expansion iterator, and overflow chaining — enabling kNN and range scans over high-dimensional vectors inside SQL.",
"Built a Distance Join (DJoin) operator with Index Nested Loop Join support for both B-Tree and LSHF indexes, with buffering logic to stream joined tuples via get_next().",
"Bulk-loaded 50,380 tuples in ~11.1s; tuned buffer configs to achieve near-in-memory DJoin at 150 buffers: 1 read / 0 writes.",
"Shipped a persistent VectorDB CLI shell keeping database state alive across commands — enabling reproducible benchmarking across ingestion, indexing, kNN, range, and join workloads."],
    links: [{ label: "Github", href: "https://github.com/yatindaketi/VectorDB" }],
    gradient: "from-lime-500/90 to-emerald-950/80",
  },
  {
    id: "p10",
    title: "Predicting Solar Power Generation Using Machine Learning and Weather Data ",
    subtitle: "predicting solar power",
    imageSrc: "/images/Screenshot 2026-04-06 at 15.15.09.png",
    description:
      "predicting how mush solar power is generated - time series data",
    tags: ["python", "LSTM", "time series data"],
    highlights: ["Built an end-to-end forecasting pipeline (Python + SQL ingest → clean → feature engineer → model → dashboard) achieving R² = 0.998 with a hybrid ensemble of Random Forest, XGBoost, LSTM, and stacking.",
"Improved forecasting accuracy by 23% via statistical feature engineering on weather time-series variables — converting raw environmental readings into high-signal predictors.",
"Delivered interactive visualization dashboards communicating model findings and actionable insights to non-technical stakeholders."],
    gradient: "from-yellow-500/90 to-amber-950/80",
  },
  {
    id: "p11",
    title: "Analysis on Yelp Dataset ",
    subtitle: "boring insights of yelp",
    imageSrc: "/images/Screenshot 2026-04-06 at 15.16.27.png",
    description:
      "did some analysis on yelp tempe restautants",
    tags: ["python", "SQL", "visualization"],
    highlights: ["Processed and analyzed 10M+ customer reviews using PySpark and SQL with efficient ETL workflows — demonstrating comfort with big data volumes that exceed single-machine capacity.",
"Applied Pearson correlation and linear regression to identify statistically significant relationships between review sentiment, star ratings, and business performance metrics.",
"Designed Tableau dashboards surfacing actionable operational insights for non-technical stakeholders."],
    gradient: "from-rose-600/90 to-zinc-950/80",
  },
  {
    id: "p12",
    title: "Online Banking System",
    subtitle: "Bank database with proper relationships and constraints",
    imageSrc: "/images/Screenshot 2026-04-06 at 15.17.27.png",
    description:
      "did some analysis on yelp tempe restautants",
    tags: ["python", "SQL", "visualization"],
    highlights: ["Designed a normalized 8-table MySQL schema (Accounts, Customers, Login, Cards, Loans, Transaction History) using ER modeling with full PK/FK referential integrity — CASCADE and SET NULL actions for consistent state management.",
"Implemented debit/credit fund transfers with three-layer validation: transaction limits, available balance, and credit ceiling — committed atomically with paired sender/receiver audit log entries.",
"Built a credit card management flow with CVV verification and limit enforcement; a loan repayment dashboard with password validation and balance reconciliation — full core banking feature parity in a single Streamlit app.",
"Automated database setup via DDL + seed data SQL scripts for repeatable local setup; documented with ERD, use-case, and process flow diagrams."],

    gradient: "from-indigo-600/90 to-slate-950/80",
  },
  {
    id: "p13",
    title: "Online On-Duty and Medical Leave Administrative System",
    subtitle: "Structured online workflow for handling student requests",
    imageSrc: "/images/Screenshot 2026-04-06 at 15.19.10.png",
    description:
      "did some analysis on yelp tempe restautants",
    tags: ["python", "SQL", "visualization"],
    highlights: ["Centralized a SQL database managing 3,500+ student and faculty requests with automated data validation — replacing a manual approval workflow and significantly reducing processing time.",
"Built role-based dashboards displaying real-time approval metrics: request volume by department, resolution times, and bottleneck identification — enabling data-driven resource allocation.",
"Proposed and presented the system to university administration for institutional deployment — demonstrating initiative beyond coursework and real stakeholder engagement."],  
    gradient: "from-red-600/90 to-black/80",
  },
  {
    id: "p14",
    title: "Portfolio (this site)",
    subtitle: "Streaming UI",
    description:
      "A Next.js portfolio that borrows the browsing patterns you know from streaming apps.",
    tags: ["Next.js", "Tailwind"],
    gradient: "from-red-600/90 to-zinc-950/80",
  },
];

export const publications: PortfolioCard[] = [
  {
    id: "pub1",
    title: "WEARS: Wearable Emotion AI with Real-time Sensor data",
    subtitle: "2023 IEEE International Conference on Electronics, Computing and Communication Technologies (CONECCT), Bangalore, India",
    description:
      "Work at Smasung published",
    detail: "Emotion prediction is the field of study to understand human emotions. Existing methods focus on modalities like text, audio, facial expressions, etc., which could be private to the user. Emotion can be derived from the subject's psychological data as well. Various approaches that employ combinations of physiological sensors for emotion recognition have been proposed. Yet, not all sensors are simple to use and handy for individuals in their daily lives. Thus, we propose a system to predict user emotion using smartwatch sensors. We design a framework to collect ground truth in real-time utilizing a mix of English and regional language-based videos to invoke emotions in participants and collect the data. Further, we modeled the problem as binary classification due to the limited dataset size and experimented with multiple machine-learning models. We also did an ablation study to understand the impact of features including Heart Rate, Accelerometer, and Gyroscope sensor data on mood. From the experimental results, Multi-Layer Perceptron has shown a maximum accuracy of 93.75 percent for pleasant-unpleasant (high/low valence classification) moods.",
    links: [
      { label: "View on arXiv", href: "https://arxiv.org/abs/2308.11673" },
    ],
    tags: ["LLMs", "Systems", "Research"],
    gradient: "from-zinc-700/90 to-slate-950/80",
  },
  {
    id: "pub2",
    title: "Warts Disease Treatment Suggestion Using Images and Numerical Data",
    subtitle: "International Conference on Advances in Computing, Communication and Applied Informatics (ACCAI),",
    description:
      "To classify wart treatment methods, this research paper examines the effectiveness of using machine learning (ML) and deep learning algorithms in conjunction with numerical and image data. Human papillomavirus (HPV)–induced warts are a common dermatological concern. Several factors can affect the severity and spread of these lesions. Making use of both picture and numerical data, the study suggests a thorough method for classifying treatments. The paper shows that the suggested methodology is effective through thorough experimentation. The study achieves remarkable classification accuracy, specifically 91.67% for cryotherapy and 85% for immunotherapy datasets, by utilising machine learning and deep learning algorithms. Notably, accuracy rates of 76% for cryotherapy and 74% for immunotherapy are obtained by combining synthetic and raw data, demonstrating the potential benefits of integrating various data sources. The study adds a comprehensive framework that makes accurate classification of wart treatments possible. The model provides a comprehensive understanding of wart types and treatment outcomes by combining image analysis with numerical data. This creative method uses both quantitative and visual data to enable users to make well-informed decisions. All things considered, the study highlights the potential of AI and ML methods to improve the classification of wart treatments, offering dermatologists and other medical professionals a useful tool. This study is a major step towards more individualised and data- driven dermatological care strategies, which could lead to better patient outcomes and more effective treatments.",
    links: [
      {
        label: "IEEE Xplore",
        href: "https://ieeexplore.ieee.org/document/10602023",
      },
    ],
    tags: ["Deep Learning", "Vision"],
    gradient: "from-indigo-700/90 to-black/80",
  },
  {
    id: "pub3",
    title: "Understanding Cost function for Linear Regression",
    subtitle: "medium blog",
    description:
      "beginer blog",
    links: [
      {
        label: "Read on Medium",
        href: "https://medium.com/srm-mic/understanding-cost-function-for-linear-regression-e231345ed5ae",
      },
    ],
    tags: ["cost functions", "ml"],
    gradient: "from-emerald-700/90 to-zinc-950/80",
  },
];

export const resume: PortfolioCard[] = [
  {
    id: "resume",
    title: "Resume",
    subtitle: "PDF",
    description:
      "Open the résumé page to preview and download the PDF. Put your file at public/resume.pdf.",
    tags: ["Download", "PDF"],
    href: "/resume",
    gradient: "from-red-700/90 to-black/80",
  },
];
