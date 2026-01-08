export const jobRoles = [
  {
    id: 'ml-intern',
    title: 'ML Intern',
    description: 'Work on machine learning models, data pipelines, and AI-powered solutions.',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Deep Learning', 'NLP'],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst Intern',
    description: 'Analyze business data, create reports, and derive actionable insights.',
    skills: ['SQL', 'Excel', 'Python', 'Tableau', 'Power BI', 'Statistics', 'Data Visualization'],
  },
  {
    id: 'backend-dev',
    title: 'Backend Developer Intern',
    description: 'Build scalable APIs, microservices, and server-side applications.',
    skills: ['Node.js', 'Python', 'Java', 'REST APIs', 'PostgreSQL', 'MongoDB', 'Docker', 'Git'],
  },
];

export const screeningQuestions = {
  'ml-intern': [
    "Can you explain the difference between supervised and unsupervised learning?",
    "What evaluation metrics would you use for a classification problem?",
    "How do you handle imbalanced datasets?",
    "Describe a machine learning project you've worked on.",
    "What's your experience with deep learning frameworks?",
  ],
  'data-analyst': [
    "How would you approach cleaning a messy dataset?",
    "Explain the difference between correlation and causation.",
    "What visualization would you use to show trends over time?",
    "Describe your experience with SQL and complex queries.",
    "How do you communicate findings to non-technical stakeholders?",
  ],
  'backend-dev': [
    "Explain RESTful API design principles.",
    "How do you handle database transactions and concurrency?",
    "What's your approach to error handling and logging?",
    "Describe your experience with microservices architecture.",
    "How do you ensure API security?",
  ],
};

export const candidateSkills = [
  { name: 'Python', level: 85, category: 'Programming' },
  { name: 'SQL', level: 75, category: 'Database' },
  { name: 'Machine Learning', level: 70, category: 'AI/ML' },
  { name: 'Data Analysis', level: 80, category: 'Analytics' },
  { name: 'TensorFlow', level: 60, category: 'AI/ML' },
  { name: 'React', level: 65, category: 'Frontend' },
];

export const skillGapAnalysis = [
  { skill: 'Deep Learning', status: 'missing', severity: 'critical', requiredLevel: 80, currentLevel: 30 },
  { skill: 'PyTorch', status: 'missing', severity: 'moderate', requiredLevel: 70, currentLevel: 20 },
  { skill: 'NLP', status: 'missing', severity: 'moderate', requiredLevel: 65, currentLevel: 25 },
  { skill: 'Computer Vision', status: 'missing', severity: 'minor', requiredLevel: 50, currentLevel: 15 },
  { skill: 'Python', status: 'present', severity: 'none', requiredLevel: 80, currentLevel: 85 },
  { skill: 'Statistics', status: 'present', severity: 'none', requiredLevel: 70, currentLevel: 75 },
];

export const careerRecommendations = [
  { role: 'Data Analyst', fit: 82, icon: '📊', reasons: ['Strong SQL skills', 'Good data visualization', 'Statistical knowledge'] },
  { role: 'ML Engineer', fit: 64, icon: '🤖', reasons: ['Python proficiency', 'Basic ML knowledge', 'Needs deep learning'] },
  { role: 'Data Scientist', fit: 58, icon: '🔬', reasons: ['Analytical skills', 'Programming ability', 'Needs research experience'] },
  { role: 'Business Analyst', fit: 71, icon: '💼', reasons: ['Communication skills', 'Data interpretation', 'Domain knowledge'] },
];

export const learningRoadmap = [
  {
    phase: 'Week 1-2',
    title: 'Deep Learning Fundamentals',
    topics: ['Neural Networks Basics', 'Backpropagation', 'Activation Functions', 'CNN Architecture'],
    resources: ['Coursera Deep Learning Specialization', 'Fast.ai Practical Deep Learning'],
  },
  {
    phase: 'Week 3-4',
    title: 'PyTorch Mastery',
    topics: ['Tensors & Autograd', 'Building Models', 'Training Loops', 'Model Deployment'],
    resources: ['PyTorch Official Tutorials', 'PyTorch Lightning Course'],
  },
  {
    phase: 'Week 5-6',
    title: 'NLP Fundamentals',
    topics: ['Text Preprocessing', 'Word Embeddings', 'Transformers', 'BERT & GPT'],
    resources: ['Hugging Face Course', 'Stanford NLP Course'],
  },
  {
    phase: 'Week 7-8',
    title: 'Projects & Portfolio',
    topics: ['End-to-end ML Pipeline', 'Model Deployment', 'GitHub Portfolio', 'Interview Prep'],
    resources: ['Kaggle Competitions', 'LeetCode ML Problems'],
  },
];

export const companyRecommendations = [
  { name: 'TCS', readiness: 78, tier: 'beginner', logo: '🏢', focus: 'Consulting & Services' },
  { name: 'Accenture', readiness: 72, tier: 'beginner', logo: '🏢', focus: 'Technology Consulting' },
  { name: 'Infosys', readiness: 75, tier: 'beginner', logo: '🏢', focus: 'IT Services' },
  { name: 'Flipkart', readiness: 62, tier: 'intermediate', logo: '🛒', focus: 'E-commerce' },
  { name: 'Swiggy', readiness: 58, tier: 'intermediate', logo: '🍔', focus: 'Food Tech' },
  { name: 'Amazon', readiness: 54, tier: 'advanced', logo: '📦', focus: 'FAANG' },
  { name: 'Google', readiness: 45, tier: 'advanced', logo: '🔍', focus: 'FAANG' },
  { name: 'Microsoft', readiness: 48, tier: 'advanced', logo: '💻', focus: 'FAANG' },
];

export const candidates = [
  {
    id: '1',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    role: 'ML Intern',
    resumeMatch: 85,
    atsScore: 78,
    interviewScore: 82,
    finalFit: 81,
    status: 'fit' as const,
    skills: ['Python', 'TensorFlow', 'Pandas', 'Machine Learning'],
    missingSkills: ['Docker', 'Kubernetes'],
    education: 'B.Tech Computer Science, IIT Delhi',
    experience: '1 Internship at startup',
    reasoning: 'Strong ML fundamentals with practical project experience. Excellent communication skills demonstrated in interview.',
    scoreBreakdown: {
      skillMatch: 88,
      experienceMatch: 82,
      educationMatch: 90,
      certificationMatch: 75,
    },
    explanation: 'Strong candidate with excellent ML skills and relevant project experience. Candidate lacks Docker and Kubernetes which are preferred but not required for this role.',
  },
  {
    id: '2',
    name: 'Rahul Verma',
    email: 'rahul.verma@email.com',
    role: 'Data Analyst Intern',
    resumeMatch: 72,
    atsScore: 68,
    interviewScore: 75,
    finalFit: 72,
    status: 'review' as const,
    skills: ['SQL', 'Excel', 'Python', 'Tableau'],
    missingSkills: ['Power BI', 'Advanced Statistics', 'R'],
    education: 'B.Sc Statistics, DU',
    experience: 'Fresher with academic projects',
    reasoning: 'Good analytical skills but lacks industry exposure. Consider for training-focused role.',
    scoreBreakdown: {
      skillMatch: 70,
      experienceMatch: 65,
      educationMatch: 85,
      certificationMatch: 60,
    },
    explanation: 'Good foundational skills in SQL and Python. Lacks experience with advanced visualization tools like Power BI. Consider for a data analyst training program.',
  },
  {
    id: '3',
    name: 'Ananya Patel',
    email: 'ananya.patel@email.com',
    role: 'Backend Developer Intern',
    resumeMatch: 91,
    atsScore: 88,
    interviewScore: 86,
    finalFit: 88,
    status: 'fit' as const,
    skills: ['Node.js', 'Python', 'PostgreSQL', 'Docker', 'REST APIs'],
    missingSkills: [],
    education: 'B.Tech IT, BITS Pilani',
    experience: '2 Internships + Open Source contributions',
    reasoning: 'Exceptional technical skills with strong portfolio. Leadership qualities evident from open source work.',
    scoreBreakdown: {
      skillMatch: 92,
      experienceMatch: 88,
      educationMatch: 95,
      certificationMatch: 85,
    },
    explanation: 'Exceptional candidate with comprehensive backend skills and production experience. All required skills are present. Highly recommended for immediate interview.',
  },
  {
    id: '4',
    name: 'Vikram Singh',
    email: 'vikram.singh@email.com',
    role: 'ML Intern',
    resumeMatch: 55,
    atsScore: 52,
    interviewScore: 48,
    finalFit: 52,
    status: 'unfit' as const,
    skills: ['Python', 'Basic ML'],
    missingSkills: ['TensorFlow', 'PyTorch', 'Deep Learning', 'NLP', 'Computer Vision'],
    education: 'B.Tech Mechanical, Local College',
    experience: 'Career changer, no relevant experience',
    reasoning: 'Insufficient ML knowledge and experience. Needs significant upskilling before consideration.',
    scoreBreakdown: {
      skillMatch: 45,
      experienceMatch: 40,
      educationMatch: 60,
      certificationMatch: 35,
    },
    explanation: 'Candidate lacks core ML skills including TensorFlow, PyTorch, and Deep Learning. Significant upskilling required. Not recommended for this role at this time.',
  },
  {
    id: '5',
    name: 'Sneha Gupta',
    email: 'sneha.gupta@email.com',
    role: 'Data Analyst Intern',
    resumeMatch: 79,
    atsScore: 74,
    interviewScore: 71,
    finalFit: 75,
    status: 'review' as const,
    skills: ['SQL', 'Python', 'Power BI', 'Statistics'],
    missingSkills: ['Tableau', 'R'],
    education: 'MBA Analytics, ISB',
    experience: '1 Year as Business Analyst',
    reasoning: 'Strong business acumen but may be overqualified for intern role. Consider junior analyst position.',
    scoreBreakdown: {
      skillMatch: 78,
      experienceMatch: 80,
      educationMatch: 90,
      certificationMatch: 65,
    },
    explanation: 'Strong analytical skills with good business domain knowledge. Missing experience with Tableau. May be better suited for a junior analyst position rather than intern role.',
  },
];

export const analyticsData = {
  scoreDistribution: [
    { range: '0-40', count: 3 },
    { range: '41-60', count: 8 },
    { range: '61-80', count: 15 },
    { range: '81-100', count: 12 },
  ],
  fitDistribution: [
    { name: 'Fit', value: 45, color: 'hsl(var(--success))' },
    { name: 'Review', value: 30, color: 'hsl(var(--warning))' },
    { name: 'Unfit', value: 25, color: 'hsl(var(--destructive))' },
  ],
  roleWiseScores: [
    { role: 'ML Intern', avgScore: 72 },
    { role: 'Data Analyst', avgScore: 68 },
    { role: 'Backend Dev', avgScore: 76 },
  ],
  weeklyApplications: [
    { week: 'Week 1', applications: 45 },
    { week: 'Week 2', applications: 62 },
    { week: 'Week 3', applications: 58 },
    { week: 'Week 4', applications: 81 },
  ],
};
