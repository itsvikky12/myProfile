export type ProjectCategory = 'GenAI' | 'Vision' | 'Research';

export type LiveMockupVariant =
  | 'assistant-agent'
  | 'medical-chatbot'
  | 'face-attendance'
  | 'vit-lung-ct'
  | 'plant-vit-cnn'
  | 'apple-cnn'
  | 'rag-orchestrator'
  | 'nizwa-ml-lab';

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  year: string;
  category: ProjectCategory;
  role: string;
  summary: string;
  outcome: string;
  highlights?: string[];
  stack?: string[];
  liveMockupKey: LiveMockupVariant;
  tone: 'light' | 'dark' | 'tinted';
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  highlights: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
}

export interface CompetencyGroup {
  category: string;
  skills: string[];
}

export interface ResearchPublication {
  id: string;
  title: string;
  venue: string;
  year: string;
  type: string;
  focus: string;
  highlights: string[];
}

export const HERO_PORTRAIT_URL = '/src/assets/images/hero_portrait_vikky.png';

export const PROFILE_INFO = {
  name: 'VIKKY',
  displayName: 'Mr. VIKKY',
  role: 'AI Engineer & Data Scientist',
  location: 'Meerut, India',
  phone: '+91 8869087750',
  email: 'vikky20018@gmail.com',
  currentRole: 'AI Engineer at University of Nizwa, Oman',
  summary:
    'Results-driven Data Scientist with hands-on experience in building predictive models, conducting statistical analyses, and creating data-driven solutions. Skilled in Python, SQL, TensorFlow, and Power BI, with expertise in machine learning, deep learning, and data visualization. Proficient in developing end-to-end machine learning models and deploying scalable solutions across diverse domains.',
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'personal-ai-assistant',
    title: 'Personal AI Assistant Agent',
    client: 'AI Agent System',
    year: '2025',
    category: 'GenAI',
    role: 'AI / ML Engineer',
    summary:
      'Developed a personalized AI assistant capable of managing user tasks, scheduling, and providing context-aware responses using natural language processing and machine learning.',
    outcome: 'Voice & text interaction, reminder setting, and external API information retrieval with user-privacy focus.',
    highlights: [
      'Implemented voice/text interaction, reminder setting, and information retrieval through integration with external APIs.',
      'Built using Python and deep learning frameworks (TensorFlow/PyTorch), leveraging transformer-based models for enhanced understanding and dialogue management.',
      'Designed for multi-platform deployment with a focus on user privacy and customization.',
    ],
    stack: ['Python', 'TensorFlow', 'PyTorch', 'Transformers', 'NLP', 'External APIs'],
    liveMockupKey: 'assistant-agent',
    tone: 'light',
  },
  {
    id: 'medical-ai-chatbot',
    title: 'Generative AI Agent Medical Chatbot',
    client: 'Healthcare GenAI',
    year: '2025',
    category: 'GenAI',
    role: 'LLM & Prompt Engineer',
    summary:
      'Developed an intelligent medical chatbot leveraging Generative AI and large language models (LLMs) to provide symptom analysis and preliminary health advice.',
    outcome: 'Multi-turn clinical dialogue handling with custom domain-specific prompt engineering.',
    highlights: [
      'Implemented using OpenAI GPT models and Hugging Face Transformers with custom prompt engineering for domain-specific responses.',
      'Designed the system to handle multi-turn conversations, ensuring interactive and user-friendly experiences.',
    ],
    stack: ['OpenAI GPT', 'Hugging Face Transformers', 'LLMs', 'Prompt Engineering', 'Python'],
    liveMockupKey: 'medical-chatbot',
    tone: 'tinted',
  },
  {
    id: 'face-attendance-dl',
    title: 'Face Attendance System using Deep Learning',
    client: 'Computer Vision Pipeline',
    year: '2024',
    category: 'Vision',
    role: 'Deep Learning Engineer',
    summary:
      'Developed a real-time face recognition-based attendance system using Convolutional Neural Networks (CNN) and OpenCV.',
    outcome: 'Automated real-time video identity verification and SQL attendance logging with minimal false positives.',
    highlights: [
      'Implemented face detection and recognition using pretrained models (FaceNet / Haar Cascades) for accurate identity verification.',
      'Automated attendance logging and storage using Python, integrated with MySQL / SQLite.',
      'Improved efficiency and accuracy over traditional methods, with real-time video processing and minimal false positives.',
    ],
    stack: ['Python', 'CNN', 'OpenCV', 'FaceNet', 'Haar Cascades', 'MySQL / SQLite'],
    liveMockupKey: 'face-attendance',
    tone: 'dark',
  },
  {
    id: 'vit-lung-ct',
    title: 'Multi-Scale Vision Transformer for Lung CT',
    client: 'IJERT.ORG Publication',
    year: '2025',
    category: 'Research',
    role: 'Lead Researcher & Author',
    summary:
      'Multi Scale Vision Transformer Framework for Lung Module Malignancy Assessment Using CT Imaging.',
    outcome: 'Published at International Journal of Engineering Research & Technology (IJERT.ORG).',
    highlights: [
      'Designed a multi-scale Vision Transformer architecture for CT imaging feature extraction.',
      'Focused on automated lung nodule/module malignancy assessment.',
    ],
    stack: ['Vision Transformer', 'Medical CT Imaging', 'Deep Learning', 'PyTorch'],
    liveMockupKey: 'vit-lung-ct',
    tone: 'dark',
  },
  {
    id: 'plant-vit-cnn',
    title: 'Explainable ViT-CNN for Plant Diseases',
    client: 'CISES-2025 Conference',
    year: '2025',
    category: 'Research',
    role: 'Author & ML Researcher',
    summary:
      'Explainable Vision Transformer Enabled Convolutional Neural Network for Plant Disease Classification.',
    outcome: 'Published at the International Conference on Smart Grids (CISES-2025).',
    highlights: [
      'Combined Vision Transformer global attention with Convolutional Neural Network local feature extraction.',
      'Integrated explainability for transparent plant disease classification.',
    ],
    stack: ['Explainable AI', 'Vision Transformer', 'CNN', 'Classification'],
    liveMockupKey: 'plant-vit-cnn',
    tone: 'light',
  },
  {
    id: 'apple-leaf-cnn',
    title: 'Apple Leaf Disease Detection via CNN',
    client: 'CISES-2025 Conference',
    year: '2025',
    category: 'Vision',
    role: 'Author & DL Researcher',
    summary:
      'Deep Learning-Based Detection and Classification of Apple Leaf Diseases via CNN Models.',
    outcome: 'Published at the International Conference on Smart Grids (CISES-2025).',
    highlights: [
      'Evaluated Convolutional Neural Network architectures for automated agricultural leaf disease detection.',
    ],
    stack: ['CNN', 'Image Classification', 'TensorFlow', 'OpenCV'],
    liveMockupKey: 'apple-cnn',
    tone: 'light',
  },
  {
    id: 'nizwa-ai-engineering',
    title: 'Academic & Industrial AI Applications',
    client: 'University of Nizwa, Oman',
    year: '2025 — Present',
    category: 'GenAI',
    role: 'AI Engineer',
    summary:
      'Collaborated with a 6-member cross-functional team to design, optimize, and deploy AI/ML models for image classification, NLP, and recommendation systems.',
    outcome: 'Optimized TensorFlow / PyTorch deep learning pipelines across academic and industrial projects.',
    highlights: [
      'Collaborated with a 6-member cross-functional team to design and develop AI-powered applications.',
      'Designed, developed, and deployed AI/ML models for image classification, NLP, and recommendation systems.',
      'Built and optimized deep learning pipelines using TensorFlow / PyTorch to improve model accuracy and efficiency.',
      'Collaborated with faculty and research teams to integrate AI solutions into academic and industrial projects.',
    ],
    stack: ['TensorFlow', 'PyTorch', 'NLP', 'Image Classification', 'Recommendation Systems'],
    liveMockupKey: 'nizwa-ml-lab',
    tone: 'tinted',
  },
  {
    id: 'rag-agentic-workflows',
    title: 'Agentic RAG & Workflow Automation',
    client: 'LLM Engineering Stack',
    year: '2025',
    category: 'GenAI',
    role: 'Generative AI Engineer',
    summary:
      'End-to-end Retrieval-Augmented Generation, agentic orchestration, and vector search pipelines built with LangChain, LangGraph, LlamaIndex, FAISS, ChromaDB, and n8n.',
    outcome: 'Scalable API-integrated LLM workflows and containerized deployment with Docker.',
    highlights: [
      'RAG pipelines using LangChain, LangGraph, LlamaIndex, FAISS, and ChromaDB.',
      'Fine-tuning, prompt engineering, and OpenAI / Hugging Face model integration.',
      'n8n AI workflow automation, API integration, and Dockerized deployment.',
    ],
    stack: ['LangChain', 'LangGraph', 'LlamaIndex', 'FAISS', 'ChromaDB', 'n8n', 'Docker'],
    liveMockupKey: 'rag-orchestrator',
    tone: 'dark',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: '10/01/2025 — Present',
    role: 'AI Engineer',
    company: 'University of Nizwa, Oman',
    highlights: [
      'Collaborated with a 6-member cross-functional team to design and develop AI-powered applications.',
      'Designed, developed, and deployed AI/ML models for image classification, NLP, and recommendation systems.',
      'Built and optimized deep learning pipelines using TensorFlow / PyTorch to improve model accuracy and efficiency.',
      'Collaborated with faculty and research teams to integrate AI solutions into academic and industrial projects.',
    ],
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    period: 'Aug 2023 — Aug 2025',
    degree: 'M.Tech in Computer Science',
    institution: 'Meerut Institute of Engineering and Technology, Meerut',
  },
  {
    period: 'Aug 2018 — Aug 2022',
    degree: 'B.Tech in Computer Science',
    institution: 'Sir Chhotu Ram Institute of Engineering and Technology, Meerut',
  },
];

export const CORE_COMPETENCIES: CompetencyGroup[] = [
  {
    category: 'Programming',
    skills: ['Python', 'C/C++', 'SQL'],
  },
  {
    category: 'Data Analysis',
    skills: ['Pandas', 'NumPy', 'Scikit-learn'],
  },
  {
    category: 'Data Visualization',
    skills: ['Matplotlib', 'Seaborn', 'Tableau', 'Power BI'],
  },
  {
    category: 'Machine Learning',
    skills: [
      'Supervised Learning',
      'Unsupervised Learning',
      'Reinforcement Learning',
      'Transfer Learning',
      'Deep Learning (CNN, RNN)',
    ],
  },
  {
    category: 'Deep Learning Frameworks',
    skills: ['TensorFlow', 'PyTorch', 'OpenCV'],
  },
  {
    category: 'Generative AI & LLM Engineering',
    skills: [
      'Large Language Models (LLMs)',
      'Transformers',
      'GPT',
      'Diffusion Models',
      'Prompt Engineering',
      'Fine-tuning',
      'OpenAI API',
      'Hugging Face Transformers',
      'Retrieval-Augmented Generation (RAG)',
      'LangChain',
      'LangGraph',
      'LlamaIndex',
      'Vector Databases (FAISS, ChromaDB)',
      'Agentic AI Workflows',
    ],
  },
  {
    category: 'Automation & AI Orchestration',
    skills: ['n8n', 'AI Workflow Automation', 'API Integration'],
  },
  {
    category: 'Big Data & Infrastructure',
    skills: ['Docker'],
  },
  {
    category: 'Web Development',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Version Control',
    skills: ['Git', 'GitHub'],
  },
];

export const RESEARCH_PUBLICATIONS: ResearchPublication[] = [
  {
    id: 'lung-vit-ijert',
    title: 'Multi Scale Vision Transformer Framework for Lung Module Malignancy Assessment Using CT Imaging',
    venue: 'International Journal of Engineering Research & Technology (IJERT.ORG)',
    year: '2025',
    type: 'Journal Publication',
    focus: 'Medical Imaging · Multi-Scale Vision Transformer',
    highlights: [
      'Applies a multi-scale Vision Transformer framework to CT imaging for lung malignancy assessment.',
      'Captures fine-grained local nodule morphology alongside global contextual cues across scales.',
    ],
  },
  {
    id: 'plant-explainable-vit',
    title: 'Explainable Vision Transformer Enabled Convolutional Neural Network for Plant Disease Classification',
    venue: 'International Conference on Smart Grids (CISES-2025)',
    year: '2025',
    type: 'Conference Paper',
    focus: 'Explainable AI · Hybrid ViT + CNN',
    highlights: [
      'Combines Convolutional Neural Networks with Vision Transformer attention for accurate plant disease classification.',
      'Incorporates explainability mechanisms to make model predictions interpretable for agricultural diagnostics.',
    ],
  },
  {
    id: 'apple-leaf-cnn',
    title: 'Deep Learning-Based Detection and Classification of Apple Leaf Diseases via CNN Models',
    venue: 'International Conference on Smart Grids (CISES-2025)',
    year: '2025',
    type: 'Conference Paper',
    focus: 'Computer Vision · CNN Classification',
    highlights: [
      'Designs and evaluates CNN-based deep learning models for detecting and classifying apple leaf diseases.',
      'Demonstrates automated visual inspection pipelines suitable for scalable crop health monitoring.',
    ],
  },
];
