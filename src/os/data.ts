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
  "Hello! I'm Naman Dadhich, a Full Stack Developer with a passion for coding and more than two years of hands-on experience building web applications. I'm currently a Full Stack Engineer at Flickly, where I work on content publishing, AI-assisted survey tools, admin workflows, and SEO. Previously, I was an SDE Intern at Zelosify, building dashboard features and secure file-handling workflows. I started my journey with the MERN stack and now I primarily build projects using Next.js and TypeScript, focusing on scalable and efficient solutions. I am committed to building stylish, clean, and responsive user interfaces as well as robust, scalable backend systems that together deliver great user experiences.",
  'My path into the field of web development was ignited in my second semester. Although my first projects during the third semester were learning bases in nature (as you can observe in my projects section), a real chance materialized when I spearheaded the development of a website for a hackathon as a project organizer. This one changed how I approached the work, focusing on collaborative work and enabling me to contribute more profoundly. At Geek Room MSIT I grew from Web Developer to Deputy Head and then Head of the Development Department, leading development initiatives across multiple projects. At the Google Developer Groups on Campus (formerly GDSC) MSIT chapter, I was Head of Development and later Chief Advisor. Today I work on Growth and Distribution at Geek Room. Through these roles, I have gained extensive experience leading team-based projects, mentoring developers, and driving impactful technical solutions.',
  'Beyond development leadership, I have been actively involved in organizing hackathons and ideathons, ranging from MLH-backed national-level to a global-level hackathon. I have also contributed as a mentor in multiple hackathons, supporting teams with technical guidance and strategic direction.',
  "Outside of the world of code, I absolutely love playing chess—even during boring college lectures, you'll often find me engrossed in a game. I also enjoy the quiet pleasures of listening to music and taking time to recharge. I am always eager to learn and grow as a coder, welcoming new challenges and striving to create meaningful digital solutions.",
];

export type Role = {
  title: string;
  period: string;
  mode?: string; // Remote, Hybrid, On-site
  description?: string;
  highlights?: string[];
};

export type Experience = {
  id: string;
  company: string;
  type: 'Full-time' | 'Internship';
  period: string; // whole time at the organisation
  location?: string;
  about?: string;
  image?: string;
  current?: boolean;
  roles: Role[]; // newest first
  skills: string[];
};

// Source of truth: LinkedIn (Dec 2026) for titles and dates, resume for the bullet points.
export const experience: Experience[] = [
  {
    id: 'flickly',
    company: 'Flickly',
    type: 'Internship',
    period: 'Aug 2026 - Present',
    location: 'Gurugram, India',
    current: true,
    roles: [
      {
        title: 'Full Stack Engineer',
        period: 'Aug 2026 - Present',
        mode: 'Hybrid',
        highlights: [
          'Built a content management system for case studies, playbooks, thought leadership, videos, and newsroom content, with admin editing, previews, and publishing workflows.',
          'Developed AI survey question scoring and improvement suggestions across the Next.js app and Python agent, including scoring rules, LLM evaluation, caching, and tests.',
          'Implemented admin controls for survey analytics access, user impersonation, and invitation management.',
          'Improved public-page SEO with metadata, canonical URLs, structured data, and sitemap updates.',
        ],
      },
    ],
    skills: ['Next.js', 'Python', 'AI Agents', 'LLM Evaluation', 'CMS', 'SEO'],
  },
  {
    id: 'geekroom',
    company: 'Geek Room',
    type: 'Full-time',
    period: 'Sep 2026 - Present',
    location: 'New Delhi, India',
    about: 'A community dedicated to helping each other get better at coding together.',
    image: '/assets/gr.jpg',
    current: true,
    roles: [{ title: 'Growth and Distribution', period: 'Sep 2026 - Present', mode: 'Remote' }],
    skills: ['Growth', 'Distribution', 'Community Building'],
  },
  {
    id: 'geekroom-msit',
    company: 'Geek Room MSIT',
    type: 'Full-time',
    period: 'Oct 2024 - Sep 2026',
    location: 'New Delhi, India',
    about: 'The MSIT chapter of the Geek Room coding community.',
    image: '/assets/gr.jpg',
    roles: [
      {
        title: 'Head of Development Department',
        period: 'Aug 2025 - Sep 2026',
        mode: 'Hybrid',
        description: 'Led the development department and oversaw development initiatives across multiple chapter projects.',
      },
      {
        title: 'Deputy Head of Development Department',
        period: 'Feb 2025 - Aug 2025',
        mode: 'Hybrid',
        description:
          'Supported ongoing technical initiatives and collaborated with the team on new projects, helping with team coordination, skill development and members’ professional profiles.',
      },
      { title: 'Web Developer', period: 'Oct 2024 - Feb 2025', mode: 'On-site' },
    ],
    skills: ['Web Development', 'Full-Stack Development', 'Team Leadership', 'Community Building'],
  },
  {
    id: 'gdg',
    company: 'Google Developer Groups on Campus, MSIT',
    type: 'Full-time',
    period: 'Oct 2024 - Sep 2026',
    location: 'New Delhi, India',
    image: '/assets/gdg.jpeg',
    roles: [
      {
        title: 'Chief Advisor',
        period: 'Aug 2025 - Sep 2026',
        mode: 'Hybrid',
        description: 'Advised the chapter leadership after my term as Head of Development.',
      },
      {
        title: 'Head of Development Department',
        period: 'Oct 2024 - Aug 2025',
        highlights: [
          'Led a team of developers and organised coding workshops, hands-on sessions and hackathons to help students improve their technical skills.',
          'Ran LinkedIn and GitHub profile challenges, assigned tasks, and facilitated hands-on projects to boost members’ professional presence.',
          'Worked with the design team to guide developers building the club website through to delivery.',
        ],
      },
    ],
    skills: ['Leadership', 'Web Development', 'Technical Mentorship', 'Event Organization', 'Code Review'],
  },
  {
    id: 'zelosify',
    company: 'Zelosify',
    type: 'Internship',
    period: 'Jul 2025 - Sep 2025',
    location: 'Delhi, India',
    image: '/assets/zelosify.jpg',
    roles: [
      {
        title: 'SDE Intern',
        period: 'Jul 2025 - Sep 2025',
        mode: 'Remote',
        highlights: [
          'Developed and enhanced full-stack dashboard features using Next.js, Node.js, and PostgreSQL, improving user workflows and data management.',
          'Integrated Amazon S3 for secure PDF uploads with dynamic S3 key generation and efficient file handling.',
          'Implemented authentication and role-based access control using Keycloak across multiple dashboards.',
          'Explored and integrated LLM-powered tools, including automatic ER diagram generation for improved database understanding.',
        ],
      },
    ],
    skills: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma ORM', 'Keycloak', 'AWS S3', 'LLM tooling'],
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
  { id: 'github', label: 'GitHub', handle: '@namannn04', url: 'https://github.com/namannn04' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'in/namannn04', url: 'https://linkedin.com/in/namannn04' },
  { id: 'x', label: 'X', handle: '@namannn04', url: 'https://x.com/namannn04' },
  { id: 'instagram', label: 'Instagram', handle: '@namannn04', url: 'https://instagram.com/namannn04' },
  { id: 'discord', label: 'Discord', handle: 'Send me a DM', url: 'https://discord.com/users/736213483581866053' },
];
