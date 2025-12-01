// Sample data for the portfolio
export const personalInfo = {
  name: 'Kumal Jayawardena',
  title: 'Full-Stack Developer',
  description: 'I create exceptional digital experiences through clean code and intuitive design. Passionate about building scalable applications that make a difference.',
  email: 'jayawardanekumal@gmail.com',
  phone: '070 1117513',
  location: 'Matara, Srilanka',
  resumeUrl: '"E:/Botclam/Portfolio/src/assets/Kumal Jayawardena.pdf"'
};

export const socialLinks = {
  github: 'https://github.com/johndeveloper',
  linkedin: 'https://linkedin.com/in/johndeveloper',
  twitter: 'https://twitter.com/johndeveloper',
  instagram: 'https://instagram.com/johndeveloper'
};

export const skills = {
  frontend: ['React', 'TypeScript', 'Next.js', 'Vue.js', 'Tailwind CSS', 'SASS'],
  backend: ['Node.js', 'Python', 'Express.js', 'Django', 'PostgreSQL', 'MongoDB'],
  mobile: ['React Native', 'Flutter', 'iOS', 'Android', 'Expo', 'Ionic'],
  cloud: ['AWS', 'Google Cloud', 'Docker', 'Kubernetes', 'Redis', 'Firebase'],
  design: ['Figma', 'Adobe XD', 'Sketch', 'Photoshop', 'Illustrator', 'Principle'],
  tools: ['Git', 'CI/CD', 'Jest', 'Webpack', 'Vite', 'ESLint']
};

export const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    shortDescription: 'Modern e-commerce solution with advanced features',
    description: 'A comprehensive e-commerce platform built with React and Node.js, featuring user authentication, payment integration, inventory management, and admin dashboard. Includes real-time notifications and responsive design.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Socket.io'],
    imageUrl: '/images/projects/ecommerce.jpg',
    demoUrl: 'https://demo-ecommerce.vercel.app',
    githubUrl: 'https://github.com/johndeveloper/ecommerce-platform',
    category: 'fullstack',
    featured: true
  },
  {
    id: 2,
    title: 'Task Management App',
    shortDescription: 'Collaborative project management tool',
    description: 'A feature-rich task management application with drag-and-drop functionality, team collaboration, time tracking, and detailed analytics. Built with modern React patterns and state management.',
    technologies: ['React', 'TypeScript', 'Redux', 'Firebase', 'Tailwind CSS'],
    imageUrl: '/images/projects/taskapp.jpg',
    demoUrl: 'https://taskmanager-demo.vercel.app',
    githubUrl: 'https://github.com/johndeveloper/task-manager',
    category: 'web',
    featured: true
  },
  // Add more projects as needed
];

export const experience = [
  {
    id: 1,
    company: 'TechCorp Solutions',
    position: 'Senior Full-Stack Developer',
    location: 'San Francisco, CA',
    startDate: '2022',
    endDate: 'Present',
    description: [
      'Lead development of scalable web applications serving 100K+ users',
      'Architect and implement microservices using Node.js and React',
      'Mentor junior developers and conduct code reviews',
      'Collaborate with cross-functional teams to deliver high-quality products'
    ],
    technologies: ['React', 'Node.js', 'TypeScript', 'AWS', 'Docker', 'PostgreSQL'],
    achievements: [
      'Reduced application load time by 40% through optimization',
      'Led migration to microservices architecture',
      'Implemented CI/CD pipeline reducing deployment time by 60%'
    ]
  },
  // Add more experience entries
];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    position: 'Product Manager',
    company: 'TechCorp Solutions',
    image: '/images/testimonials/sarah.jpg',
    content: 'John is an exceptional developer with a keen eye for detail. His ability to translate complex requirements into elegant solutions is remarkable.'
  },
  // Add more testimonials
];

export const stats = [
  { label: 'Projects Completed', value: '50+', icon: 'coffee' },
  { label: 'Years Experience', value: '5+', icon: 'clock' },
  { label: 'Happy Clients', value: '30+', icon: 'user' },
  { label: 'Technologies', value: '25+', icon: 'code' }
];