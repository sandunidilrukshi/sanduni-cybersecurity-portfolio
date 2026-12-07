import profilePhoto from '../assets/profile.jpg';
import {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  ProfileInfo,
  ProjectItem,
  ReferenceItem,
  SectionMeta,
  SkillGroup,
} from '../types/portfolio';

export const SECTIONS: SectionMeta[] = [
  {
    id: 'home',
    code: '01',
    label: 'HOME',
    shortLabel: 'HOME',
    subtitle: 'Core Node & Identity',
  },
  {
    id: 'about',
    code: '02',
    label: 'ABOUT',
    shortLabel: 'ABOUT',
    subtitle: 'Profile & Background',
  },
  {
    id: 'skills',
    code: '03',
    label: 'SKILLS',
    shortLabel: 'SKILLS',
    subtitle: 'Technical Arsenal',
  },
  {
    id: 'projects',
    code: '04',
    label: 'PROJECTS',
    shortLabel: 'PROJECTS',
    subtitle: 'Engineering Portfolio',
  },
  {
    id: 'education',
    code: '05',
    label: 'EDUCATION',
    shortLabel: 'EDU',
    subtitle: 'Academic & Experience',
  },
  {
    id: 'certifications',
    code: '06',
    label: 'CERTIFICATIONS',
    shortLabel: 'CERTS',
    subtitle: 'Credentials & Workshops',
  },
  {
    id: 'contact',
    code: '07',
    label: 'CONTACT',
    shortLabel: 'CONTACT',
    subtitle: 'Establish Connection',
  },
];

export const PROFILE: ProfileInfo = {
  name: 'SANDUNI ABEAWEERA',
  brandHandle: 'SANDUNI.NET',
  positioning: [
    'Network Technology',
    'Cybersecurity',
    'Network Infrastructure',
  ],
  headlineTitle: 'Network Technology Undergraduate',
  aboutShort:
    'I am an ICT undergraduate specializing in Network Technology, interested in enterprise networking, network infrastructure and cybersecurity.',
  aboutExtended:
    'Third-year Bachelor of Information and Communication Technology undergraduate specializing in Network Technology at the University of Sri Jayewardenepura. Interested in networking, cybersecurity and system administration, with practical experience in Cisco networking, network configuration, troubleshooting and web-based application development. Seeking an opportunity to apply technical knowledge and develop hands-on industry experience.',
  location: 'Homagama, Sri Lanka',
  phone: '+94 71 492 3987',
  email: 'sandunidilrukshi49@gmail.com',
  availability: 'OPEN TO PROFESSIONAL OPPORTUNITIES',
  profileImage: profilePhoto,
  profileAlt: 'Sanduni Abeaweera',
  cvUrl: '/Sanduni-Abeweera-CV.pdf',
  cvOriginalUrl:
    'https://network-cyber-portfolio.vercel.app/Sanduni-Abeweera-CV.pdf',
  originalPortfolioUrl: 'https://network-cyber-portfolio.vercel.app/',
  githubUrl: 'https://github.com/sandunidilrukshi',
  linkedinUrl: 'https://www.linkedin.com/in/sanduni-dilrukshika-b897a5385/',
  languages: [
    { name: 'Sinhala', level: 'Fluent' },
    { name: 'English', level: 'Intermediate' },
  ],
  softSkills: [
    'Adaptability',
    'Teamwork',
    'Time Management',
    'Effective Communication',
    'Problem Solving',
  ],
  highlights: [
    {
      label: 'EDUCATION',
      value: 'ICT Undergraduate',
      detail: 'University of Sri Jayewardenepura · CGPA 3.87/4.00',
    },
    {
      label: 'SPECIALIZATION',
      value: 'Network Technology',
      detail: 'Enterprise Connectivity, Routing & Infrastructure',
    },
    {
      label: 'INTERESTS',
      value: 'Networking & Cybersecurity',
      detail: 'Cisco Systems, Zero Trust & Threat Monitoring',
    },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'network-engineering',
    number: '01',
    category: 'NETWORK ENGINEERING',
    subtitle: 'Enterprise Connectivity',
    description:
      'Building structured, scalable and reliable enterprise network environments.',
    accent: 'cyan',
    skills: [
      'Enterprise Networking',
      'VLAN & Trunking',
      'Inter-VLAN Routing',
      'Network Segmentation',
    ],
    source: 'Original Site',
  },
  {
    id: 'routing-switching',
    number: '02',
    category: 'ROUTING & SWITCHING',
    subtitle: 'Network Infrastructure',
    description:
      'Exploring dynamic routing, switching technologies and network redundancy.',
    accent: 'blue',
    skills: ['OSPF Routing', 'STP / RSTP', 'EtherChannel / LACP', 'DHCP', 'NAT'],
    source: 'Original Site',
  },
  {
    id: 'network-security',
    number: '03',
    category: 'NETWORK SECURITY',
    subtitle: 'Infrastructure Protection',
    description:
      'Applying network access control and foundational security configurations.',
    accent: 'violet',
    skills: [
      'Access Control Lists',
      'Port Security',
      'SSH Configuration',
      'Firewall Concepts',
      'Secure Network Design',
      'Network Monitoring',
      'Phishing Detection',
    ],
    source: 'Original Site',
  },
  {
    id: 'tools-technologies',
    number: '04',
    category: 'TOOLS & TECHNOLOGIES',
    subtitle: 'Technical Environment',
    description:
      'Using practical tools to explore, configure and understand network environments.',
    accent: 'cyan',
    skills: [
      'Cisco Packet Tracer',
      'Wireshark',
      'Linux Fundamentals',
      'Git & GitHub',
      'Postman',
      'Vite',
    ],
    source: 'Original Site',
  },
  {
    id: 'programming-web',
    number: '05',
    category: 'PROGRAMMING & WEB SYSTEMS',
    subtitle: 'Security & Monitoring Applications',
    description:
      'Developing full-stack security dashboards, topology simulators and diagnostic web tools.',
    accent: 'blue',
    skills: [
      'Python',
      'TypeScript',
      'JavaScript',
      'Java',
      'C',
      'SQL',
      'React.js',
      'Node.js',
      'Express.js',
      'Flask',
    ],
    source: 'CV Profile',
  },
  {
    id: 'databases',
    number: '06',
    category: 'DATABASES & LOG STORAGE',
    subtitle: 'Data Persistence',
    description:
      'Storing security logs, device states and structured application records.',
    accent: 'violet',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL'],
    source: 'CV Profile',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-01',
    code: 'PROJECT_01',
    name: 'Secure MultiSite Enterprise Network',
    subtitle: 'ENTERPRISE NETWORKING',
    category: 'NETWORKING',
    featured: true,
    description:
      'A multi-site Cisco enterprise network simulation featuring network segmentation, routing, redundancy and secure connectivity.',
    technologies: [
      'Cisco Packet Tracer',
      'VLAN',
      'HSRP',
      'OSPF',
      'LACP',
      'RSTP',
      'WLC',
    ],
    githubUrl:
      'https://github.com/sandunidilrukshi/Secure-MultiSite-Enterprise-Network',
    caseStudy: [
      {
        number: '01',
        label: 'NETWORK ARCHITECTURE',
        detail:
          'Hierarchical Core, Distribution and Access layer enterprise network with branch connectivity.',
      },
      {
        number: '02',
        label: 'IMPLEMENTATION',
        detail:
          'VLAN segmentation, inter-VLAN routing, Layer 3 switching, HSRP, RSTP, 802.1Q trunking, LACP EtherChannel and WLC.',
      },
      {
        number: '03',
        label: 'NETWORK DESIGN',
        detail:
          'Separate Management, HR, Finance, IT, Servers, Guest and Voice networks.',
      },
      {
        number: '04',
        label: 'VALIDATION',
        detail:
          'Network connectivity, redundancy, spanning-tree behaviour and switching configurations.',
      },
    ],
  },
  {
    id: 'project-02',
    code: 'PROJECT_02',
    name: 'Cisco Enterprise VLAN Network',
    subtitle: 'NETWORK ENGINEERING',
    category: 'NETWORKING',
    description:
      'An enterprise network implementation focused on departmental VLAN segmentation, inter-VLAN routing and access control.',
    technologies: [
      'Cisco Packet Tracer',
      'VLAN',
      'DHCP',
      'ACL',
      'SSH',
      'Port Security',
    ],
    githubUrl:
      'https://github.com/sandunidilrukshi/Cisco-Enterprise-VLAN-Network',
    caseStudy: [
      {
        number: '01',
        label: 'NETWORK DESIGN',
        detail:
          'Department-based enterprise network segmentation using Cisco Packet Tracer.',
      },
      {
        number: '02',
        label: 'IMPLEMENTATION',
        detail:
          'VLANs, 802.1Q trunking, Router-on-a-Stick and inter-VLAN routing.',
      },
      {
        number: '03',
        label: 'SECURITY',
        detail:
          'ACL restrictions, sticky MAC Port Security and SSH remote management.',
      },
      {
        number: '04',
        label: 'VERIFICATION',
        detail:
          'DHCP allocation, VLAN connectivity, ACL restrictions and secure management access.',
      },
    ],
  },
  {
    id: 'project-03',
    code: 'PROJECT_03',
    name: 'Cisco OSPF Enterprise Network',
    subtitle: 'ROUTING & SWITCHING',
    category: 'NETWORKING',
    description:
      'A Cisco enterprise routing project demonstrating dynamic routing using OSPF and interconnected router networks.',
    technologies: ['Cisco Packet Tracer', 'OSPF', 'IPv4', 'Dynamic Routing'],
    githubUrl:
      'https://github.com/sandunidilrukshi/Cisco-OSPF-Enterprise-Network',
  },
  {
    id: 'project-04',
    code: 'PROJECT_04',
    name: 'Network Traffic Analysis Using Wireshark',
    subtitle: 'NETWORK ANALYSIS',
    category: 'NETWORKING',
    description:
      'A practical packet analysis project exploring network protocols and packet behaviour through Wireshark captures, including TCP retransmissions and communication patterns.',
    technologies: ['Wireshark', 'ICMP', 'DNS', 'TCP', 'UDP', 'DHCP'],
    githubUrl:
      'https://github.com/sandunidilrukshi/Network-Traffic-Analysis-Using-Wireshark',
  },
  {
    id: 'project-05',
    code: 'PROJECT_05',
    name: 'Network Monitor Dashboard',
    subtitle: 'NETWORK MONITORING',
    category: 'NETWORKING',
    description:
      'A web-based network monitoring dashboard for checking device availability and displaying connectivity status.',
    technologies: ['React', 'Node.js', 'Express.js', 'ICMP'],
    githubUrl:
      'https://github.com/sandunidilrukshi/network-monitor-dashboard',
  },
  {
    id: 'project-06',
    code: 'PROJECT_06',
    name: 'Network Intrusion Detection System',
    subtitle: 'CYBERSECURITY',
    category: 'CYBERSECURITY',
    description:
      'A network security monitoring application with real-time alert updates and stored network log information.',
    technologies: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'Security Monitoring',
      'Chart.js',
    ],
    githubUrl:
      'https://github.com/sandunidilrukshi/AI-Based-Network-Intrusion-Detection-System-Using-Node.js',
    caseStudy: [
      {
        number: '01',
        label: 'SYSTEM ARCHITECTURE',
        detail:
          'Node.js and Express backend integrated with MongoDB and a real-time security dashboard.',
      },
      {
        number: '02',
        label: 'IMPLEMENTATION',
        detail:
          'Simulated DDoS, Port Scan, SQL Injection and Brute Force attack detection.',
      },
      {
        number: '03',
        label: 'REAL-TIME MONITORING',
        detail:
          'Socket.IO live updates, threat statistics and colour-coded security visualisation.',
      },
      {
        number: '04',
        label: 'LOG MANAGEMENT',
        detail: 'Searchable attack logs and CSV report export.',
      },
    ],
  },
  {
    id: 'project-07',
    code: 'PROJECT_07',
    name: 'Zero Trust Network Architecture Simulator',
    subtitle: 'ZERO TRUST SECURITY',
    category: 'CYBERSECURITY',
    description:
      'A simulator exploring identity-based authentication, access control, device trust and risk-based security decisions.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    githubUrl:
      'https://github.com/sandunidilrukshi/zero-trust-network-architecture-simulator',
    caseStudy: [
      {
        number: '01',
        label: 'SECURITY MODEL',
        detail: 'Zero Trust approach based on Never Trust, Always Verify.',
      },
      {
        number: '02',
        label: 'AUTHENTICATION',
        detail: 'JWT-based authentication and role-based access control.',
      },
      {
        number: '03',
        label: 'DEVICE TRUST',
        detail:
          'Device registration, trust scores and security policy evaluation.',
      },
      {
        number: '04',
        label: 'RISK MANAGEMENT',
        detail:
          'Risk scoring, access request evaluation, security alerts and access logs.',
      },
    ],
  },
  {
    id: 'project-08',
    code: 'PROJECT_08',
    name: 'PhishGuard',
    subtitle: 'PHISHING AWARENESS',
    category: 'CYBERSECURITY',
    description:
      'An educational phishing-awareness application for inspecting URLs and email text for suspicious indicators.',
    technologies: [
      'React',
      'TypeScript',
      'Python',
      'Flask',
      'REST API',
      'PostgreSQL',
    ],
    githubUrl: 'https://github.com/sandunidilrukshi/PhishGuard',
    caseStudy: [
      {
        number: '01',
        label: 'APPLICATION',
        detail: 'Educational phishing-awareness web application.',
      },
      {
        number: '02',
        label: 'FRONTEND',
        detail: 'React, TypeScript and Vite.',
      },
      {
        number: '03',
        label: 'BACKEND',
        detail: 'Python, Flask, Flask-CORS and Gunicorn.',
      },
      {
        number: '04',
        label: 'SECURITY FEATURES',
        detail:
          'URL analysis, suspicious email text inspection, basic password strength checking and URL scan history.',
      },
      {
        number: '05',
        label: 'DEPLOYMENT',
        detail: 'Frontend deployed on Vercel and backend deployed on Render.',
      },
    ],
  },
  {
    id: 'project-09',
    code: 'PROJECT_09',
    name: 'LinkLogic',
    subtitle: 'NETWORK DESIGN SIMULATOR',
    category: 'DEVELOPMENT',
    description:
      'An interactive application for designing network topologies, configuring devices and exploring connectivity troubleshooting.',
    technologies: ['React', 'TypeScript', 'Vite', 'React Flow', 'Node.js'],
    githubUrl: 'https://github.com/sandunidilrukshi/LinkLogic',
  },
  {
    id: 'project-10',
    code: 'PROJECT_10',
    name: 'Library Management System',
    subtitle: 'FULL-STACK DEVELOPMENT',
    category: 'DEVELOPMENT',
    description:
      'A full-stack library management application developed using the MERN technology stack.',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    githubUrl:
      'https://github.com/sandunidilrukshi/Library-Management-System',
  },
  {
    id: 'project-11',
    code: 'CV_ARCHIVE',
    name: 'Green Trade (Online Marketplace) – Group Project',
    subtitle: 'FULL-STACK DEVELOPMENT',
    category: 'DEVELOPMENT',
    description:
      'Developed a web-based marketplace platform that connects buyers and sellers directly through one platform.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Chart.js'],
    sourceNote: 'Listed on original CV PDF (repository URL not provided).',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bict',
    period: '2024 – Present',
    degree: 'Bachelor of Information and Communication Technology (ICT)',
    institution: 'University of Sri Jayewardenepura',
    faculty: 'Faculty of Technology',
    specialization: 'Network Technology Specification',
    metric: 'CGPA: 3.87 / 4.00',
    description:
      'Undergraduate studies with a specialization in Network Technology, developing knowledge in networking, infrastructure and cybersecurity.',
  },
  {
    id: 'al',
    period: '2020 – 2023',
    degree: 'G.C.E. Advanced Level',
    institution: 'National Examination · Sri Lanka',
    metric: 'District Rank: 1 | Island Rank: 22',
    description:
      'Achieved top national ranking prior to entering the Faculty of Technology at the University of Sri Jayewardenepura.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'boc',
    category: 'INDUSTRY EXPOSURE',
    role: 'Trainee',
    organization: 'Bank of Ceylon',
    description: 'Professional trainee experience at Bank of Ceylon.',
  },
  {
    id: 'cryptox',
    category: 'PROFESSIONAL ENGAGEMENT',
    role: 'Finance Crew Member',
    organization: 'CryptoX 2.0 (CRPTX 2.0)',
    description:
      'Participation as a member of the Finance Crew, contributing to financial coordination and event-related activities.',
  },
  {
    id: 'icts',
    category: 'COMMUNITY & LEADERSHIP',
    role: 'Society Member',
    organization: 'ICTS Society — University of Sri Jayewardenepura',
    description:
      'Involvement in the university ICT community, participating in society activities, technical events and collaborative initiatives.',
  },
  {
    id: 'ieee',
    category: 'COMMUNITY & LEADERSHIP',
    role: 'Student Member',
    organization: 'IEEE Student Branch',
    description: 'Engagement with the university IEEE student community.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cisco-cyber-threat',
    title: 'Cyber Threat Management',
    issuer: 'Cisco Networking Academy',
    date: 'April 2026',
    type: 'Certification',
    description:
      'Completed Cisco Networking Academy training covering threat landscape analysis, security governance, and cyber threat management practices.',
    verificationNote:
      'Credential URL not provided in source portfolio or CV PDF.',
    source: 'Original CV PDF',
  },
  {
    id: 'cisco-intro-cyber',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: 'April 2026',
    type: 'Certification',
    description:
      'Completed Cisco Networking Academy foundational cybersecurity curriculum exploring network defense, cyber threats, and security principles.',
    verificationNote:
      'Credential URL not provided in source portfolio or CV PDF.',
    source: 'Original CV PDF',
  },
  {
    id: 'hplife-ai',
    title: 'Critical Thinking in the AI Era',
    issuer: 'HP LIFE',
    date: 'February 2026',
    type: 'Certification',
    description:
      'Completed HP LIFE program on analytical evaluation, structured problem-solving, and critical thinking alongside modern AI tools.',
    verificationNote:
      'Credential URL not provided in source portfolio or CV PDF.',
    source: 'Original CV PDF',
  },
  {
    id: 'hplife-networking',
    title: 'Professional Networking for Career Growth',
    issuer: 'HP LIFE',
    date: 'February 2026',
    type: 'Certification',
    description:
      'Completed HP LIFE professional development course focused on career growth, technical communication, and industry relationship building.',
    verificationNote:
      'Credential URL not provided in source portfolio or CV PDF.',
    source: 'Original CV PDF',
  },
  {
    id: 'iciet-2025',
    title: 'ICIET 2025 Pre-Conference Workshop',
    issuer: 'ICIET 2025',
    date: '2025',
    type: 'Workshop',
    description:
      'Pre-Conference Workshop Participant — Participation in the ICIET 2025 Pre-Conference Workshop.',
    verificationNote:
      'Workshop certificate URL not provided on original website.',
    source: 'Original Website (NODE_04)',
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    name: 'Dr. AAM.Matheeh',
    role: 'Senior Lecturer',
    department: 'Faculty of Technology, University of Sri Jayewardenepura',
    phone: '+94 76 787 2105',
    email: 'matheeh@sjp.ac.lk',
  },
  {
    name: 'Ms. K.K.Upeksha Hansani',
    role: 'Lecturer',
    department: 'Faculty of Technology, University of Sri Jayewardenepura',
    phone: '+94 76 395 3691',
    email: 'upekshahansani@sjp.ac.lk',
  },
];
