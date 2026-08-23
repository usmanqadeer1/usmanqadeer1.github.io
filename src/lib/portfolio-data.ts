import meAsset from "@/assets/me-bw.jpg.asset.json";
import resumeAsset from "@/assets/resume.pdf.asset.json";

export const profile = {
  name: "Muhammad Usman Qadeer",
  title: "Senior AI Engineer",
  altTitles: [
    "AI/ML Engineer",
    "LLM Engineer",
    "Voice AI Engineer",
    "MLOps Engineer",
  ],
  photo: meAsset.url,
  resume: resumeAsset.url,
  email: "usmanqadeer@yahoo.com",
  phone: "+92 336 4484413",
  location: "Pakistan",
  linkedin: "https://linkedin.com/in/eemuq",
  github: "https://github.com/usmanqadeer1",
  scholar: "https://scholar.google.com/citations?user=6noGwcoAAAAJ&hl=en",
};

export const lifecycle = [
  "Research",
  "Architecture",
  "Development",
  "Deployment",
  "Optimization",
];

export const experience = [
  {
    role: "Senior AI Engineer",
    company: "Traversaal.ai",
    period: "Apr 2024 — Present",
    points: [
      "Fine-tuned LLMs across industries and used agentic RAG to improve domain-specific accuracy by 30%.",
      "Built agentic RAG pipelines with LangChain and LangGraph, raising factual reliability for enterprise clients.",
      "Cut inference latency by 40% on mobile and edge through quantization and distillation.",
      "Developed real-time voice AI with Whisper, LLaMA, LiveKit and WebRTC for end-to-end speech → reasoning → speech.",
      "Implemented MLOps with MLflow, Docker and CI/CD for tracking, versioning and automated deployment.",
    ],
  },
  {
    role: "AI Engineer",
    company: "Impulxor",
    period: "Apr 2021 — Mar 2024",
    points: [
      "Built and deployed regression, tree-based and time-series models for forecasting and demand planning at 85%+ accuracy.",
      "Automated SQL/Python ETL pipelines, reducing manual reporting effort by 40%.",
      "Shipped Power BI and Google Data Studio dashboards for KPI and model-output tracking.",
      "Ran end-to-end ML workflows over datasets exceeding 100,000+ records.",
    ],
  },
  {
    role: "AI Software Engineer",
    company: "Centre for Water Informatics & Technology, LUMS",
    period: "Sep 2018 — Apr 2021",
    points: [
      "Analysed 2000+ satellite images using NDVI to monitor crop health and land use across Pakistan.",
      "Built deep learning models on multi-temporal satellite data reaching 90% land-cover classification accuracy.",
      "Developed an AI-driven smart water system that reduced usage by 10%.",
    ],
  },
];

export const education = [
  {
    degree: "MS, Electrical Engineering",
    school: "University of Engineering and Technology, Lahore",
    year: "2022",
    detail: "CGPA 3.88/4.0 — Thesis: Deep Learning Optimization using Kronecker Product Preconditioning of SGD",
  },
  {
    degree: "BS, Electrical Engineering",
    school: "University of Engineering and Technology, Lahore",
    year: "2018",
    detail: "CGPA 3.40/4.0",
  },
];

export const expertise = [
  {
    index: "01",
    title: "LLM Engineering",
    description:
      "Fine-tuning, evaluating and shipping LLM applications with robust prompting, guardrails and structured output.",
    tags: ["Fine-Tuning", "LLaMA 3", "Evals", "Prompting", "HuggingFace"],
  },
  {
    index: "02",
    title: "Agentic RAG",
    description:
      "Retrieval-augmented and agentic pipelines with LangChain/LangGraph that lift domain accuracy and factual reliability.",
    tags: ["LangChain", "LangGraph", "ChromaDB", "Retrieval", "Grounding"],
  },
  {
    index: "03",
    title: "Voice AI",
    description:
      "Real-time multilingual voice systems streaming STT → LLM → TTS over WebRTC with low-latency turn-taking.",
    tags: ["Whisper", "LiveKit", "WebRTC", "Streaming", "TTS"],
  },
  {
    index: "04",
    title: "Model Optimization",
    description:
      "Quantization, distillation and preconditioned optimization that cut latency on mobile and edge devices by 40%.",
    tags: ["Quantization", "Distillation", "On-Device", "DPSGD", "Profiling"],
  },
  {
    index: "05",
    title: "MLOps & Deployment",
    description:
      "Reproducible training and serving with MLflow tracking, containerized FastAPI inference and CI/CD to cloud.",
    tags: ["MLflow", "FastAPI", "Docker", "AWS", "GCP"],
  },
  {
    index: "06",
    title: "Deep Learning & CV",
    description:
      "Deep learning for spatio-temporal and audio data — satellite imagery, land-cover classification and speech models.",
    tags: ["PyTorch", "TensorFlow", "Remote Sensing", "Audio", "NDVI"],
  },
];

export const projects = [
  {
    title: "Real-Time Multilingual Voicebot",
    description:
      "Multilingual voice bot built on a streaming STT → LLM → TTS pipeline, processing audio in real time over WebRTC and packaged as a modular FastAPI service.",
    tags: ["Voice AI", "WebRTC", "Whisper", "FastAPI", "Streaming"],
  },
  {
    title: "Low-Resource Multilingual LLM",
    description:
      "Domain-specific multilingual LLM for South Asian languages, with curated and balanced datasets from news, literature and user queries plus internal evaluation and demo tooling.",
    tags: ["LLM", "Multilingual", "Data Curation", "Benchmarking", "Evals"],
  },
  {
    title: "RAG-Based AI Doctor Chatbot",
    description:
      "Llama 3 1B fine-tuned on ~2000 medical QA samples with LangChain + ChromaDB retrieval, deployed on AWS Lambda and API Gateway with MLflow tracking for reproducibility.",
    tags: ["RAG", "Llama 3", "ChromaDB", "AWS Lambda", "MLflow"],
  },
  {
    title: "DeepFake Audio Detection",
    description:
      "SenseVoice front-end feature extraction with AASIST classification, reaching 98.89% accuracy and 1.11% EER, served as a containerized production FastAPI inference service.",
    tags: ["Audio AI", "AASIST", "ASVSpoof2021", "Docker", "FastAPI"],
  },
  {
    title: "Deep Learning Optimization (MS Thesis)",
    description:
      "Proposed Damped Preconditioned Stochastic Gradient Descent (DPSGD) using Kronecker product preconditioning, demonstrating significant convergence gains on neural networks.",
    tags: ["Optimization", "DPSGD", "Kronecker", "Research", "PyTorch"],
  },
];

export const stack = [
  {
    group: "Languages",
    items: ["Python", "SQL", "Java", "C"],
  },
  {
    group: "Deep Learning",
    items: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn"],
  },
  {
    group: "NLP & LLMs",
    items: ["LangChain", "LangGraph", "LlamaIndex", "spaCy", "NLTK", "RAG"],
  },
  {
    group: "Data & Analytics",
    items: ["Pandas", "NumPy", "Power BI", "Google Data Studio"],
  },
  {
    group: "MLOps & Deployment",
    items: ["MLflow", "FastAPI", "Docker", "AWS", "GCP", "Firebase"],
  },
  {
    group: "Other Tools",
    items: ["HuggingFace", "Gradio", "n8n", "Android Studio"],
  },
];

export const approach = [
  {
    title: "Research",
    description: "Grounding solutions in published methods and rigorous evaluation.",
  },
  {
    title: "Retrieval",
    description: "Agentic RAG pipelines that keep model output factual and traceable.",
  },
  {
    title: "Fine-Tuning",
    description: "Task-specific adaptation of open models on curated, balanced datasets.",
  },
  {
    title: "Optimization",
    description: "Quantization and distillation for fast, cheap inference on edge and cloud.",
  },
  {
    title: "Deployment",
    description: "Containerized FastAPI services with CI/CD to AWS, GCP and Firebase.",
  },
  {
    title: "Reproducibility",
    description: "MLflow tracking of datasets, runs and inference metrics end to end.",
  },
];

export const stats = [
  { value: 7, suffix: "+", label: "Years in AI & Software" },
  { value: 30, suffix: "%", label: "Domain Accuracy Gain via Agentic RAG" },
  { value: 40, suffix: "%", label: "Inference Latency Reduction" },
  { value: 98, suffix: "%", label: "DeepFake Audio Detection Accuracy" },
  { value: 90, suffix: "%", label: "Land Cover Classification Accuracy" },
  { value: 3, suffix: "", label: "Peer-Reviewed Publications" },
];

export const publicationMetrics = [
  { value: 3, suffix: "", label: "Published Papers" },
  { value: 40, suffix: "+", label: "Google Scholar Citations" },
  { value: 2, suffix: "", label: "IEEE Conference Papers" },
  { value: 5, suffix: "+", label: "Research Projects" },
  { value: 2, suffix: "", label: "Engineering Degrees" },
];

export const featuredPublication = {
  title:
    "UrduBench: An Urdu Reasoning Benchmark using Contextually Ensembled Translations with Human-in-the-Loop",
  venue: "arXiv:2601.21000",
  year: "2026",
  authors: "M. U. Qadeer, et al.",
  summary:
    "A reasoning benchmark for Urdu built from contextually ensembled translations with human-in-the-loop verification, enabling reliable evaluation of LLMs on a low-resource language.",
  contributions: [
    "Designed a contextual translation ensemble to preserve reasoning fidelity across languages",
    "Introduced a human-in-the-loop verification stage for benchmark quality control",
    "Established an evaluation suite for LLM reasoning in low-resource Urdu settings",
  ],
  areas: ["LLM Evaluation", "Low-Resource NLP", "Benchmarking"],
};

export const otherPublications = [
  {
    title: "Spatio-temporal Crop Classification on Volumetric Data",
    venue: "IEEE ICIP",
    year: "2021",
  },
  {
    title: "Implementation of Wireless Mesh Network for IoT based Smart Homes",
    venue: "IEEE RAEE",
    year: "2019",
  },
];

export const secondPublication = otherPublications[0];

export const researchInterests = [
  "Large Language Models",
  "Agentic AI & Retrieval",
  "Low-Resource & Multilingual NLP",
  "Deep Learning Optimization",
  "Voice & Conversational AI",
  "Spatio-Temporal Modeling",
];

export const certifications = [
  "Machine Learning — deeplearning.ai",
  "Deep Learning Specialization — deeplearning.ai",
  "TensorFlow Developer — deeplearning.ai",
  "Data Science & AI — Boston Institute of Analytics",
];

export const blogPosts = [
  { title: "Agentic RAG in Production: What Actually Moves Accuracy", tag: "RAG" },
  { title: "Shrinking LLMs: Quantization and Distillation on Edge Devices", tag: "Optimization" },
  { title: "Real-Time Voice Agents with Whisper, LiveKit and WebRTC", tag: "Voice AI" },
  { title: "Benchmarking Reasoning in Low-Resource Languages", tag: "Research" },
];
