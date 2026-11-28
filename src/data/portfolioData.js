export const personalInfo = {
  name: 'Rahul Sherikar',
  initials: 'RS',
  title: 'Full-Stack Developer',
  location: 'Hyderabad, Telangana, India',
  phone: '+91-8374811546',
  email: 'sherikarrahul59@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sherikar-rahul-9624a4281/',
  github: 'https://github.com/rahulsherikar2408',
  resumeUrl: '/Rahul_Sherikar_Resume.pdf',
  resumeFileName: 'Rahul_Sherikar_Resume.pdf',
  heroGreeting: "Hello, I'm",
  heroTagline:
    'Building modern, responsive, and scalable full-stack web applications with React.js, Angular, Node.js, Express.js, MongoDB, and practical AI integrations.',
  summary:
    'Full Stack Developer skilled in building responsive web applications using React.js, Angular, Node.js, Express.js, and MongoDB. Experienced in REST API development, authentication, database management, Redux Toolkit, and AI integration. Proficient in MERN and MEAN stacks with a strong foundation in JavaScript and TypeScript.',
};

export function getGmailComposeUrl({ subject = '', body = '' } = {}) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: personalInfo.email,
  });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const aboutParagraphs = [
  'I am a Computer Science and Engineering graduate (B.Tech, 2021–2025, CGPA 8.8/10) from CMR College of Engineering & Technology, based in Hyderabad, India. My core focus is designing and engineering end-to-end web applications across the MERN and MEAN stacks.',
  'Across my projects, I prioritize clean RESTful API architecture, secure authentication flows using JWT and Clerk, predictable client-side state management with Redux Toolkit, and reliable database modeling across MongoDB, MySQL, and Firebase Firestore.',
  'Beyond traditional CRUD applications, I enjoy integrating practical AI capabilities—such as Retrieval-Augmented Generation (RAG), Gemini Vision OCR, and machine learning recommendation pipelines—into user-friendly interfaces that solve concrete, real-world problems.',
];

export const aboutHighlights = [
  {
    label: 'Primary Stacks',
    value: 'MERN & MEAN',
    detail: 'React.js, Angular, Node.js, Express.js, MongoDB',
  },
  {
    label: 'Degree',
    value: 'B.Tech in CSE',
    detail: 'CMR College of Engineering & Technology · 8.8/10 CGPA',
  },
  {
    label: 'Internship',
    value: 'IBM SkillsBuild',
    detail: 'Edunet Foundation (07/2025 – 08/2025)',
  },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconName: 'Code2',
    description: 'Core languages used for frontend, backend, and algorithmic problem solving.',
    skills: [
      { name: 'JavaScript', badge: 'JS' },
      { name: 'TypeScript', badge: 'TS' },
      { name: 'Java', badge: 'JV' },
      { name: 'Python', badge: 'PY' },
      { name: 'C++', badge: 'C+' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    iconName: 'Layout',
    description: 'Component-driven UI frameworks, styling systems, and templating engines.',
    skills: [
      { name: 'React.js', badge: 'Re' },
      { name: 'Angular', badge: 'Ng' },
      { name: 'HTML5', badge: 'H5' },
      { name: 'CSS3', badge: 'C3' },
      { name: 'Tailwind CSS', badge: 'TW' },
      { name: 'Bootstrap', badge: 'BS' },
      { name: 'SCSS', badge: 'SC' },
      { name: 'Pug', badge: 'PG' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    iconName: 'Server',
    description: 'Server-side runtimes and structured API design for scalable web apps.',
    skills: [
      { name: 'Node.js', badge: 'ND' },
      { name: 'Express.js', badge: 'EX' },
      { name: 'RESTful APIs', badge: 'API' },
    ],
  },
  {
    id: 'databases',
    title: 'Database, Cloud & Backend Services',
    iconName: 'Database',
    description: 'Document, relational, and real-time cloud data stores.',
    skills: [
      { name: 'MongoDB', badge: 'MG' },
      { name: 'MySQL', badge: 'SQL' },
      { name: 'AWS', badge: 'AWS' },
      { name: 'Firebase', badge: 'FB' },
      { name: 'Firestore', badge: 'FS' },
    ],
  },
  {
    id: 'technologies',
    title: 'Frameworks, Libraries & AI',
    iconName: 'Layers',
    description: 'Full-stack architectures, state management, auth, and AI workflows.',
    skills: [
      { name: 'MERN Stack', badge: 'MN' },
      { name: 'MEAN Stack', badge: 'MA' },
      { name: 'Redux Toolkit', badge: 'RTK' },
      { name: 'JWT', badge: 'JWT' },
      { name: 'Clerk', badge: 'CLK' },
      { name: 'Gemini API', badge: 'AI' },
      { name: 'RAG', badge: 'RAG' },
      { name: 'OCR', badge: 'OCR' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Core Concepts',
    iconName: 'Wrench',
    description: 'Developer workflow tools alongside computer science fundamentals.',
    skills: [
      { name: 'Git', badge: 'GIT' },
      { name: 'GitHub', badge: 'GH' },
      { name: 'Postman', badge: 'PM' },
      { name: 'VS Code', badge: 'VSC' },
      { name: 'OOP', badge: 'OOP' },
      { name: 'DBMS', badge: 'DB' },
      { name: 'Data Structures & Algorithms', badge: 'DSA' },
      { name: 'Computer Networks', badge: 'CN' },
    ],
  },
];

export const projectCategories = [
  'All',
  'Full Stack',
  'MERN Stack',
  'MEAN Stack',
  'React',
  'AI / Machine Learning',
];

export const projects = [
  {
    id: 'documind-ai',
    title: 'DocuMind AI',
    subtitle: 'AI Document Intelligence & RAG Platform',
    categories: ['All', 'Full Stack', 'MERN Stack', 'React', 'AI / Machine Learning'],
    featured: true,
    previewType: 'documind',
    description:
      'Engineered an AI-powered document assistant enabling PDF uploads, scanned document OCR, and natural language querying grounded with page-level citations.',
    features: [
      'PDF & scanned image uploads with Gemini Vision OCR and page-preserving extraction',
      'RAG pipeline using embeddings and MongoDB Vector Search for page-cited answers',
      'Structured AI summaries, suggested questions, Clerk auth, and Razorpay billing',
    ],
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Gemini API',
      'RAG',
      'OCR',
      'Clerk',
      'Razorpay',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/rahulsherikar2408/DocuMind-AI',
    liveUrl: 'https://documind-ai-assistant.netlify.app',
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'MEAN Stack Task & Kanban Platform',
    categories: ['All', 'Full Stack', 'MEAN Stack'],
    featured: true,
    previewType: 'taskflow',
    description:
      'Developed a production-style MEAN stack task management platform with RESTful APIs, an interactive Kanban board, and an executive analytics dashboard.',
    features: [
      'RESTful APIs supporting task creation, retrieval, updates, and deletion',
      'Kanban board with 5 task filters covering status, priority, category, due dates, and overdue tasks',
      'Real-time task health metrics tracking To Do, In Progress, Completed, and overdue work',
    ],
    technologies: [
      'Angular',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Bootstrap',
      'RESTful APIs',
    ],
    githubUrl: 'https://github.com/rahulsherikar2408/MEAN-Task-Manager',
    liveUrl: 'https://taskflow24x7.netlify.app',
  },
  {
    id: 'your-movie-watchlist',
    title: 'Your Movie Watchlist',
    subtitle: 'Full-Stack Media Discovery & Watchlist App',
    categories: ['All', 'Full Stack', 'MERN Stack', 'React'],
    featured: true,
    previewType: 'watchlist',
    description:
      'Built a full-stack movie and TV discovery platform combining TMDB API exploration, official trailers, JWT-secured watchlists, and community comments.',
    features: [
      'TMDB API integration for discovering films & TV shows, live search, details, and trailers',
      'JWT authentication and personalized watchlists persisted with Redux Toolkit & MongoDB',
      'Community commenting system supporting creating, editing, and deleting comments',
    ],
    technologies: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Redux Toolkit',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'TMDB API',
    ],
    githubUrl: 'https://github.com/rahulsherikar2408/Your-Movie-Watchlist',
    liveUrl: 'https://your-movie-watchlists.netlify.app/',
  },
  {
    id: 'pingup',
    title: 'PingUp',
    subtitle: 'Real-Time Messaging & HD Video Calling',
    categories: ['All', 'Full Stack', 'MERN Stack', 'React'],
    featured: false,
    previewType: 'pingup',
    description:
      'Real-time communication platform delivering 1-on-1 instant messaging, HD video calling, live presence indicators, and customizable desktop-inspired themes.',
    features: [
      'Real-time 1-on-1 chat and live presence detection built with Socket.IO',
      'WebRTC-based HD video calling via Stream Video SDK and cloud media hosting',
      'Clerk authentication, MongoDB persistence, Tailwind CSS styling, and Docker support',
    ],
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'WebRTC',
      'Clerk',
      'Tailwind CSS',
      'Docker',
    ],
    githubUrl: 'https://github.com/rahulsherikar2408/PingUp',
    liveUrl: 'https://pingup-rjff.onrender.com',
  },
  {
    id: 'shopkartz',
    title: 'ShopKartz',
    subtitle: 'E-Commerce Storefront & Admin Dashboard',
    categories: ['All', 'Full Stack', 'React'],
    featured: false,
    previewType: 'shopkartz',
    description:
      'Full-featured e-commerce application with user authentication, catalog filtering, Redux cart management, admin dashboard, and Razorpay checkout.',
    features: [
      'User authentication and product/order storage backed by Firebase & Firestore',
      'Responsive product filtering and Redux-managed shopping cart experience',
      'Admin dashboard for product/order management and Razorpay payment gateway',
    ],
    technologies: [
      'React.js',
      'Redux',
      'Firebase',
      'Firestore',
      'Razorpay',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/rahulsherikar2408/Shopkartz',
    liveUrl: 'https://shopkartz.netlify.app/',
  },
  {
    id: 'hotel-recommendation',
    title: 'Hotel Recommendation System',
    subtitle: 'Hybrid ML & Geocoding Recommender',
    categories: ['All', 'AI / Machine Learning'],
    featured: false,
    previewType: 'hotel',
    description:
      'Hybrid machine learning hotel recommendation system ranking stays by city location, star rating, room type, and preferred amenities.',
    features: [
      'Hybrid similarity model trained on Kaggle hotel data using Scikit-learn and NLTK',
      'LocationIQ API geocoding to match destination addresses with nearby hotels',
      'Interactive Streamlit interface with rating, room type, and amenity filters',
    ],
    technologies: [
      'Python',
      'Scikit-learn',
      'NLTK',
      'Streamlit',
      'LocationIQ API',
    ],
    githubUrl: 'https://github.com/rahulsherikar2408/Hotel-Recommendation-System',
    liveUrl: 'https://hotel-recommender.streamlit.app/',
  },
];

export const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'CMR College of Engineering & Technology',
    period: '2021 – 2025',
    grade: 'CGPA: 8.8 / 10',
    location: 'Hyderabad, Telangana',
  },
  {
    degree: 'Intermediate (MPC / PCM)',
    institution: 'Sri Chaitanya Junior Kalasala',
    period: '2019 – 2021',
    grade: 'Percentage: 96.20%',
    location: 'Telangana',
  },
];

export const experiences = [
  {
    role: 'IBM SkillsBuild – Internship',
    organization: 'Edunet Foundation',
    period: '07/2025 – 08/2025',
    points: [
      'Completed internship training through IBM SkillsBuild, gaining practical exposure to technical concepts and industry-oriented technologies.',
      'Executed guided learning activities and practical assignments to strengthen technical knowledge, problem-solving, and professional skills.',
      'Built a machine learning capstone project for Power System Fault Detection and Classification deployed on IBM Watsonx.ai Studio.',
    ],
    projectLink: {
      label: 'View Capstone Repository',
      url: 'https://github.com/rahulsherikar2408/IBM-SkillBuild-Final-Project',
    },
  },
];

export const certifications = [
  {
    title: 'Certificate of Excellence – React.js',
    issuer: 'React.js Certification',
  },
  {
    title: 'Introduction to MongoDB for Students',
    issuer: 'MongoDB',
  },
  {
    title: 'Getting Started with Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
  },
];

export const achievements = [
  {
    title: 'B2B Project Presentation Finalist',
    description:
      'Selected as a finalist in the B2B Project Presentation at CMRCET.',
  },
  {
    title: 'Best IoT Project Award',
    description:
      'Recognized for the Best IoT Project during Engineering Exploration Practice.',
  },
  {
    title: 'Megathon 2K23 Participant',
    description:
      'Participated in Megathon 2K23, a national-level hackathon hosted by IIIT Hyderabad.',
  },
  {
    title: 'Azura Fest Coordinator',
    description:
      'Planned and coordinated a food stall at the college fest Azura, demonstrating organizational, teamwork, and customer service skills.',
  },
];
