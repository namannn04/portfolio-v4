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
  location?: string;
  description: string;
  highlights?: string[];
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
    location: 'Remote, Gurugram, India',
    current: true,
    highlights: [
      'Built a content management system for case studies, playbooks, thought leadership, videos, and newsroom content, with admin editing, previews, and publishing workflows.',
      'Developed AI survey question scoring and improvement suggestions across the Next.js app and Python agent, including scoring rules, LLM evaluation, caching, and tests.',
      'Implemented admin controls for survey analytics access, user impersonation, and invitation management.',
      'Improved public-page SEO with metadata, canonical URLs, structured data, and sitemap updates.',
    ],
    description:
      'At Flickly, I built a content management system for case studies, playbooks, thought leadership, videos, and newsroom content, with admin editing, previews, and publishing workflows. I developed AI survey question scoring and improvement suggestions across the Next.js app and Python agent, including scoring rules, LLM evaluation, caching, and tests. I also implemented admin controls for survey analytics access, user impersonation, and invitations, and improved public-page SEO with metadata, canonical URLs, structured data, and sitemap updates.',
    skills: ['Next.js', 'Python', 'AI Agents', 'LLM Evaluation', 'CMS', 'SEO'],
  },
  {
    id: 'zelosify',
    title: 'SDE Intern',
    company: 'Zelosify',
    period: 'Jul 2025 - Sept 2025',
    location: 'Remote, Tamil Nadu, India',
    image: '/assets/zelosify.jpg',
    highlights: [
      'Developed and enhanced full-stack dashboard features using Next.js, Node.js, and PostgreSQL, improving user workflows and data management.',
      'Integrated Amazon S3 for secure PDF uploads with dynamic S3 key generation and efficient file handling.',
      'Implemented authentication and role-based access control using Keycloak across multiple dashboards.',
      'Explored and integrated LLM-powered tools, including automatic ER diagram generation for improved database understanding.',
    ],
    description:
      'Zelosify is a growing technology company focused on simplifying Vendor and Contract Management for large enterprises. The company provides a platform where organizations can manage their entire vendor ecosystem — from contract creation and approvals to onboarding, workflow tracking, and compliance management in a secure and automated way. As a Software Development Engineer, I built responsive landing pages and role-based dashboards while maintaining CI/CD pipelines. I also implemented secure multi-user authentication via Keycloak and managed cloud storage using AWS S3.',
    skills: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Keycloak', 'AWS S3', 'Docker', 'LLM tooling'],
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
  highlights?: string[];
  status?: string;
  date?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'launchly',
    title: 'Launchly',
    kind: 'solo',
    date: 'Apr 2026',
    featured: true,
    description:
      'A full-stack deployment platform: connect a GitHub repository, set environment variables, and deploy the app to a live subdomain.',
    highlights: [
      'Built a full-stack deployment platform that lets users connect GitHub repositories, configure environment variables, and deploy apps on live subdomains.',
      'Designed an asynchronous deployment pipeline using Redis + BullMQ, with worker-based processing for cloning, installing, building, and starting runtimes.',
      'Implemented runtime detection for Next.js, Node.js, and static projects, along with health checks, status tracking, and live deployment logs.',
      'Developed subdomain-based routing and a dashboard to monitor deployment status, logs, and live URLs.',
    ],
    tags: ['Next.js', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Node.js'],
  },
  {
    id: 'presora',
    title: 'Presora',
    kind: 'solo',
    date: 'Aug 2025',
    featured: true,
    description:
      'A prescription safety platform for hospitals, doctors, and patients, with a medicine intelligence engine and healthcare-grade access control.',
    highlights: [
      'Developed a prescription safety platform for hospitals, doctors, and patients with secure role-based access control.',
      'Built a medicine intelligence engine leveraging a 250K+ medicine dataset, PostgreSQL trigram search, and fuzzy matching for real-time autocomplete.',
      'Designed patient health records, medication history, allergy tracking, and prescription management workflows.',
      'Implemented TOTP-based multi-factor authentication and consent-driven patient record access for healthcare-grade security.',
    ],
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Redis', 'Celery', 'Keycloak', 'Cloudinary', 'Docker'],
  },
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
    title: 'Career Compass',
    kind: 'group',
    date: 'Sept 2024',
    featured: true,
    image: '/assets/careercompass.jpg',
    highlights: [
      'Developed a career guidance platform with AI tools, roadmaps, and productivity techniques.',
      'Guiding roadmaps of 500+ careers.',
      'Created an admin panel using Node.js and Express to manage registrations and data.',
      'Built an interactive UI with React.js and Framer Motion, including profile and pagination features.',
    ],
    description:
      'CareerCompass is a project providing detailed career guidance using both manual resources and AI. Users can explore 500+ careers, learning about paths, skills, qualifications, counseling, and strategies.',
    contribution:
      'I contributed to the full stack: frontend UI/design, backend logic, and authentication. I also developed the admin panel for managing counselors and applications.',
    tags: ['Next.js', 'PostgreSQL', 'Prisma', 'Firebase', 'Node.js', 'Express.js', 'Framer Motion'],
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
  Languages: ['JavaScript', 'TypeScript', 'Python', 'C', 'C++', 'HTML', 'CSS', 'SQL'],
  'Libraries & Frameworks': [
    'Next.js', 'React', 'Node.js', 'Express.js', 'FastAPI', 'Prisma', 'TailwindCSS', 'shadcn/ui', 'Redux',
    'REST APIs', 'JWT', 'Bcrypt', 'Framer Motion', 'Material-UI', 'Bootstrap', 'Mongoose ODM',
  ],
  'Databases & Queues': ['PostgreSQL', 'MongoDB', 'MySQL', 'Firebase', 'Redis', 'BullMQ', 'Celery'],
  'Tools & Platforms': ['Git', 'Docker', 'AWS', 'Keycloak', 'Vercel', 'Netlify', 'Render', 'Cloudinary', 'GitHub Actions', 'Postman', 'Figma', 'VS Code'],
  'Soft Skills': ['Leadership', 'Adaptability', 'Teamwork', 'Problem Solving'],
};

export const socials = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/namannn04' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/namannn04' },
  { id: 'x', label: 'X', url: 'https://x.com/namannn04' },
  { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/namannn04' },
  { id: 'discord', label: 'Discord', url: 'https://discord.com/users/736213483581866053' },
];
