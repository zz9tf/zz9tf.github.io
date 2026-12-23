// siteConfig.ts - Central configuration file for the academic website

// Personal Information
export const personalInfo = {
  name: "Zheng Zheng",
  title: "PhD Student",
  department: "Department of Computer Science",
  institution: "University of Texas at Arlington",
  email: "zxz7934@mavs.uta.edu",
  address: {
    line: "Arlington, TX USA",
  },
  profileImage: "/profile.jpg",
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/zheng-zheng-082420217/",
    github: "https://github.com/zz9tf",
    googleScholar:
      "https://scholar.google.com/citations?user=MeADnoMAAAAJ&hl=en",
  },
  homeBlurb:
    '\"Understanding how structured information and optimization dynamics shape learning systems.\"',
};

/** Advisor information (name + homepage URL) */
export const advisor = {
  name: "Prof. Junzhou Huang",
  url: "https://ranger.uta.edu/~huang/",
};

// CV/Resume Files (PDFs must live in public/; compile zhengzheng_phd_resume.tex → zhengzheng_phd_resume.pdf)
export const resumeFiles = {
  englishCV: "/zhengzheng_phd_resume.pdf",
  chineseResume: "/简历_郑铮.pdf",
};

// About Me Section
export const aboutMe = {
  paragraphs: [
    "Welcome to my academic website. I am a Ph.D. student in Computer Science at the University of Texas at Arlington, advised by Prof. Junzhou Huang in the SMILE Lab. My research centers on wet-lab-in-the-loop machine learning and data selection: deciding which experiments to run, which samples to measure, and which data a model should learn from when biological measurements are expensive, scarce, or highly imbalanced.",
    "My current work develops DoPAIR (in preparation for ICML 2027), a label-free pair acquisition framework that chooses which protein variants to measure for stability preference optimization (DPO), matching full-data ProteinDPO with only 1% of measurements. Related work studies which responses and features a model actually learns from: response-space imbalance in yeast gene-deletion phenotype prediction (AAAI 2027), gene-level biological features for held-out-gene knockout fitness prediction (BIBM 2026), and heterogeneous aligned fusion for survival classification under missing modalities (MIDL 2026, Oral).",
    "More broadly, I am interested in closing the loop between foundation models—such as protein language models (ESM2, ESM-C, ESM-IF1)—and the laboratory, using active learning, optimal experimental design, and preference optimization to make every measurement count.",
    "Previously, I worked on retrieval-augmented generation for scientific QA and on efficient recommender architectures, including a low-rank feature interaction method published at CIKM 2023.",
  ],
};

// Research Interests
export const researchInterests = [
  "Wet-Lab-in-the-Loop Machine Learning",
  "Data Selection & Active Learning",
  "Optimal Experimental Design",
  "Preference Optimization for Protein Language Models",
  "Imbalanced Regression in Functional Genomics",
  "Multimodal Learning under Missing Modalities",
  "Retrieval-Augmented Generation",
];

// News Items
export const newsItems = [
  {
    date: "December 2026",
    content:
      "Selected as a Student Volunteer for AAAI 2027 (February 16–23, 2027, Montréal, Canada).",
    link: "https://aaai.org/conference/aaai/aaai-27/",
    linkLabel: "AAAI 2027",
  },
  {
    date: "2026",
    content:
      'Our paper "Diagnosing and Mitigating Uneven Response-Space Recovery in Yeast Gene-Deletion Phenotype Prediction" has been accepted to AAAI 2027.',
    link: "https://openreview.net/forum?id=Hui7pI3hVE",
    linkLabel: "AAAI 2027",
  },
  {
    date: "2026",
    content:
      'Co-authored paper "Decomposed Representations Mitigate the Alignment–Specificity Trade-off in Multi-Omics" has been accepted to NeurIPS 2026.',
    link: "https://neurips.cc/virtual/2026/poster/149003",
    linkLabel: "NeurIPS 2026",
  },
  {
    date: "2026",
    content:
      'Co-authored paper "GAMI: Gradient-Aligned Modality Importance for Multimodal Cancer Outcome Prediction" has been accepted to IEEE BIBM 2026.',
  },
  {
    date: "December 2026",
    content:
      "Presented our held-out-gene yeast knockout fitness paper at IEEE BIBM 2026 with a Student Travel Award, where I also served as a Student Volunteer and Session Chair.",
    link: "https://www3.cs.stonybrook.edu/~bibm2026/documents/MainConference/sec5/papers/B2333.pdf",
    linkLabel: "BIBM 2026",
  },
  {
    date: "2026",
    content:
      'Our paper "Held-Out-Gene Yeast Knockout Fitness Prediction with Gene-Level Biological Features" has been accepted to IEEE BIBM 2026.',
    link: "https://www3.cs.stonybrook.edu/~bibm2026/documents/MainConference/sec5/papers/B2333.pdf",
    linkLabel: "BIBM 2026",
  },
  {
    date: "2026",
    content:
      'Our paper "Heterogeneous Aligned Fusion for Survival Classification with Missing Modalities" has been accepted to MIDL 2026 as an Oral presentation.',
    link: "https://openreview.net/pdf?id=XjyK23sUkI",
    linkLabel: "MIDL 2026",
  },
  {
    date: "January 2025",
    content:
      'Our paper "Multiple Abstraction Level Retrieve Augment Generation" was released on arXiv.',
    link: "https://arxiv.org/abs/2501.16952",
    linkLabel: "arXiv",
  },
  {
    date: "December 2023",
    content:
      "Completed M.S. in Computer Science at Brandeis University.",
    link: "https://www.brandeis.edu/computer-science/",
    linkLabel: "Brandeis CS",
  },
  {
    date: "October 2023",
    content:
      'Our paper "FiBiNet++: Reducing Model Size by Low-Rank Feature Interaction Layer for CTR Prediction" was published at CIKM 2023.',
    link: "https://dl.acm.org/doi/10.1145/3583780.3615242",
    linkLabel: "CIKM 2023",
  },
];

// Honors & Awards
export const awards = [
  {
    title: "Student Travel Award",
    issuer: "IEEE International Conference on Bioinformatics and Biomedicine (BIBM 2026)",
    date: "Dec. 2026",
  },
];

// Education
export const education = [
  {
    degree: "Ph.D. in Computer Science",
    institution: "University of Texas at Arlington",
    period: "Aug. 2025 - Present",
    advisor: advisor.name,
    advisorUrl: advisor.url,
    status: "Ph.D. Student",
  },
  {
    degree: "M.S. in Computer Science",
    institution: "Brandeis University",
    period: "Sep. 2021 - Dec. 2023",
  },
  {
    degree: "B.S. in Geology and Geophysics",
    institution: "Missouri University of Science and Technology",
    period: "Sep. 2019 - May 2021",
  },
  {
    degree: "B.E. in Resource Exploration Engineering",
    institution: "China University of Geosciences (Beijing)",
    period: "Sep. 2016 - May 2019",
  },
];

// Publications
export interface Publication {
  id: number;
  title: string;
  authors: string;
  venue: string;
  year: number;
  doi?: string;
  pdf?: string;
  code?: string;
  arxiv?: string;
  /** Direct link to paper (PDF, OpenReview, etc.). Used when no single doi/pdf/arxiv applies. */
  url?: string;
  /** e.g. "To appear" */
  status?: string;
  /** Short topic tags for display */
  tags?: string[];
  /** Optional pipeline/figure image path under public/ (e.g. /publications/xxx.png) */
  image?: string;
  isHighlighted?: boolean;
  abstract?: string;
}

export const publications: Publication[] = [
  {
    id: 1,
    title:
      "Diagnosing and Mitigating Uneven Response-Space Recovery in Yeast Gene-Deletion Phenotype Prediction",
    authors:
      "Zheng, Z.; Miao, Y.; Yan, J.; Ma, H.; Guo, Y.; Zhang, S.; Xu, L.; Huang, J.",
    venue: "The 41st AAAI Conference on Artificial Intelligence (AAAI)",
    year: 2027,
    url: "https://openreview.net/forum?id=Hui7pI3hVE",
    isHighlighted: true,
    abstract:
      "We show that strong aggregate metrics in yeast gene-deletion phenotype prediction hide few-shot errors 1.3x to 8.8x larger than dense-region errors, and propose RSER (Response-Space Error-Adaptive Reweighting), which reduces few-shot MAE by 7.6% with wins on all 10 datasets across backbones and sequence representations.",
    tags: ["Imbalanced Regression", "Functional Genomics", "Yeast Phenome"],
  },

  {
    id: 6,
    title:
      "Decomposed Representations Mitigate the Alignment–Specificity Trade-off in Multi-Omics",
    authors:
      "Dang, T. M.; Jiang, F.; Ma, H.; Guo, Y.; Yan, J.; Li, H.; Na, S.; Zheng, Z.; Tran, T. A.; Gao, J.; Huang, J.",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    year: 2026,
    url: "https://neurips.cc/virtual/2026/poster/149003",
    isHighlighted: false,
    abstract:
      "We propose scDecomp, which decomposes co-profiled single-cell multi-omics signals into redundant, unique, and synergistic components, so one representation can serve both cross-modal alignment and modality-specific tasks.",
    tags: ["Multi-Omics", "Single-Cell", "Representation Learning"],
  },

  {
    id: 2,
    title:
      "Heterogeneous Aligned Fusion for Survival Classification with Missing Modalities",
    authors: "Zheng, Z.; Guo, Y.; Hu, X.; Miao, Y.; Ma, H.; Gao, J.; Huang, J.",
    venue: "Medical Imaging with Deep Learning (MIDL)",
    year: 2026,
    status: "Oral",
    url: "https://openreview.net/pdf?id=XjyK23sUkI",
    isHighlighted: true,
    abstract:
      "We propose Heterogeneous Aligned Fusion (HAF), which aligns all seven HANCOCK modalities (WSI, TMA, clinical, etc.) into a shared latent space for head and neck cancer survival classification, achieving the best AUC (0.739) over fusion baselines and staying stable under up to 40% random modality drop at test time.",
    tags: [
      "Multimodal Survival",
      "Missing Modalities",
      "Computational Pathology",
      "Fusion",
    ],
    image: "/publications/midl-fusion-pipeline.png",
  },

  {
    id: 3,
    title:
      "Held-Out-Gene Yeast Knockout Fitness Prediction with Gene-Level Biological Features",
    authors:
      "Zheng, Z.; Miao, Y.; Hu, X.; Ma, H.; Guo, Y.; Zhang, S.; Xu, L.; Huang, J.",
    venue: "IEEE International Conference on Bioinformatics and Biomedicine (BIBM)",
    year: 2026,
    url: "https://www3.cs.stonybrook.edu/~bibm2026/documents/MainConference/sec5/papers/B2333.pdf",
    isHighlighted: true,
    abstract:
      "We forecast complete fitness profiles of unmeasured yeast knockouts across thousands of conditions using gene-level biological features and condition-aware FiLM scoring, finding that genetic-interaction profiles carry the strongest signal and Gene Ontology adds complementary information.",
    tags: ["Functional Genomics", "Gene Ontology", "Genetic Interactions"],
  },

  {
    id: 7,
    title:
      "GAMI: Gradient-Aligned Modality Importance for Multimodal Cancer Outcome Prediction",
    authors:
      "Hu, X.; Guo, Y.; Zheng, Z.; Zhong, W.; Li, H.; Miao, Y.; Yan, J.; Ma, H.; Wu, Y.; Huang, J.",
    venue: "IEEE International Conference on Bioinformatics and Biomedicine (BIBM)",
    year: 2026,
    isHighlighted: false,
    tags: ["Multimodal Learning", "Cancer Outcome Prediction"],
  },

  {
    id: 4,
    title: "Multiple Abstraction Level Retrieve Augment Generation",
    authors: "Zheng, Z.; Ni, X.; Hong, P.",
    venue: "arXiv preprint",
    year: 2025,
    arxiv: "2501.16952",
    url: "https://arxiv.org/abs/2501.16952",
    isHighlighted: true,
    abstract:
      "We propose MAL-RAG, a retrieval-augmented generation framework that retrieves evidence at multiple abstraction levels (multi-sentence, paragraph, section, document) to mitigate context fragmentation and the 'lost-in-the-middle' effect in scientific QA.",
    tags: ["RAG", "Multi-level Retrieval", "Scientific QA"],
    image: "/publications/mal-rag-pipeline.png",
  },

  {
    id: 5,
    title:
      "FiBiNet++: Reducing Model Size by Low-Rank Feature Interaction Layer for CTR Prediction",
    authors: "Zhang, P.; Zheng, Z.; Zhang, J.",
    venue: "CIKM '23",
    year: 2023,
    doi: "10.1145/3583780.3615242",
    url: "https://dl.acm.org/doi/10.1145/3583780.3615242",
    isHighlighted: false,
    abstract:
      "We introduce a low-rank feature interaction layer to compress FiBiNet-style CTR models, substantially reducing non-embedding parameters while maintaining competitive performance.",
    tags: ["Recommender Systems", "CTR Prediction", "Model Compression"],
    image: "/publications/fibinet-pipeline.png",
  },
];

// Research Projects
export interface ResearchProject {
  id: number;
  title: string;
  description: string;
  image: string;
  team: string[];
  funding: string;
  period: string;
  highlights: string[];
}

export const researchProjects: ResearchProject[] = [
  {
    id: 1,
    title: "MAL RAG: Multiple Abstraction Level Retrieval-Augmented Generation",
    description:
      "This project focuses on developing a novel multi-scale Retrieval-Augmented Generation (RAG) algorithm that addresses key challenges in existing RAG systems. We propose a hierarchical approach that organizes documents into structured, multi-level nodes, significantly improving the quality and relevance of retrieved context for language model augmentation.",
    image: "/research-project-1.jpg",
    team: [
      "Zheng Zheng (Visiting Research Scientist)",
      "Xinyi Ni",
      "Prof. Pengyu Hong (PI)",
    ],
    funding: "Brandeis University",
    period: "April 2024 - Present",
    highlights: [
      "Designed and implemented an end-to-end RAG system pipeline encompassing data gathering, preprocessing, extraction, model deployment, and performance evaluation",
      "Collected and curated 8,000+ documents using advanced web scraping techniques and GROBID for structured parsing",
      "Created a hierarchical node structure across four abstract levels to enhance semantic context retrieval",
      "Employed Linq-Embed-Mistral for semantic splitting and Vicuna-13B with MapReduce for content distillation",
      "Improved answer correctness by 25.7% compared to traditional RAG methods based on Ragas evaluation metrics",
    ],
  },
  {
    id: 2,
    title: "FiBiNet++: Optimizing Recommendation Systems",
    description:
      "This research focuses on optimizing recommendation system models by reducing computational complexity while maintaining or improving performance. We specifically targeted the FiBiNet architecture, introducing innovations that significantly reduced model size and enhanced training efficiency.",
    image: "/research-project-2.jpg",
    team: [
      "Pengtao Zhang (PI)",
      "Zheng Zheng (Research Fellow)",
      "Junlin Zhang",
    ],
    funding: "Industry Collaboration",
    period: "2022 - 2023",
    highlights: [
      "Designed an innovative 'Low Rank Layer' to replace standard matrix operations in the feature interaction layer",
      "Transformed element-wise Hadamard product operations into more efficient inner product methods",
      "Enhanced the 'squeeze' step in the SENet structure through strategic data point grouping",
      "Conducted comprehensive benchmarking against multiple state-of-the-art models including DNN, DeepFM, xDeepFM, DCN, and others",
      "Achieved 12-16x reduction in model size with significant improvements in training and inference efficiency (37.5-81.03%)",
    ],
  },
  {
    id: 3,
    title: "Multimodal Question Answering Systems",
    description:
      "This project involved the reproduction and analysis of multimodal vision-language models, with a focus on understanding the integration of visual and textual components for effective question answering. By exploring different image resolutions and model configurations, we gained insights into optimizing multimodal systems for various applications.",
    image: "/research-project-3.jpg",
    team: ["Zheng Zheng"],
    funding: "Academic Project",
    period: "November 2024",
    highlights: [
      "Reproduced and analyzed the architecture of multimodal vision-language models like PaliGemma",
      "Fine-tuned models on benchmark datasets including VQAv2 and ScienceQA",
      "Tested different image resolutions (224px, 448px, and 896px) to optimize visual processing",
      "Developed a better understanding of how visual and textual components integrate in multimodal systems",
    ],
  },
];

// Projects page (AI Engineer / systems focus — targeting Big Tech & Pharma)
export interface AIProjectArea {
  id: number;
  title: string;
  highlights: string[];
}

export const aiProjectAreas: AIProjectArea[] = [
  {
    id: 5,
    title: "Wet-Lab-in-the-Loop Data Selection",
    highlights: [
      "DoPAIR: label-free, domain-aware budget allocation with log-determinant pair selection",
      "Chooses which protein variants to measure for stability preference optimization (DPO)",
      "Shows none of 13 pointwise active-learning strategies consistently beats random acquisition",
      "1% of measurements beats full-data ProteinDPO on ESM-IF1 (Pearson 0.680 vs. 0.668)",
      "ESM2, ESM-C, ESM-IF1, ProtT5, Mamba-PTM; LoRA and adapter-based PEFT",
    ],
  },
  {
    id: 1,
    title: "Biomedical & Computational Pathology AI",
    highlights: [
      "Heterogeneous Aligned Fusion of 7 HANCOCK modalities under missing modalities (MIDL 2026, Oral)",
      "WSI / TMA multiple instance learning (CLAM-style) and multimodal fusion pipelines",
      "Imbalanced regression for yeast gene-deletion phenotypes — RSER (AAAI 2027)",
      "Held-out-gene knockout fitness prediction with GO, GI, and FiLM scoring (BIBM 2026)",
    ],
  },
  {
    id: 2,
    title: "LLM & RAG System Engineering",
    highlights: [
      "Hierarchical RAG with multi-level document abstraction (8,000+ PDFs)",
      "Document ingestion: Grobid, LlamaIndex, Linq-Embed-Mistral, Vicuna-13B",
      "MapReduce summarization and semantic segmentation workflows",
      "RAGAS evaluation framework — 25.73% improvement over baseline",
    ],
  },
  {
    id: 3,
    title: "Large-scale Training & Optimization",
    highlights: [
      "Distributed training (DDP), mixed precision (AMP), FlashAttention",
      "Multi-task learning and gradient conflict analysis",
      "Experiment tracking and custom training loops",
    ],
  },
  {
    id: 4,
    title: "Model Efficiency & Recommender Systems",
    highlights: [
      "Low-rank feature interaction layers (FiBiNet++, CIKM 2023)",
      "12–16x model size reduction with 37.5–81% efficiency gains",
      "Benchmarking: DNN, DeepFM, xDeepFM, DCN, AutoInt, FiBiNet",
    ],
  },
];

/** AI Engineering Skills (aligned with resume; targeting Big Tech & Pharma). */
export const aiEngineeringSkills = [
  "PyTorch, TensorFlow, HuggingFace Transformers, vLLM",
  "Fine-tuning (LoRA/PEFT, adapters) & multimodal systems",
  "Preference optimization (DPO) & optimal experimental design",
  "Protein LMs: ESM2, ESM-C, ESM-IF1, ProtT5",
  "RAG systems (LlamaIndex), embedding models",
  "Distributed training (DDP), mixed precision (AMP)",
  "Large-scale data preprocessing",
  "Docker, AWS, GPU training, experiment tracking",
  "feature engineering",
  "evaluation frameworks",
];

/** Short tagline for Projects page. */
export const projectsPageTagline =
  "AI Engineer focused on biomedical ML, LLM systems, and scalable training — targeting roles at Big Tech and Pharma.";

// Teaching Experience
export const teachingExperience = [
  {
    institution: "University of Texas at Arlington",
    role: "Teaching Assistant with Prof. Marica",
    period: "Jan. 2026 - Present",
    courses: [
      "CSE-1320: Intermediate Programming (C) - Fall 2026",
      "CSE-1325: Object-Oriented Programming (Java) - Spring 2026",
    ],
  },
  {
    institution: "Brandeis Computer Science Department",
    role: "Teaching Assistant with Prof. Timothy J. Hickey",
    period: "Sep. 2022 - Dec. 2023",
    courses: [
      "COSI-10A: Introduction to Problem Solving in Python - Fall 2022 & Summer 2023",
      "COSI-153A: Mobile Application Development - Summer 2023",
      "COSI-29A: Discrete Structures - Fall 2023",
    ],
  },
];

/** Projects (1–2 strongest; kept short for CV. Main academic narrative is aiProjectAreas + researchProjects.) */
export const projects = [
  {
    title: "Multimodal QA system",
    period: "Nov. 2024",
    technologies: "LLM, Transformer, PaliGemma",
    highlights: [
      "Reproduced and analyzed multimodal vision-language models; fine-tuned on VQAv2 and ScienceQA.",
      "Tested image resolutions (224–896px) and integration of visual and textual components.",
    ],
  },
  {
    title: "Predicting Effective Arguments",
    link: "https://github.com/zz9tf/DL-Predicting-Effective-Arguments",
    period: "Mar. 2023",
    technologies: "RNN, LSTM, BERT, PyTorch",
    highlights: [
      "Trained RNN/LSTM/BERT models to classify argumentative elements in student essays.",
      "Ablation and grid search for optimal architecture; achieved best accuracy on benchmark.",
    ],
  },
];

/** Short technical skills tagline (5–8 keywords). Full list belongs in CV PDF. */
export const technicalSkills = [
  "PyTorch",
  "TensorFlow",
  "RAG & LLMs",
  "Multimodal ML",
  "Docker & AWS",
  "Python",
  "Recommendation Systems",
];

// Research page: vision + themes (narrative, "what I'm building")
export const researchVision = [
  "In biology, data is not free: every label comes from an experiment that costs time, reagents, and money. My research asks a simple question—which data should we collect, and which data should a model learn from?—and builds machine learning methods that keep the wet lab in the loop.",
  "My central project is data selection for protein engineering. Preference optimization (DPO) can steer protein language models toward more stable variants, but it needs measured pairs, and we find that standard pointwise active learning does not pick informative pairs. I develop acquisition strategies that allocate an experimental budget across protein domains and select diverse, informative pairs, so that a model trained on a small fraction of measurements matches or exceeds one trained on all of them.",
  "The same question appears in my other work from different angles. In functional genomics, aggregate metrics hide the sparse, biologically meaningful responses a model fails to learn, so I reweight training toward the response regions that matter and identify which gene-level features actually carry signal for unmeasured genes. In computational pathology, I align heterogeneous modalities so that survival models stay reliable when some data is simply not collected. Across these settings, my goal is to make every measurement count.",
];
export interface ResearchThemePaper {
  label: string;
  url: string;
}

export interface ResearchTheme {
  id: number;
  title: string;
  /** 1 short paragraph: problem / motivation */
  problemContext: string;
  /** 1 short paragraph: what we do */
  whatWeDo: string;
  /** Figure or pipeline image path under public/ */
  image?: string;
  /** 1–2 related paper links */
  papers: ResearchThemePaper[];
}

export const researchThemes: ResearchTheme[] = [
  {
    id: 1,
    title: "Wet-Lab-in-the-Loop Data Selection for Protein Engineering",
    problemContext:
      "Preference optimization (DPO) can steer protein language models toward more stable variants, but every preference pair requires wet-lab measurements. With a limited experimental budget, the key question is which variants to measure. Surprisingly, none of 13 pointwise active-learning strategies consistently beats random acquisition: individually informative variants do not yield informative preference pairs.",
    whatWeDo:
      "We develop DoPAIR, a label-free acquisition framework that selects data at the level of pairs rather than single variants. It first allocates the measurement budget across protein domains, then uses log-determinant selection to pick diverse, informative pairs within each domain. With only 1% of measurements, DoPAIR reaches Pearson 0.680 on ESM-IF1, versus 0.644 for random acquisition and 0.668 for full-data ProteinDPO, and improves 5 of 6 external benchmarks.",
    image: "/research-themes/wet-lab-data-selection.png",
    papers: [],
  },
  {
    id: 2,
    title: "Imbalanced Regression in Functional Genomics",
    problemContext:
      "Yeast gene-deletion phenotypes and knockout fitness are highly skewed. Sample-averaged training yields strong aggregate metrics while hiding few-shot errors 1.3x to 8.8x larger than dense-region errors, and the fitness of unmeasured genes must be forecast across thousands of conditions.",
    whatWeDo:
      "We introduce RSER (Response-Space Error-Adaptive Reweighting), which reduces few-shot MAE by 7.6% with wins on all 10 datasets and improves 33/40 dataset-backbone and 27/30 dataset-representation settings. For held-out genes, we combine Gene Ontology, genetic-interaction profiles, and ESM2 embeddings with condition-aware FiLM scoring, raising per-gene Pearson from 0.138 to 0.175 over 4,487 genes and 7,682 conditions.",
    image: "/research-themes/imbalanced-regression.png",
    papers: [
      {
        label: "Uneven Response-Space Recovery (AAAI 2027)",
        url: "https://openreview.net/forum?id=Hui7pI3hVE",
      },
      {
        label: "Held-Out-Gene Knockout Fitness (BIBM 2026)",
        url: "https://www3.cs.stonybrook.edu/~bibm2026/documents/MainConference/sec5/papers/B2333.pdf",
      },
    ],
  },
  {
    id: 3,
    title: "Multimodal Survival Learning under Missing Modalities",
    problemContext:
      "Clinical cohorts rarely observe every modality for every patient. Existing fusion methods implicitly assume that modality embeddings are already aligned, so misaligned or missing modalities among WSI, TMA, and clinical data propagate misleading signals into the fused representation.",
    whatWeDo:
      "We propose Heterogeneous Aligned Fusion (HAF), which aligns all seven HANCOCK modalities into a shared latent space for head and neck cancer survival classification. HAF achieves the best AUC (0.739) over late-, early-, attention-based, and bilinear-interaction fusion baselines and stays stable under up to 40% random modality drop at test time.",
    image: "/research-themes/multimodal-alignment.png",
    papers: [
      {
        label:
          "Heterogeneous Aligned Fusion for Survival Classification (MIDL 2026, Oral)",
        url: "https://openreview.net/pdf?id=XjyK23sUkI",
      },
    ],
  },
  {
    id: 4,
    title: "Multi-Level Retrieval-Augmented Generation",
    problemContext:
      "Fixed-size chunk retrieval fragments context and suffers from the lost-in-the-middle effect on long scientific documents, limiting the quality of retrieval-augmented question answering.",
    whatWeDo:
      "We build a scientific QA system that retrieves evidence at four abstraction levels, parsing 8,000+ PDFs with Grobid, LlamaIndex, and Vicuna-13B summarization, and improve RAGAS answer correctness by 25.73% over a standard RAG baseline.",
    papers: [
      {
        label: "Multiple Abstraction Level RAG (arXiv 2025)",
        url: "https://arxiv.org/abs/2501.16952",
      },
    ],
  },
];
