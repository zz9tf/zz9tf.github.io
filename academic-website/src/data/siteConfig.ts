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
    "Welcome to my academic website. I am a Ph.D. student in Computer Science at the University of Texas at Arlington, advised by Prof. Junzhou Huang in the SMILE Lab. My research lies at the intersection of biomedical machine learning, multimodal representation learning, and optimization dynamics. I am particularly interested in how information is injected, aligned, and optimized across heterogeneous modalities in complex learning systems.",
    "My recent work spans computational pathology, functional genomics, and protein language models: heterogeneous aligned fusion for survival classification under missing modalities (MIDL 2026, Oral), response-space imbalance in yeast gene-deletion phenotype prediction (AAAI 2027), held-out-gene yeast knockout fitness prediction (BIBM 2026), and label-free pair acquisition for protein preference optimization (DPO).",
    "More broadly, I am interested in how foundation models—such as protein language models (ESM2, ESM-C, ESM-IF1) and large language models—encode and transfer structured information. I explore principled methods for knowledge injection, wet-lab-in-the-loop experimental design, and optimization dynamics in multi-task learning.",
    "Previously, I worked on retrieval-augmented generation for scientific QA and on efficient recommender architectures, including a low-rank feature interaction method published at CIKM 2023.",
  ],
};

// Research Interests
export const researchInterests = [
  "Multimodal Learning under Missing Modalities",
  "Computational Pathology & Biomedical AI",
  "Protein Language Models & Knowledge Injection",
  "Wet-Lab-in-the-Loop & Optimal Experimental Design",
  "Imbalanced Regression in Functional Genomics",
  "Multi-Task Optimization & Gradient Conflict",
  "Retrieval-Augmented Generation",
];

// News Items
export const newsItems = [
  {
    date: "2026",
    content:
      'Our paper "Diagnosing and Mitigating Uneven Response-Space Recovery in Yeast Gene-Deletion Phenotype Prediction" has been accepted to AAAI 2027.',
    link: "https://openreview.net/forum?id=Hui7pI3hVE",
    linkLabel: "AAAI 2027",
  },
  {
    date: "December 2026",
    content:
      "Presented our held-out-gene yeast knockout fitness paper at IEEE BIBM 2026, where I also served as a Student Volunteer, Session Chair, and high school student mentor.",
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

// Education
export const education = [
  {
    degree: "Ph.D. in Computer Science",
    institution: "University of Texas at Arlington",
    period: "Aug. 2024 - Present",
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
    authors: "Zheng, Z.; et al.",
    venue: "The 41st AAAI Conference on Artificial Intelligence (AAAI)",
    year: 2027,
    url: "https://openreview.net/forum?id=Hui7pI3hVE",
    isHighlighted: true,
    abstract:
      "We show that strong aggregate metrics in yeast gene-deletion phenotype prediction hide few-shot errors 1.3x to 8.8x larger than dense-region errors, and propose RSER (Response-Space Error-Adaptive Reweighting), which reduces few-shot MAE by 7.6% with wins on all 10 datasets across backbones and sequence representations.",
    tags: ["Imbalanced Regression", "Functional Genomics", "Yeast Phenome"],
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
    id: 5,
    title: "Protein Language Models & Wet-Lab-in-the-Loop",
    highlights: [
      "DoPAIR: domain-aware, log-determinant pair acquisition for protein stability DPO",
      "1% of measurements beats full-data ProteinDPO on ESM-IF1 (Pearson 0.680 vs. 0.668)",
      "ESM2, ESM-C, ESM-IF1, ProtT5, Mamba-PTM; LoRA and adapter-based PEFT",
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
  "I study learning dynamics in multimodal biomedical AI systems, with a focus on survival prediction and risk modeling under heterogeneous and missing-modality settings. Using data such as histopathology images, structured clinical variables, and molecular signals, I investigate how architectural design and optimization strategies transform partially observed, noisy inputs into stable and learnable decision representations.",
  "My research spans both molecular and imaging scales. At the molecular level, I fine-tune protein foundation models using more than two million sequences and inject post-translational modification (PTM) information to enhance structural and functional representation learning. At the imaging level, I analyze gradient interactions across multi-task pathology heads, characterizing structural subspace conflicts, stochastic batch-induced noise conflicts, and dominance imbalance among tasks. By studying how different gradient strategies reshape shared backbones, I seek optimization mechanisms that preserve task-relevant geometry while mitigating destructive interference.",
  "Rather than viewing multimodal learning as simple fusion, I see machine learning more broadly as a mathematical process that organizes complex, noisy real-world information into structured representations capable of supporting reliable decisions. My goal is to understand how model structure and optimization dynamics shape this transformation—how they filter noise, integrate heterogeneous signals, and amplify task-relevant information within high-dimensional spaces.",
  "Biomedical systems, with their multi-scale interactions, partial observability, and inherent uncertainty, make these structural challenges explicit. By studying how useful signals emerge and stabilize under such conditions, I aim to design AI systems that more deliberately and effectively extract what truly matters from data.",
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
    title: "Multimodal Survival & Missing Modality Learning",
    problemContext:
      "Real-world biomedical data often has naturally missing modalities (e.g., one patient has imaging but no genomics). Standard fusion assumes all modalities are present and breaks under missingness. We need alignment and robustness that work when modalities are incomplete.",
    whatWeDo:
      "We build heterogeneous aligned fusion frameworks so that representations stay comparable across modalities and missing patterns. Our MIDL work (HAF) aligns all seven HANCOCK modalities—WSI, TMA, and clinical data—into a shared latent space for head and neck cancer survival classification, reaching the best AUC (0.739) among fusion baselines and remaining stable under up to 40% random modality drop.",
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
    id: 2,
    title: "Optimization Dynamics in Multi-Task Learning",
    problemContext:
      "Multi-task and multi-objective training often suffers from gradient conflict: objectives pull parameters in different directions. How shared vs. task-specific subspaces evolve, and how that affects representation stability, is still poorly understood.",
    whatWeDo:
      "We study optimization dynamics in multi-objective settings—how gradient conflict manifests, how parameter subspaces (shared vs. private) evolve during training, and how this affects representation quality in biomedical models. The goal is to design training and architecture choices that improve alignment and stability.",
    image: "/research-themes/optimization-dynamics.png",
    papers: [],
  },
  {
    id: 3,
    title: "Information Injection in Foundation Models",
    problemContext:
      "Foundation models (e.g., protein models, LLMs) encode huge amounts of structure. Injecting new information or aligning latent spaces in a principled way, especially without full supervision, remains an open challenge.",
    whatWeDo:
      "We study how to inject structured biological knowledge into protein language models without degrading their pretrained representations. In a wet-lab-in-the-loop setting, DoPAIR combines domain-aware budget allocation with log-determinant pair selection to decide which protein variants to measure for stability DPO, outperforming full-data ProteinDPO with only 1% of measurements.",
    image: "/research-themes/information-injection.png",
    papers: [],
  },
  {
    id: 4,
    title: "Imbalanced Regression in Functional Genomics",
    problemContext:
      "Predicting yeast gene-deletion phenotypes and knockout fitness is a large-scale regression problem with highly skewed responses. Sample-averaged training yields strong aggregate metrics while systematically missing the sparse, biologically interesting responses, and fitness of unmeasured genes must be forecast across thousands of conditions.",
    whatWeDo:
      "We diagnose uneven response-space recovery and propose RSER, an error-adaptive reweighting scheme that reduces few-shot MAE by 7.6% across 10 datasets, 4 backbones, and 3 sequence representations. For held-out genes, we combine Gene Ontology, genetic-interaction profiles, and ESM2 embeddings with condition-aware FiLM scoring to predict complete fitness profiles over 4,487 genes and 7,682 conditions.",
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
];
