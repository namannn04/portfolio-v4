export const profile = {
  name: 'Naman Dadhich',
  handle: 'namannn04',
  role: 'Full Stack Developer',
  titles: ['SDE', 'Open Source Contributor', 'Freelancer'],
  location: 'New Delhi, India',
  availability: 'Available for remote work',
  email: 'reachout2naman@gmail.com',
  education: {
    degree: 'Bachelor of Technology (Computer Science and Engineering)',
    school: 'Maharaja Surajmal Institute of Technology',
    year: '2027',
  },
  photo: '/assets/profile.jpg',
  photoDark: '/assets/profile-dark.jpg',
  logo: '/assets/nd-logo.png',
  resume: '/assets/Resume.pdf',
};

export const about: string[] = [
  "Hello! I'm Naman Dadhich, a Full Stack Developer with a passion for coding and more than two years of hands-on experience building web applications. I'm currently a Software Developer at Flickly, where I work on content publishing, AI-assisted survey tools, admin workflows, and SEO. Previously, I was an SDE Intern at Zelosify, building dashboard features and secure file-handling workflows. I started my journey with the MERN stack and now I primarily build projects using Next.js and TypeScript, focusing on scalable and efficient solutions. I am committed to building stylish, clean, and responsive user interfaces as well as robust, scalable backend systems that together deliver great user experiences.",
  'My path into the field of web development was ignited in my second semester. Although my first projects during the third semester were learning bases in nature (as you can observe in my projects section), a real chance materialized when I spearheaded the development of a website for a hackathon as a project organizer. This one changed how I approached the work, focusing on collaborative work and enabling me to contribute more profoundly. I currently serve as the Head of the Development Department at the Geek Room Community, MSIT, where I lead and oversee development initiatives across multiple projects. Previously, I held the role of Head of Development at the Google Developer Group (GDG), formerly GDSC, MSIT chapter, and continue to contribute to the community as its Chief Advisor. Through these roles, I have gained extensive experience leading team-based projects, mentoring developers, and driving impactful technical solutions.',
  'Beyond development leadership, I have been actively involved in organizing hackathons and ideathons, ranging from MLH-backed national-level to a global-level hackathon. I have also contributed as a mentor in multiple hackathons, supporting teams with technical guidance and strategic direction.',
  "Outside of the world of code, I absolutely love playing chess—even during boring college lectures, you'll often find me engrossed in a game. I also enjoy the quiet pleasures of listening to music and taking time to recharge. I am always eager to learn and grow as a coder, welcoming new challenges and striving to create meaningful digital solutions.",
];

export type Experience = {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
  image?: string;
  current?: boolean;
};

export const experience: Experience[] = [
  {
    id: 'flickly',
    title: 'Software Developer',
    company: 'Flickly',
    period: 'Aug 2026 - Present',
    current: true,
    description:
      'At Flickly, I built a content management system for case studies, playbooks, thought leadership, videos, and newsroom content, with admin editing, previews, and publishing workflows. I developed AI survey question scoring and improvement suggestions across the Next.js app and Python agent, including scoring rules, LLM evaluation, caching, and tests. I also implemented admin controls for survey analytics access, user impersonation, and invitations, and improved public-page SEO with metadata, canonical URLs, structured data, and sitemap updates.',
    skills: ['Next.js', 'Python', 'AI Agents', 'LLM Evaluation', 'CMS', 'SEO'],
  },
  {
    id: 'zelosify',
    title: 'SDE Intern',
    company: 'Zelosify',
    period: 'Jul 2025 - Sept 2025',
    image: '/assets/zelosify.jpg',
    description:
      'Zelosify is a growing technology company focused on simplifying Vendor and Contract Management for large enterprises. The company provides a platform where organizations can manage their entire vendor ecosystem — from contract creation and approvals to onboarding, workflow tracking, and compliance management in a secure and automated way. As a Software Development Engineer, I built responsive landing pages and role-based dashboards while maintaining CI/CD pipelines. I also implemented secure multi-user authentication via Keycloak and managed cloud storage using AWS S3.',
    skills: ['Next.js', 'TypeScript', 'Keycloak', 'Node.js', 'PostgreSQL with Prisma ORM', 'Docker', 'AWS S3', 'Postman'],
  },
  {
    id: 'gdg',
    title: 'Development Head',
    company: 'Google Developer Groups on Campus - MSIT',
    period: '2024 - Present',
    current: true,
    image: '/assets/gdg.jpeg',
    description:
      'As Development Head at GDGOC MSIT, I actively promoted skill upliftment by organizing regular progress updates and providing growth opportunities. Initiated LinkedIn and GitHub profile challenges, assigned tasks, and facilitated hands-on projects to boost members’ professional presence. Collaborated closely with the design team to guide developers in building the club website, ensuring smooth coordination and successful project delivery.',
    skills: ['Full Stack Development', 'Team Leadership', 'Project Management', 'Community Building', 'Technical Mentorship', 'Event Organization', 'Code Review'],
  },
  {
    id: 'geekroom',
    title: 'Development Deputy Head',
    company: 'Geek Room',
    period: '2025 - Present',
    current: true,
    image: '/assets/gr.jpg',
    description:
      'Recently appointed as Development Deputy Head at Geek Room, where I am supporting ongoing technical initiatives and collaborating with the team on new projects. Assisting in team coordination, skill development, and focusing on helping members improve their professional profiles. Contributing to a positive and productive environment as we work on upcoming projects.',
    skills: ['Team Collaboration', 'Communication', 'Problem Solving', 'Technical Support', 'Community Building'],
  },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  kind: 'group' | 'solo';
  image?: string;
  demoUrl?: string;
  githubUrl?: string;
  contribution?: string;
  status?: string;
};

export const projects: Project[] = [
  {
    id: 'spark',
    title: 'SPARK',
    status: 'Under development',
    kind: 'group',
    image: '/assets/spark.jpg',
    description:
      'SPARK is a platform for exploring and joining communities, events, internships, and open-source projects. It also includes a social posting feature to stay updated on tech and events, all in one place with unique enhancements.',
    contribution:
      'I worked on the frontend development, user authentication implementation, and the backend logic and its integration. I also contributed to the design and implementation of the user interface.',
    tags: ['React', 'Node.js', 'Express.js', 'Firebase', 'MongoDB', 'Tailwind CSS'],
  },
  {
    id: 'careercompass',
    title: 'careerCompass',
    kind: 'group',
    image: '/assets/careercompass.jpg',
    description:
      'CareerCompass is a project providing detailed career guidance using both manual resources and AI. Users can explore 500+ careers, learning about paths, skills, qualifications, counseling, and strategies.',
    contribution:
      'I contributed to the full stack: frontend UI/design, backend logic, and authentication. I also developed the admin panel for managing counselors and applications.',
    tags: ['React', 'Node.js', 'Express.js', 'Firebase', 'Tailwind CSS'],
    demoUrl: 'https://careercompass-xi.vercel.app/',
    githubUrl: 'https://github.com/namannn04/careerCompass',
  },
  {
    id: 'certificates',
    title: 'Bulk Certificate Sender',
    kind: 'group',
    description:
      'Bulk Certificate Sender is a web app for easily sending personalized certificates to many recipients via CSV import.',
    contribution:
      'I designed the complete frontend, implementing a feature that allows users to input HTML with styles for email body with live preview.',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    demoUrl: 'https://codemanipal.geekroom.in/',
  },
  {
    id: 'bulkmailer',
    title: 'bulkMailer',
    kind: 'solo',
    description: 'A bulk email sender app with custom styling that allows users to send emails to multiple recipients.',
    tags: ['Next.js', 'Node.js', 'Express.js', 'Gmail SMTP', 'Tailwind CSS'],
  },
  {
    id: 'picmorph',
    title: 'PicMorph',
    kind: 'solo',
    description: 'A web app that morphs images from one format to another.',
    tags: ['Next.js', 'Tailwind CSS'],
    demoUrl: 'https://picmorph.namandadhich.me/',
  },
  {
    id: 'portfolio-v2',
    title: 'Portfolio v2',
    kind: 'solo',
    description: 'My second portfolio website with improved tech stack.',
    tags: ['React', 'Three.js', 'Tailwind CSS'],
    demoUrl: 'https://namanportfoliov2.vercel.app/',
  },
  {
    id: 'portfolio-v1',
    title: 'Portfolio v1',
    kind: 'solo',
    description: 'My first portfolio website.',
    tags: ['HTML', 'CSS', 'JS'],
    githubUrl: 'https://github.com/namannn04/Portfolio-temp',
  },
];

export const skills: Record<string, string[]> = {
  Languages: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C', 'C++', 'HTML', 'CSS', 'SQL', 'DOM'],
  'Libraries & Frameworks': [
    'React', 'Next.js', 'Node.js', 'Express.js', 'TailwindCSS', 'Redux', 'Rest API', 'Framer Motion',
    'Mongoose ODM', 'Bootstrap', 'Prisma', 'shadcn/ui', 'JWT', 'Bcrypt', 'Material-UI',
  ],
  Databases: ['MongoDB', 'MySQL', 'Firebase', 'PostgreSQL'],
  'Tools & Platforms': ['Git', 'AWS', 'Vercel', 'Netlify', 'Render', 'Figma', 'VS Code', 'Postman', 'GitHub Actions', 'Cloudinary'],
  'Soft Skills': ['Problem Solving', 'Teamwork', 'Leadership', 'Adaptability'],
};

export const socials = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/namannn04' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/namannn04' },
  { id: 'x', label: 'X', url: 'https://x.com/namannn04' },
  { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/namannn04' },
  { id: 'discord', label: 'Discord', url: 'https://discord.com/users/736213483581866053' },
];
