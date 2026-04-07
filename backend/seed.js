require('dotenv').config();
const mongoose = require('mongoose');
const Skill = require('./models/Skill');
const Project = require('./models/Project');
const connectDB = require('./config/db');

const skillsData = [
  { name: 'C++', icon: 'SiCplusplus', category: 'Languages' },
  { name: 'Python', icon: 'SiPython', category: 'Languages' },
  { name: 'Java', icon: 'SiOpenjdk', category: 'Languages' },
  { name: 'C', icon: 'SiC', category: 'Languages' },
  { name: 'Machine Learning', icon: 'SiTensorflow', category: 'ML & AI' },
  { name: 'Generative AI', icon: 'SiOpenai', category: 'ML & AI' },
  { name: 'React.js', icon: 'SiReact', category: 'Web' },
  { name: 'Next.js', icon: 'SiNextdotjs', category: 'Web' },
  { name: 'Node.js', icon: 'SiNodedotjs', category: 'Web' },
  { name: 'Express.js', icon: 'SiExpress', category: 'Web' },
  { name: 'HTML5/CSS3', icon: 'SiHtml5', category: 'Web' },
  { name: 'Tailwind CSS', icon: 'SiTailwindcss', category: 'Web' },
  { name: 'JavaScript', icon: 'SiJavascript', category: 'Web' },
  { name: 'MongoDB', icon: 'SiMongodb', category: 'Databases & Tools' },
  { name: 'SQL', icon: 'SiMysql', category: 'Databases & Tools' },
  { name: 'SQLite3', icon: 'SiSqlite', category: 'Databases & Tools' },
  { name: 'Firebase', icon: 'SiFirebase', category: 'Databases & Tools' },
  { name: 'Git/GitHub', icon: 'SiGithub', category: 'Databases & Tools' },
  { name: 'Postman', icon: 'SiPostman', category: 'Databases & Tools' },
  { name: 'VS Code', icon: 'SiVisualstudiocode', category: 'Databases & Tools' }
];

const projectsData = [
  {
    title: 'Yojana Saathi – AI Government Scheme Assistant',
    description: 'Built an AI-powered platform using Retrieval-Augmented Generation (RAG) to help citizens discover and understand government schemes easily. The system retrieves relevant scheme data and generates accurate responses using LLMs.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Python', 'RAG', 'LLM'],
    githubLink: '',
    liveLink: 'https://yojana-saathi-vajx.vercel.app/'
  },
  {
    title: 'PAYKARO – Payroll Management System',
    description: 'Developed a full-stack payroll system handling employee records, salary processing, and tax calculations. Automated payroll workflows reducing manual processing effort and minimizing errors. Implemented secure authentication and role-based access for admin and employees. Deployed live application with scalable backend and report generation features.',
    technologies: ['Python', 'Django', 'MySQL', 'HTML', 'CSS', 'Bootstrap'],
    githubLink: 'https://github.com/Ravi-Teja-S/PAYKARO',
    liveLink: ''
  }
];

const importData = async () => {
  try {
    await connectDB();
    await Skill.deleteMany();
    await Project.deleteMany();
    
    await Skill.insertMany(skillsData);
    await Project.insertMany(projectsData);
    
    console.log('Data Imported successfully');
    process.exit();
  } catch (error) {
    console.error('Error importing data:', error);
    process.exit(1);
  }
};

importData();
