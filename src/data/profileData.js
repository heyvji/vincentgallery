export const profileData = {
  personal: {
    name: "Vijay M",
    title: "Aspiring Software Engineer | Data Science Enthusiast",
    tagline: "MCA Graduate | Ex-Data & AI Intern @ Medha Tech Solutions",
    location: "Bengaluru, Karnataka, India",
    phone: "+91 84311 14936",
    email: "vetrivijay1003@gmail.com",
    linkedin: "https://www.linkedin.com/in/vijaym1003/",
    github: "https://github.com/heyvji/",
    status: "Available for Full-time Roles & High-Impact Projects",
    bio: "MCA graduate with 6 months of experience as an AI/ML Intern and over a year of volunteering at tech events, conferences, and industry summits to stay current with emerging technologies. I have built practical solutions using programming, applying my knowledge of software development, AI/ML, data structures and algorithms, and database management systems. Passionate about continuous learning and problem-solving, I am eager to contribute my technical skills to develop impactful solutions while growing alongside a forward-thinking organization."
  },
  stats: [
    { label: "AI/ML Internship Experience", value: "6 months" },
    { label: "ML Classification Models Built", value: "8+" },
    { label: "Tech Summits & Conferences Attended", value: "20+" },
    { label: "Peak Model Accuracy", value: "85%" }
  ],
  skills: {
    "AI & Machine Learning": [
      { name: "Scikit-learn", level: 90 },
      { name: "NLP (Natural Language Processing)", level: 85 },
      { name: "Pandas & NumPy", level: 92 },
      { name: "Streamlit", level: 90 },
      { name: "Feature Engineering", level: 88 },
      { name: "Model Evaluation & Deployment", level: 85 },
      { name: "EDA & Data Cleaning", level: 95 }
    ],
    "Full-Stack & Web": [
      { name: "React.js", level: 88 },
      { name: "Node.js", level: 82 },
      { name: "Express.js", level: 80 },
      { name: "Vite & Tailwind CSS", level: 90 },
      { name: "Spring Boot", level: 75 },
      { name: "MERN Stack", level: 85 }
    ],
    "Programming Languages": [
      { name: "Python", level: 92 },
      { name: "JavaScript", level: 88 },
      { name: "Java", level: 80 },
      { name: "C", level: 75 },
      { name: "SQL", level: 85 }
    ],
    "Databases & Cloud": [
      { name: "MongoDB", level: 85 },
      { name: "PostgreSQL / MySQL", level: 82 },
      { name: "Google Cloud Platform (GCP)", level: 78 },
      { name: "AWS Basics", level: 72 },
      { name: "Azure Basics", level: 70 }
    ],
    "Tools & Methodologies": [
      { name: "Git & GitHub", level: 90 },
      { name: "Power BI & Excel", level: 85 },
      { name: "REST APIs & CI/CD", level: 82 },
      { name: "Data Structures & Algorithms", level: 80 },
      { name: "System Design & OOP", level: 82 },
      { name: "Jira & Agile", level: 80 }
    ]
  },
  experience: [
    {
      company: "Medha Tech Solutions",
      role: "Data and AI/ML Intern",
      period: "Sep 2025 - Dec 2025",
      type: "Remote",
      highlight: "85% accuracy student dropout prediction system with interactive Streamlit deployment",
      description: [
        "Architected an end-to-end Student Dropout Prediction system encompassing data preprocessing, advanced EDA, model training, and web deployment.",
        "Engineered and rigorously benchmarked 8 machine learning classification models, leveraging Random Forest and Logistic Regression to achieve an 85% predictive accuracy.",
        "Executed extensive data cleaning, feature engineering, and visualization pipelines to surface critical socio-demographic indicators driving student retention.",
        "Built and deployed an intuitive, interactive Streamlit dashboard delivering real-time inferences and data-driven administrative insights."
      ],
      technologies: ["Python", "Scikit-learn", "Streamlit", "Random Forest", "Logistic Regression", "Pandas", "Matplotlib"]
    }
  ],
  projects: [
    {
      id: "student-dropout-predicting-app",
      title: "Student Dropout Predicting App",
      category: "AI & Machine Learning",
      subtitle: "End-to-End Predictive Analytics & Early Warning System",
      badge: "8 ML Models Benchmark",
      metrics: "85% Model Accuracy",
      description: "An intelligent predictive system designed to forecast student attrition risk based on academic, demographic, and socioeconomic indicators before dropouts occur.",
      bullets: [
        "Implemented and systematically compared 8 classification models including Random Forest, Logistic Regression, SVM, KNN, Gradient Boosting, and CatBoost.",
        "Performed rigorous data cleaning, missing value imputation, categorical encoding, feature scaling, and multi-variable correlation analysis.",
        "Evaluated performance using Precision, Recall, F1-Score, and interactive Confusion Matrices for actionable explainability.",
        "Shipped a user-friendly Streamlit web interface with real-time risk scoring, probability breakdowns, and personalized intervention recommendations."
      ],
      technologies: ["Python", "Scikit-learn", "Streamlit", "Pandas", "NumPy", "Matplotlib", "CatBoost"],
      github: "https://github.com/heyvji/student-dropout-predicting-app",
      featured: true
    },
    {
      id: "Vaada",
      title: "Vaada",
      category: "Full-Stack Development",
      subtitle: "Event & Crew Management Web Platform",
      badge: "Production MERN",
      metrics: "Netlify Production Deploy",
      description: "A responsive, production-ready corporate website for an event and crew management enterprise, featuring clean modular architecture and seamless backend integration.",
      bullets: [
        "Engineered responsive, reusable component architecture using React.js, Vite, and modern JavaScript for scalable frontend delivery.",
        "Architected a Node.js / Express.js REST backend integrated with MongoDB for reliable contact dispatch and inquiry persistence.",
        "Built responsive layouts, custom micro-interactions, client-side input validations, and smooth transition animations.",
        "Configured continuous integration and deployed the production application on Netlify with secure frontend-backend coordination."
      ],
      technologies: ["React.js", "Vite", "Node.js", "Express.js", "MongoDB", "JavaScript", "Netlify"],
      github: "https://github.com/heyvji/Vaada",
      featured: true
    }
  ],
  education: [
    {
      institution: "CMR University",
      degree: "Master of Computer Application (MCA)",
      period: "2024 - 2026",
      cgpa: "8.0 GPA",
      details: "Specializing in Advanced Machine Learning, Intelligent Systems, Distributed Architectures, and Full-Stack Engineering."
    },
    {
      institution: "HPPC Govt First Grade College",
      degree: "Bachelor of Science (B.Sc.)",
      period: "2021 - 2024",
      cgpa: "8.58 GPA",
      details: "Double Major in Computer Science and Mathematics. Strong foundation in discrete mathematics, linear algebra, calculus, OOP, and data structures."
    }
  ],
  extracurriculars: [
    {
      role: "Workshop Organizer",
      organization: "Oracle APEX Workshop @ CMR University",
      description: "Organized and facilitated a hands-on technical workshop on Oracle Application Express (APEX) for university peers, focusing on low-code rapid application development."
    },
    {
      role: "Community Volunteer",
      organization: "Tech Events, Hackathons & NGOs",
      description: "Volunteered across multiple developer summits and tech symposiums in Bengaluru, assisting in logistics, speaker coordination, and community engagement."
    },
    {
      role: "Active Tech Explorer",
      organization: "Conferences & Summits (Google, AWS, Microsoft, Oracle, Adobe)",
      description: "Attended 20+ premier industry conferences and developer summits in the Bengaluru tech corridor, keeping abreast of cutting-edge LLMs, GenAI, and cloud platforms."
    }
  ]
};
