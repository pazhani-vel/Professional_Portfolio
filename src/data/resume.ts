// All data below is extracted directly from the uploaded resume.
// Nothing here is invented.

export const personal = {
  name: "B Pazhani Vel",
  roles: [
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Software Developer",
    "Artificial Intelligence and Machine Learning"
  ],
  email: "pazhanivel680@gmail.com",
  linkedin: "https://www.linkedin.com/in/pazhani-vel-b-b12929314/",
  leetcode: "https://leetcode.com/u/TAgbkPZ1ZN/",
  github: "https://github.com/pazhani-vel",
  role:"Student",
  header1:"Think",
  header2:"Solve",
  header3:"Build",
  code:"",
  summary:
    "Information Technology undergraduate at Anna University - MIT Campus Anna University, building full-stack and AI-driven applications. Experienced across the MERN stack, Python, and machine learning, with a track record of shipping projects that solve real, measurable problems — from secure issue-tracking platforms to retrieval-augmented AI assistants.",
  goal:
    "Seeking Software Development internship and full-time opportunities where I can apply full-stack engineering and machine learning skills to build reliable, high-impact products.",
};

export const education = [
  {
    institution: "Anna University - MIT Campus",
    degree: "Bachelor of Technology - Information Technology",
    duration: "July 2024 – May 2028",
    detail: "CGPA: 9.7",
  },
  {
    institution: "Shanthinikethan Mat Hr Sec School",
    degree: "10th & 12th Grade",
    duration: "June 2022 – May 2024",
    detail: "10th Grade: 94% — 12th Grade: 91%",
  },
];

export const highlights = [
  "Software Development",
  "Problem Solving",
  "Team Collaboration",
  "Continuous Learning",
];

export type Project = {
  id: string;
  name: string;
  year: string;
  description: string;
  stack: string[];
  features: string[];
  github?: string;
  live?: string;
  overview: string;
  challenges: string;
  solution: string;
  outcome: string;
  skills: string[];
};

export const projects: Project[] = [
  {
    id: "issue-resolver",
    name: "Issue Resolver",
    year: "2025",
    description:
      "Full-stack issue-tracking platform with separate user and admin roles, supporting issue creation, upvoting, and status tracking.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "bcrypt"],
    features: [
      "Secure JWT-based authentication with bcrypt password hashing",
      "Role-based protected routes separating user and admin access at API and routing level",
      "REST API with 8+ endpoints for registration, login, issue CRUD, and upvoting",
      "Centralized error handling and validation middleware",
    ],
    github: "https://github.com/pazhani-vel/Issue_Resolver_MERN",
    live: "https://cozy-yeot-4576e0.netlify.app/",
    overview:
      "A MERN-stack platform that lets users report and upvote issues while admins manage status and resolution, built as a complete role-aware system from database to UI.",
    challenges:
      "Separating user and admin permissions cleanly across both the API and frontend routing without duplicating logic.",
    solution:
      "Implemented JWT-based auth with bcrypt hashing and role-based middleware, enforcing access control at the API layer and mirroring it in protected React routes.",
    outcome:
      "A working full-stack platform with 8+ REST endpoints covering the complete issue lifecycle, from registration to resolution.",
    skills: ["React", "Node.js", "Express", "MongoDB", "JWT", "bcrypt", "REST API Design"],
  },
  {
    id: "rag-ai-assistant",
    name: "RAG-Based AI Assistant",
    year: "2026",
    description:
      "Retrieval-Augmented Generation pipeline enabling document-grounded Q&A over custom knowledge bases.",
    stack: ["Python", "LangChain", "ChromaDB", "Groq API", "HuggingFace Embeddings"],
    features: [
      "LangChain pipeline with ChromaDB vector store and HuggingFace sentence embeddings",
      "~60% reduction in LLM hallucination rate vs. vanilla GPT prompting",
      "Similarity threshold filtering to ground responses in retrieved context",
      "Sub-2-second average query response time on 50+ page documents",
    ],
    github: "https://github.com/pazhani-vel/Query_Player-RAG",
    overview:
      "A Retrieval-Augmented Generation system that grounds LLM answers in a user's own documents instead of relying on model memory alone.",
    challenges:
      "Reducing hallucinations while keeping query latency low enough for an interactive assistant experience.",
    solution:
      "Built a chunk-based indexing and top-k retrieval pipeline (k = 5) with similarity threshold filtering, grounding every response in retrieved context chunks.",
    outcome:
      "~60% fewer hallucinations than vanilla prompting, with average query response time under 2 seconds on 50+ page documents.",
    skills: ["Python", "LangChain", "ChromaDB", "Vector Search", "Prompt Engineering"],
  },
  {
    id: "student-mark-predictor",
    name: "Student Mark Predictor",
    year: "2026",
    description:
      "Regression-based system predicting student exam scores from academic and lifestyle features.",
    stack: ["Python", "Scikit-learn", "Pandas", "MLflow", "Streamlit"],
    features: [
      "Evaluated Linear Regression, Ridge, and Random Forest models",
      "Selected Linear Regression as best performer: R² = 0.815, RMSE = 7.27 on test data",
      "Interactive Streamlit app for real-time score prediction",
      "MLflow used to track experiments across model candidates",
    ],
    github: "https://github.com/pazhani-vel/Students_Mark_Predictor.git",
    overview:
      "A machine learning system that predicts exam scores from a student's academic and lifestyle data, deployed as an interactive web app.",
    challenges:
      "Selecting a model that balances accuracy and interpretability across multiple candidate algorithms.",
    solution:
      "Benchmarked Linear Regression, Ridge, and Random Forest using MLflow experiment tracking, selecting Linear Regression for the best test performance.",
    outcome:
      "Achieved an R² score of 0.815 and RMSE of 7.27, deployed via a Streamlit app for real-time predictions.",
    skills: ["Python", "Scikit-learn", "Pandas", "MLflow", "Streamlit", "Regression Modeling"],
  },
];

export const skillCategories = [
  {
    category: "Programming Languages",
    skills: [
      { name: "C++", level: 85 },
      { name: "C", level: 80 },
      { name: "Python", level: 90 },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React.js", level: 88 },
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "Bootstrap", level: 80 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 82 },
      { name: "Flask", level: 75 },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "SQL", level: 82 },
      { name: "MongoDB", level: 85 },
    ],
  },
  {
    category: "Tools & Libraries",
    skills: [
      { name: "Pandas", level: 85 },
      { name: "NumPy", level: 82 },
      { name: "Scikit-learn", level: 80 },
      { name: "TensorFlow", level: 70 },
    ],
  },
  {
    category: "Concepts",
    skills: [
      { name: "DSA", level: 88 },
      { name: "DBMS", level: 82 },
      { name: "OOPS", level: 85 },
      { name: "Machine Learning", level: 78 },
    ],
  },
];

export const certifications = [
  {
    name: "Pandas",
    org: "Kaggle",
    date: "2026",
    credentialUrl: "https://drive.google.com/file/d/1ywi6tiCcRDg8y-DiwQIj0J7F_zkKxLV2/view?usp=sharing",
  },
  {
    name: "Python for Data Science",
    org: "NPTEL",
    date: "2026",
    credentialUrl: "https://drive.google.com/file/d/1LKD8kZE_Q_SbU-O6PQ9lRL36rdWyu1zR/view?usp=sharing",
  },
  {
    name: "C++ Programming",
    org: "Udemy",
    date: "2026",
    credentialUrl: "https://drive.google.com/file/d/1Cbpu6CKW7dSV3ixPc0SaiA1TwsiIPeM5/view?usp=sharing"
  },
  {
    name: "Software Engineering Job Simulation",
    org: "Forage",
    date: "2026",
    credentialUrl: "https://drive.google.com/file/d/1gAl6muhpaCSB15M3UaLfPfRB2yZ_bmpl/view?usp=sharing"
  },
  {
    name: "Introduction to Generative AI and Agents",
    org: "Microsoft",
    date: "2026",
  },
];

export const hackathons = [
  {
    name: "Barclays Hackathon , Hack-O-Hire",
    org: "Barclays India",
    year: "2026",
    result: "Top 20 teams out of 500+ teams",
    project: "Alternate Credit Scoring System for MSMEs",
    stack: ["Python", "XGBoost", "Random Forest"],
    description:
      "Built a hybrid ML credit scoring engine for MSMEs using financial and alternative data (GST returns, digital footprint), enabling credit access for businesses with no formal credit history.",
  },
];

export const achievements = [
  "Secured 1st place in a college-level Coding Contest (2025)",
  "Secured 1st place in 10th and 12th Grade board exams at school level",
  "Solved over 300 problems on LeetCode",
];
