import meAsset from "@/assets/me-bw.jpg.asset.json";
import resumeAsset from "@/assets/resume.pdf.asset.json";

export const profile = {
  name: "Muhammad Usman Qadeer",
  title: "Senior AI Engineer",
  altTitles: [
    "AI Systems Engineer",
    "Agentic AI Architect",
    "Voice AI Engineer",
    "LLM Engineer",
  ],
  photo: meAsset.url,
  resume: resumeAsset.url,
  email: "usmanqadeer@yahoo.com",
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

export const expertise = [
  {
    index: "01",
    title: "Agentic AI Systems",
    description:
      "Autonomous, multi-agent systems that reason, plan, use tools, and act with memory and goal-directed behavior.",
    tags: ["Multi-Agent", "Tool Use", "Planning", "Memory", "Orchestration"],
  },
  {
    index: "02",
    title: "Voice AI",
    description:
      "Real-time, low-latency voice agents — streaming STT, natural TTS, and conversational turn-taking for production calling systems.",
    tags: ["Real-Time STT", "TTS", "Telephony", "Low Latency", "Barge-in"],
  },
  {
    index: "03",
    title: "LLM Engineering",
    description:
      "Designing, fine-tuning, and shipping LLM-powered applications with robust prompting, evaluation, and guardrails.",
    tags: ["Fine-Tuning", "Prompting", "Evals", "Guardrails", "Structured Output"],
  },
  {
    index: "04",
    title: "RAG Systems",
    description:
      "Retrieval-augmented pipelines with hybrid search, reranking, and grounded generation over enterprise knowledge bases.",
    tags: ["Hybrid Search", "Reranking", "Embeddings", "Vector DBs", "Grounding"],
  },
  {
    index: "05",
    title: "AI Infrastructure",
    description:
      "Scalable, observable, production AI infrastructure — serving, caching, monitoring, and cost-efficient deployment.",
    tags: ["Serving", "Observability", "Caching", "Scaling", "MLOps"],
  },
];

export const projects = [
  {
    title: "Real-Time Voice AI Calling Agent",
    description:
      "Production voice agent handling inbound and outbound calls with sub-second latency, natural turn-taking, and tool-driven actions across telephony.",
    tags: ["Voice AI", "Streaming STT/TTS", "Telephony", "LLM", "WebRTC"],
  },
  {
    title: "Multi-Agent Customer Support",
    description:
      "Orchestrated agent network that triages, researches, and resolves customer queries with shared memory and human-in-the-loop escalation.",
    tags: ["Agentic AI", "Orchestration", "Memory", "Tool Use", "RAG"],
  },
  {
    title: "Enterprise RAG Platform",
    description:
      "Grounded question-answering over large private corpora with hybrid retrieval, reranking, and citation-backed responses.",
    tags: ["RAG", "Vector DB", "Reranking", "Embeddings", "Evals"],
  },
  {
    title: "AI Workflow Automation",
    description:
      "End-to-end automation layer that chains LLM reasoning with business systems to execute multi-step operational workflows reliably.",
    tags: ["Agents", "Automation", "Integrations", "Reliability", "Structured Output"],
  },
];

export const stack = [
  {
    group: "Languages",
    items: ["Python", "TypeScript", "SQL", "Bash"],
  },
  {
    group: "AI Frameworks",
    items: ["LangChain", "LangGraph", "LlamaIndex", "CrewAI", "PyTorch"],
  },
  {
    group: "AI Models",
    items: ["GPT", "Claude", "Llama", "Whisper", "Embeddings"],
  },
  {
    group: "Backend",
    items: ["FastAPI", "Node.js", "PostgreSQL", "Redis", "WebSockets"],
  },
  {
    group: "Infrastructure",
    items: ["Docker", "AWS", "Vector DBs", "CI/CD", "Observability"],
  },
];

export const approach = [
  {
    title: "Reasoning",
    description: "Systems that decompose problems and reason through multi-step decisions.",
  },
  {
    title: "Memory",
    description: "Short and long-term memory so agents retain context across interactions.",
  },
  {
    title: "Planning",
    description: "Goal-directed planning that sequences tools and actions toward outcomes.",
  },
  {
    title: "Execution",
    description: "Reliable tool use and action-taking against real business systems.",
  },
  {
    title: "Scalability",
    description: "Architectures that scale from prototype to high-throughput production.",
  },
  {
    title: "Reliability",
    description: "Evaluation, guardrails, and observability for trustworthy AI behavior.",
  },
];

export const stats = [
  { value: 7, suffix: "+", label: "Years Building Software" },
  { value: 25, suffix: "+", label: "AI Systems Developed" },
  { value: 6, suffix: "+", label: "Voice AI Projects" },
  { value: 15, suffix: "+", label: "LLM Applications Built" },
  { value: 20, suffix: "+", label: "Production Deployments" },
  { value: 30, suffix: "+", label: "Open Source Contributions" },
];

export const publicationMetrics = [
  { value: 40, suffix: "+", label: "Google Scholar Citations" },
  { value: 2, suffix: "", label: "Published Research Papers" },
  { value: 6, suffix: "+", label: "Research Projects" },
  { value: 2, suffix: "", label: "Conference Contributions" },
  { value: 4, suffix: "+", label: "Research Collaborations" },
];

export const featuredPublication = {
  title:
    "Spatio-Temporal Crop Classification Using Deep Learning on Satellite Imagery",
  venue: "IEEE ICIP",
  year: "2021",
  authors: "M. U. Qadeer, et al.",
  summary:
    "A deep learning approach for crop classification leveraging the temporal dynamics of multi-spectral satellite imagery, improving accuracy over single-frame baselines.",
  contributions: [
    "Designed a spatio-temporal model capturing seasonal crop signatures",
    "Built an end-to-end pipeline over multi-spectral satellite data",
    "Demonstrated measurable accuracy gains versus static classification",
  ],
  areas: ["Deep Learning", "Computer Vision", "Remote Sensing"],
};

export const secondPublication = {
  title: "Performance Analysis of Wireless Mesh Networks",
  venue: "RAEE",
  year: "2019",
  authors: "M. U. Qadeer, et al.",
};

export const researchInterests = [
  "Agentic AI & Autonomous Systems",
  "Large Language Models",
  "Multi-Agent Coordination",
  "Retrieval-Augmented Generation",
  "Voice & Conversational AI",
  "Distributed AI Systems",
];

export const blogPosts = [
  { title: "Designing Reliable Agentic AI Systems", tag: "Agentic AI" },
  { title: "Building Production Voice AI at Low Latency", tag: "Voice AI" },
  { title: "RAG Beyond the Demo: Grounding at Scale", tag: "RAG" },
  { title: "Evaluating LLM Applications That Actually Work", tag: "LLM Ops" },
];
