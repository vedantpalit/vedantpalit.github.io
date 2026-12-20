/* All site content lives here. To add an entry, append an object to the
   relevant array — the page renders everything in js/main.js.
   Set hidden: true on any entry to keep it in the file but off the page.
   Papers: imageDark: (optional) is shown instead of image: in dark mode.
   selected: true also shows the paper on the homepage; every
   visible paper is listed on publications.html, grouped by year (taken
   from the venue label, or from year: for papers without one).
   Blogs: keep the newest post first. Posts hosted on this site (relative
   url) get full cards, with image: (and imageDark: for dark mode) and date: if given, on the homepage and
   blogs.html; posts on other platforms (http url) are listed under
   "Older posts" on blogs.html only. */

const SITE = {
  name: "Vedant Palit",
  photo: "images/vp_c.jpg",
  photoFull: "images/vp.jpg",
  /* Which toy to show under the portrait: "world", "ioi", "attention" or "collab" */
  widget: "world",
  /* Updates layout: "axis" (horizontal) or "timeline" (vertical, collapsible years) */
  updates: "axis",
  /* Default sentence for the attention toy (visitors can type their own) */
  sentence: "When Vedant reads, Vedant thinks",

  /* Current positions, shown as small rows under the portrait.
     Keep org names short so rows fit the portrait width; put the
     full name in title (shown on hover). Empty array hides the block. */
  current: [
    { role: "Pre-PhD Researcher", org: "MPI for Intelligent Systems, EI", url: "https://is.mpg.de/ei", title: "Max Planck Institute for Intelligent Systems, Empirical Inference Department" },
    { role: "Researcher", org: "Jinesis Lab, UofT", url: "https://zhijing-jin.com/home/", title: "Jinesis Lab, University of Toronto" }
  ],
  bio: [
    'I am a researcher based in Tübingen, Germany, at the <a href="https://is.mpg.de/ei">Empirical Inference department</a> of the Max Planck Institute for Intelligent Systems, where I work with <a href="https://is.mpg.de/~bs">Dr. Bernhard Schölkopf</a> and, jointly, with <a href="https://zhijing-jin.com/home/">Dr. Zhijing Jin</a> of the Jinesis Lab (University of Toronto &amp; Vector Institute). I recently graduated from <a href="https://www.iitkgp.ac.in/">IIT Kharagpur</a> with a BTech in Industrial &amp; Systems Engineering and an MTech in Financial Engineering.',
    'I study how neural networks learn representations of the world and how these representations give rise to intelligent behavior. My goal is to use these insights to develop training methods that improve generalization and sample efficiency.',
    'During my undergrad, I had the opportunity to work with <a href="https://debabrota-basu.github.io/">Dr. Debabrota Basu</a> (who is also my master’s thesis advisor) at the University of Lille, members of <a href="https://health-nlp.com/people/carsten">Dr. Carsten Eickhoff</a>’s and <a href="https://ritambharasingh.com/">Dr. Ritambhara Singh</a>’s groups at the University of Tübingen and Brown University, and <a href="https://manasgaur.github.io/">Dr. Manas Gaur</a> at UMBC.',
    'Outside research, I enjoy quizzing, reading science fiction, and watching soccer, along with anime and films of almost every genre.',
    'Feel free to drop me an e-mail if you want to chat with me!'
  ],
  links: [
    {
      label: "Email",
      options: [
        { label: "MPI Tübingen", url: "mailto:vedant.palit@tuebingen.mpg.de" },
        { label: "UofT", url: "mailto:vedantpalit@cs.toronto.edu" }
      ]
    },
    { label: "CV", url: "images/Vedant_Palit_C_V_web.pdf" },
    { label: "Scholar", url: "https://scholar.google.com/citations?hl=en&user=aUL2jngAAAAJ" },
    { label: "Blog", url: "blogs.html" },
    { label: "X", url: "https://x.com/vedantpalit1008" },
    { label: "GitHub", url: "https://github.com/vedantpalit" }
  ]
};

/* type colors the timeline dot: paper (red), position (blue),
   award (amber), milestone (gray) */
const UPDATES = [
  { date: "Dec '26", type: "award", text: "Our paper <strong>“When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting”</strong> has been accepted as a <strong>Spotlight at ICLR 2027</strong>." },
  { date: "Dec '26", type: "paper", text: "Our paper <strong>“Simulating Eutopia: Revisiting Long-term Fairness with Outcomes, Performativity, and Dynamics”</strong> has been accepted to <strong>ICLR 2027</strong>." },
  { date: "Aug '26", type: "paper", text: "Our paper <strong>“How Do Linear Probes Emerge? A Circuit-Tracing Framework with Concept-Targeted Attribution”</strong> has been accepted to <strong>EMNLP 2026</strong>." },
  { date: "Aug '26", type: "paper", text: "Our paper <strong>“CLT-Forge: A Scalable Library for Cross-Layer Transcoders and Attribution Graphs”</strong> has been accepted to the <strong>EMNLP 2026 Demo Track</strong>." },
  { date: "Jul '26", type: "position", text: "Started as a <strong>Pre-PhD Researcher</strong> at the <strong>Max Planck Institute for Intelligent Systems, Tübingen</strong>." },
  { date: "Jun '26", type: "award", text: "Our paper <strong>“Simulating Eutopia: Revisiting Long-term Fairness with Outcomes, Performativity, and Dynamics”</strong> received a <strong>Spotlight at EWAF 2026</strong> (extended abstract) and was accepted to the <strong>ICML AI4LAW Workshop 2026</strong>." },
  { date: "Jan '26", type: "position", text: "Started as a <strong>Researcher</strong> at the <strong>Jinesis Lab, University of Toronto and Vector Institute</strong>." },
  { date: "Jul '25", type: "position", text: "Interned at <strong>JP Morgan and Chase</strong> in the Model Risk and Governance Review Division from May to July 2025." },
  { date: "May '25", type: "paper", text: "Our paper <strong>“Forgotten Polygons: Multimodal Large Language Models are Shape-Blind”</strong> has been accepted to <strong>ACL Findings 2025</strong>." },
  { date: "Jan '25", type: "paper", text: "Our paper <strong>“What Do VLMs NOTICE? A Mechanistic Interpretability Pipeline for Noise-free Text-Image Corruption and Evaluation”</strong> has been accepted to <strong>NAACL 2025</strong>." },
  { date: "Dec '24", type: "award", text: "Led the team of IIT Kharagpur to Gold at <strong>Adobe Image Classification Challenge</strong> (Inter IIT Tech Meet 2024)." },
  { date: "Sep '24", type: "paper", text: "Our paper <strong>“WellDunn: On the Robustness and Explainability of Language Models and Large Language Models in Identifying Wellness Dimensions”</strong> has been accepted at the <strong>EMNLP BlackBox NLP Workshop 2024</strong>." },
  { date: "Feb '24", type: "position", text: "Started as an <strong>Undergraduate Researcher</strong> at the <strong>Singh Lab and HealthNLP Lab</strong>." },
  { date: "Dec '23", type: "position", text: "Started as a <strong>Research Intern</strong> at <strong>Inria Centre, University of Lille, France</strong>." },
  { date: "Jul '23", type: "paper", text: "Our paper <strong>“Towards Vision-Language Mechanistic Interpretability: A Causal Tracing Tool for BLIP”</strong> has been accepted at the <strong>ICCV CLVL Workshop 2023</strong>." },
  { date: "Jun '23", type: "paper", text: "Our paper <strong>“Knowledge Graph Guided Semantic Evaluation of Language Models For User Trust”</strong> was accepted at <strong>IEEE CAI 2023</strong>." },
  { date: "Nov '22", type: "position", text: "Started as a <strong>Research Intern</strong> at <strong>University of Maryland, Baltimore</strong>." },
  { date: "Dec '21", type: "milestone", text: "Accepted into <strong>IIT Kharagpur</strong>." }
];

const PAPERS = [
  {
    selected: true,
    title: "When Forgetting is not Catastrophic: On the Mechanics of Spurious Forgetting",
    image: "images/fig1_x.png",
    imageDark: "images/fig1_x-dark.png",
    authors: "<strong>Vedant Palit</strong>, Florent Draye, Nicolas Zucchet, Zhijing Jin, Bernhard Schölkopf",
    badges: [{ label: "ICLR 2027", tone: "iclr" }],
    links: [
      { label: "Repo", url: "https://github.com/vedantpalit/spurious-forgetting-mechanics" },
      { label: "Paper", url: "https://arxiv.org/abs/2610.08718" }
    ]
  },
  {
    selected: true,
    title: "How Do Linear Probes Emerge? A Circuit-Tracing Framework with Concept-Targeted Attribution",
    image: "images/anchor.png",
    imageDark: "images/anchor-dark.png",
    authors: "<strong>Vedant Palit</strong>, Florent Draye, Terry Jingchen Zhang, Bernhard Schölkopf, Zhijing Jin",
    badges: [{ label: "EMNLP 2026", tone: "acl" }],
    links: [
      { label: "Repo", url: "https://github.com/vedantpalit/concept-targeted-attribution" },
      { label: "Paper", url: "https://arxiv.org/abs/2608.27510" }
    ]
  },
  {
    selected: true,
    title: "Simulating Eutopia: Revisiting Long-term Fairness with Outcomes, Performativity, and Dynamics",
    image: "images/eutopia.png",
    imageDark: "images/eutopia-dark.png",
    authors: "<strong>Vedant Palit</strong>, Udvas Das, Brahim Driss, Debabrota Basu",
    badges: [
      { label: "ICLR 2027", tone: "iclr" },
      { label: "EWAF 2026 · Spotlight", tone: "ewaf" },
      { label: "ICML AI4LAW Workshop 2026", tone: "neurips" }
    ],
    links: [
      { label: "Repo", url: "https://github.com/brahimdriss/LoanSimulator" },
      { label: "Paper", url: "https://arxiv.org/abs/2607.19389" }
    ]
  },
  {
    title: "CLT-Forge: A Scalable Library for Cross-Layer Transcoders and Attribution Graphs",
    image: "images/clt-forge.png",
    imageDark: "images/clt-forge-dark.png",
    authors: "Florent Draye, <strong>Vedant Palit</strong>, Abir Harrasse, Tung-Yu Wu, Jiarui Liu, Punya Syon Pandey, Roderick Wu, Chih-Hao Hsu, Terry Jingchen Zhang, Zhijing Jin, Bernhard Schölkopf",
    badges: [{ label: "EMNLP Demo Track 2026", tone: "acl" }],
    links: [
      { label: "Repo", url: "https://github.com/LLM-Interp/CLT-Forge" },
      { label: "Paper", url: "https://arxiv.org/abs/2603.21014" }
    ]
  },
  {
    title: "Forgotten Polygons: Multimodal Large Language Models are Shape-Blind",
    image: "images/shapeblind.png",
    imageDark: "images/shapeblind-dark.png",
    authors: "William Rudman*, Michal Golovanesky*, Amir Bar, <strong>Vedant Palit</strong>, Yann LeCun, Carsten Eickhoff, Ritambhara Singh",
    badges: [{ label: "ACL Findings 2025", tone: "acl" }],
    links: [
      { label: "Repo", url: "https://github.com/rsinghlab/Shape-Blind" },
      { label: "Paper", url: "https://arxiv.org/abs/2502.15969" }
    ]
  },
  {
    title: "What Do VLMs NOTICE? A Mechanistic Interpretability Pipeline for Noise-free Text-Image Corruption and Evaluation",
    image: "images/notice.png",
    authors: "Michal Golovanesky*, William Rudman*, <strong>Vedant Palit</strong>, Ritambhara Singh, Carsten Eickhoff",
    badges: [{ label: "NAACL 2025", tone: "acl" }],
    links: [
      { label: "Repo", url: "https://github.com/wrudman/NOTICE" },
      { label: "Paper", url: "https://aclanthology.org/2025.naacl-long.571/" }
    ]
  },
  {
    title: "WellDunn: On the Robustness and Explainability of Language Models and Large Language Models in Identifying Wellness Dimensions",
    image: "images/welldunn.png",
    imageDark: "images/welldunn-dark.png",
    authors: "Ali Mohammadi, Edward Raff, Jinendra Malekar, <strong>Vedant Palit</strong>, Francis Ferraro, Manas Gaur",
    badges: [{ label: "EMNLP 2024 · BlackBox NLP Workshop", tone: "acl" }],
    links: [
      { label: "Repo", url: "https://github.com/vedantpalit/WellDunn" },
      { label: "Paper", url: "https://aclanthology.org/2024.blackboxnlp-1.23/" }
    ]
  },
  {
    selected: true,
    title: "Towards Vision-Language Mechanistic Interpretability: A Causal Tracing Tool for BLIP",
    image: "images/mechinterpvl.png",
    imageDark: "images/mechinterpvl-dark.png",
    authors: "<strong>Vedant Palit*</strong>, Rohan Pandey*, Aryaman Arora, Paul Pu Liang",
    badges: [{ label: "ICCV 2023 · CLVL Workshop", tone: "cvf" }],
    links: [
      { label: "Repo", url: "https://github.com/vedantpalit/Towards-Vision-Language-Mechanistic-Interpretability" },
      { label: "Paper", url: "https://openaccess.thecvf.com/content/ICCV2023W/CLVL/papers/Palit_Towards_Vision-Language_Mechanistic_Interpretability_A_Causal_Tracing_Tool_for_BLIP_ICCVW_2023_paper.pdf" }
    ]
  },
  {
    title: "Knowledge Graph Guided Semantic Evaluation of Language Models For User Trust",
    image: "images/kgeval.png",
    imageDark: "images/kgeval-dark.png",
    authors: "Kaushik Roy, Tarun Garg, <strong>Vedant Palit</strong>, Yuxin Zi, Vignesh Narayanan, Amit Sheth",
    badges: [{ label: "IEEE CAI 2023", tone: "ieee" }],
    links: [
      { label: "Repo", url: "https://github.com/vedantpalit/KG-LLM" },
      { label: "Paper", url: "https://ieeexplore.ieee.org/document/10195092" }
    ]
  },
  {
    title: "Exploring The Potential of Large Language Models for Assisting with Mental Health Diagnostic Assessments",
    image: "images/kaushik_paper.png",
    imageDark: "images/kaushik_paper-dark.png",
    authors: "Kaushik Roy, Harshul Surana, Darssan Eswaramoorthi, Yuxin Zi, <strong>Vedant Palit</strong>, Ritvik Garimella, Amit Sheth",
    badges: [{ label: "ACM Trans. on Computing for Healthcare 2025", tone: "acm" }],
    links: [
      { label: "Repo", url: "https://github.com/kauroy1994/Large-Language-Models-for-Assisting-with-Mental-Health-Diagnostic-Assessments" },
      { label: "Paper", url: "https://arxiv.org/abs/2501.01305" }
    ]
  },
  {
    hidden: true,
    title: "Adaptive Federated Learning Defences via Trust-Aware Deep Q-Networks",
    image: "images/adaptive_fl.png",
    imageDark: "images/adaptive_fl-dark.png",
    authors: "<strong>Vedant Palit</strong>",
    badges: [{ label: "Under Review", tone: "review" }],
    links: [
      { label: "Repo", url: "https://github.com/vedantpalit/Adaptive-FL-DQN-Defense" },
      { label: "Preprint", url: "https://arxiv.org/abs/2510.01261" }
    ]
  }
];

const PROJECTS = [
  {
    hidden: true,
    title: "Knowledge Graph Generation from Scraped Text",
    image: "images/kgscreen.png",
    context: "AIISC Project",
    links: [{ label: "Repository", url: "https://github.com/vedantpalit/KNOWLEDGE-GRAPHS" }],
    description: "Created an automated text extraction system, for custom information extraction from an input wikipedia page followed by entity generation through parsing, named entity correlation and KG generation."
  },
  {
    hidden: true,
    title: "Image Stitching and RANSAC Line Fitting",
    image: "images/foto1_stitched.png",
    context: "Task for Autonomous Ground Vehicles Group, IIT KGP",
    links: [{ label: "Repository", url: "https://github.com/vedantpalit/AUTONOMOUS-DRIVING/tree/main/TASKS/TASK-2" }],
    description: "Constructed a pipeline of the image stitching through brute-force matching as well as KNN Association of keypoints in two images of the same scene taken from close yet different angles."
  },
  {
    hidden: true,
    title: "Kalman Filter Trajectory Determination",
    image: "images/Trajectory_Superposition.png",
    context: "Task for Autonomous Ground Vehicles Group, IIT KGP",
    links: [{ label: "Repository", url: "https://github.com/vedantpalit/AUTONOMOUS-DRIVING/tree/main/TASKS/TASK-5" }],
    description: "Developed a trajectory determination program based on the kalman filter algorithm utilising information from acceleration and position sensors to predict the next position of a vehicle."
  },
  {
    hidden: true,
    title: "Constrained Ocean Freight Optimization",
    image: "images/vrp.png",
    context: "Operations Research Lab Project",
    links: [{ label: "Repository", url: "https://github.com/vedantpalit/Ocean-Freight-Optimization" }],
    description: "Utilised and adapted the concept of capacity constrained vehicle routing to determine the optimal path to be taken by ships from a shipping company, using Gurobipy and CPLEX."
  },
  {
    hidden: true,
    title: "Lane Detection and Gamma Correction",
    image: "images/dusseldorf2_segment.png",
    context: "Task for Autonomous Ground Vehicles Group, IIT KGP",
    links: [{ label: "Repository", url: "https://github.com/vedantpalit/AUTONOMOUS-DRIVING/tree/main/TASKS/TASK-3" }],
    description: "Designed an algorithmic implementation of lane detection utilising a Gaussian blur and Gamma Correction for brightness adjustment, followed by canny edge and contour detection to detect roads in real-life images."
  }
];

/* One row per role; venues flow inline, so new venues never add rows. */
const SERVICE = [
  {
    role: "Reviewer",
    venues: [
      "ICLR (2025, 2026)",
      "NeurIPS (2026)",
      "ICML AI4GOOD Workshop (2026)",
      "NeurIPS Mechanistic Interpretability Workshop (2025)",
      "ACM SIGKDD Workshop (2024)"
    ]
  }
];

/* One pill card per post; blurb is the post's actual opening lines. */
const BLOGS = [
  {
    source: "Research",
    title: "Reading the Loop: Do looped transformers think in words internally?",
    blurb: "A looped transformer works out reasoning steps in words inside its loop, without writing them down. We read every pass of Inkling 2 Mini with a Jacobian lens…",
    url: "blogs/reading-the-loop.html",
    date: "Nov 2026",
    // transparent copies of the link-preview card, so the sky tint shows through
    image: "images/reading-the-loop-thumb.png",
    imageDark: "images/reading-the-loop-thumb-dark.png"
  },
  {
    source: "Medium",
    title: "Pruning and Merging of Tokens for Efficient VL Models",
    blurb: "Often in tasks related to computer vision and NLP, computationally expensive and memory-intensive processing becomes a hindrance towards faster model inferencing…",
    url: "https://medium.com/@vedantpalit10/pruning-and-merging-of-tokens-for-efficient-vl-models-a-review-5fa833a0c7e6",
    selected: true
  },
  {
    source: "Medium",
    title: "I-JEPA: Self-Supervised Image-Based Learning",
    blurb: "This article is aimed at discussing the methodology and contributions of a CVPR’23 paper I read very recently and found really interesting.",
    url: "https://medium.com/@vedantpalit10/i-jepa-an-improved-approach-towards-self-supervised-image-based-learning-f622a5793980",
    selected: true
  },
  {
    source: "WordPress",
    title: "A Newer Perspective towards Evolution",
    blurb: "In the last post, a major focus was drawn towards the objective of “Adapt to survive”…",
    url: "https://thenonexistentpresent.wordpress.com/2023/06/13/a-newer-perspective-towards-evolution/"
  },
  {
    source: "WordPress",
    title: "A Bridge between the Past and the Future",
    blurb: "Since this is the first official blogpost of the page, let us take a look at how can palaeontology prove to be a key for artificial intelligence development…",
    url: "https://thenonexistentpresent.wordpress.com/2023/05/27/a-bridge-between-the-past-and-the-future/"
  },
  {
    source: "WordPress",
    title: "Rebirth?",
    blurb: "I don’t know what to begin this blog post with. There has been a really long gap between the last time I wrote here and today…",
    url: "https://thenonexistentpresent.wordpress.com/2024/01/06/a-rebirth/"
  }
];
