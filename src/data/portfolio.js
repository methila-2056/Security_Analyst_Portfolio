export const profile = {
  name: 'Methila M',
  firstName: 'Methila',
  initial: 'M',
  role: 'Cybersecurity Analyst',
  status: 'Open to opportunities',
  email: 'methilashiv@gmail.com',
  phone: '+91 6374155676',
  phoneHref: 'tel:+916374155676',
  location: 'Cuddalore, India',
  locationFull: 'Cuddalore, Tamil Nadu, India',
  nationality: 'Indian',
  linkedin: 'https://www.linkedin.com/in/methila2005',
  linkedinLabel: 'linkedin.com/in/methila2005',
  github: 'https://github.com/methila-2056',
  githubLabel: 'github.com/methila-2056',
  resume: `${import.meta.env.BASE_URL}resume.pdf`,
  resumeName: 'Methila_M_Cybersecurity_Analyst_Resume.pdf',
  intro:
    'I work on the defensive side of security — reading the noise, finding the signal, and making systems harder to break.',
  summary:
    'Cybersecurity-focused professional with a foundation in network security, security operations, threat detection, vulnerability assessment, incident response, and information security. Hands-on exposure through projects involving SIEM monitoring, security event analysis, network traffic investigation, and vulnerability assessment using industry-relevant tools and frameworks.',
  outlook:
    'Strong analytical thinking, technical problem-solving, and a healthy respect for the details. I like the work that happens before an incident becomes a headline — understanding behaviour, tightening controls, and leaving systems clearer than I found them.',
  focus: ['Security Operations', 'Threat Detection', 'Vulnerability Assessment', 'Incident Response'],
};

export const navLinks = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'experience', label: 'Experience', index: '02' },
  { id: 'projects', label: 'Case Files', index: '03' },
  { id: 'skills', label: 'Skills', index: '04' },
  { id: 'credentials', label: 'Credentials', index: '05' },
  { id: 'education', label: 'Education', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
];

export const stats = [
  { value: '8.91', suffix: '/10', label: 'CGPA', detail: 'B.Tech CSE' },
  { value: '02', label: 'Internships', detail: 'Enterprise & product' },
  { value: '02', label: 'Case files', detail: 'Research & lab' },
  { value: '2027', label: 'Graduating', detail: 'Class of 2027' },
];

export const quickFacts = [
  { label: 'Based in', value: 'Cuddalore, India' },
  { label: 'Studying', value: 'B.Tech CSE, RGCE&T' },
  { label: 'Graduating', value: '2027' },
  { label: 'Nationality', value: 'Indian' },
  { label: 'Availability', value: 'Open to work' },
];

export const principles = [
  {
    number: '01',
    title: 'Read the signal',
    copy: 'Separate real risk from background noise before reaching for a tool.',
  },
  {
    number: '02',
    title: 'Verify the path',
    copy: 'Reconstruct what happened, then name it. Evidence first, verdict second.',
  },
  {
    number: '03',
    title: 'Harden the edge',
    copy: 'Turn each finding into a durable control, not a one-off fix.',
  },
];

export const experience = [
  {
    company: 'DataSwitch Inc.',
    role: 'Product Development Intern — Java',
    period: 'Feb — Mar 2026',
    type: 'INTERNSHIP',
    context: 'Enterprise data integration',
    summary: 'Backend engineering across enterprise data movement and API reliability.',
    bullets: [
      'Built and troubleshot ETL workflows with Talend and SSIS, resolving XML-to-JSON transformation issues and improving data integration across enterprise systems.',
      'Performed database validation, REST API testing, and backend debugging with SQL and Postman to keep data accurate and interfaces dependable.',
      'Partnered with senior developers in an Agile team to investigate issues, document solutions, and maintain backend services using Git and Jira.',
    ],
    tags: ['Java', 'Talend', 'SSIS', 'SQL', 'Postman', 'Git', 'Jira'],
  },
  {
    company: 'Shine Craft Technologies',
    role: 'Full Stack Web Developer',
    period: 'Apr — Sep 2026',
    type: 'PRODUCT ENGINEERING',
    context: 'Full-stack payroll platform',
    summary: 'Shipping production workflows across a payroll and attendance platform.',
    bullets: [
      'Contributed to a full-stack payroll application with Next.js, React, TypeScript, Node.js, Express.js, and PostgreSQL — building employee management, admin dashboards, authentication, and RESTful API integration.',
      'Developed payroll and attendance workflows with Prisma ORM, supporting salary calculations, CSV/XLSX uploads, employee records, attendance tracking, and Jibble API integration through OAuth 2.0.',
      'Implemented automated payslip generation with Puppeteer and HTML-to-PDF rendering, alongside backend services for salary processing, PDF downloads, SMTP integration, audit logging, and database management.',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'OAuth 2.0'],
  },
];

const caseNotesLink = (subject) => `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

export const projects = [
  {
    id: 'assrd',
    file: 'CASE 01',
    classification: 'RESEARCH',
    title: 'Ransomware Detection & Real-Time Encryption Alerts',
    subtitle: 'ASSRD · Adaptive server-side ransomware detection',
    period: 'Jul — Nov 2026',
    accent: 'orange',
    visual: 'assrd',
    summary:
      'A server-side detection layer that watches how files behave, not just what they contain — built to catch encryption in motion.',
    bullets: [
      'Built an Adaptive Server-Side Ransomware Detection (ASSRD) framework with Fluent Bit and InfluxDB for quasi-real-time file-operation monitoring — detecting suspicious creation, renaming, deletion, and encryption patterns without client-side instrumentation.',
      'Engineered multi-scale temporal aggregation with 26 derived features and evaluated five classifiers: Random Forest, SVM, Decision Tree, AdaBoost, and XGBoost.',
      'Applied cost-sensitive thresholding, feature attribution, concept-drift monitoring, and detection evaluation to keep the model honest as behaviour changes.',
    ],
    tags: ['Fluent Bit', 'InfluxDB', 'Python', 'XGBoost', 'Random Forest', 'Concept Drift'],
    cta: 'Request the case notes',
    ctaHref: caseNotesLink('ASSRD case notes'),
  },
  {
    id: 'network',
    file: 'CASE 02',
    classification: 'PERSONAL LAB',
    title: 'Network Intrusion & Vulnerability Management',
    subtitle: 'Packet analysis · intrusion monitoring · CVSS triage',
    period: 'Feb — Jun 2026',
    accent: 'cobalt',
    visual: 'network',
    summary:
      'A hands-on network defence environment: capture the traffic, question the anomaly, and turn exposure into a prioritised fix list.',
    bullets: [
      'Built a network monitoring environment with Wireshark and Suricata to analyse packets, monitor TCP/IP, DNS, DHCP, and HTTP/HTTPS traffic, and investigate suspicious activity.',
      'Performed authorised reconnaissance, port scanning, service enumeration, and VAPT using Nmap, OpenVAS, and Burp Suite to surface network and web application weaknesses.',
      'Evaluated findings through CVE/CVSS and OWASP Top 10 and prepared prioritised vulnerability assessment and remediation reports.',
    ],
    tags: ['Wireshark', 'Suricata', 'Nmap', 'OpenVAS', 'Burp Suite', 'CVE / CVSS'],
    cta: 'Ask about this lab',
    ctaHref: caseNotesLink('Network intrusion lab'),
  },
];

export const skillGroups = [
  {
    title: 'Cybersecurity Fundamentals',
    items: [
      'Network Security',
      'Information Security',
      'Security Operations (SOC)',
      'SIEM',
      'Threat Detection',
      'Incident Response',
      'Vulnerability Assessment',
      'Risk Assessment',
      'Cloud Security',
      'Application Security',
      'API Security',
    ],
  },
  {
    title: 'Networking',
    items: [
      'TCP/IP',
      'DNS',
      'DHCP',
      'HTTP/HTTPS',
      'OSI Model',
      'IP Addressing',
      'Subnetting',
      'Firewalls',
      'VPN',
      'Network Protocols',
      'Network Traffic Analysis',
    ],
  },
  {
    title: 'Security Tools',
    items: ['Wireshark', 'Nmap', 'Burp Suite', 'Splunk', 'Wazuh', 'Kali Linux', 'VirusTotal', 'Windows Defender'],
  },
  {
    title: 'Operating Systems',
    items: ['Linux (Ubuntu, Kali)', 'Windows', 'Linux Command Line', 'Windows Event Logs', 'System Log Analysis'],
  },
  {
    title: 'Programming & Scripting',
    items: ['Python', 'Java', 'SQL', 'Bash', 'PowerShell'],
  },
  {
    title: 'Frameworks & Security Concepts',
    items: [
      'MITRE ATT&CK',
      'OWASP Top 10',
      'NIST Cybersecurity Framework',
      'ISO/IEC 27001',
      'CVE',
      'CVSS',
      'IAM',
      'RBAC',
      'MFA',
      'IDS/IPS',
      'Encryption',
      'Hashing',
      'Authentication',
      'Authorization',
      'Endpoint Security',
    ],
  },
  {
    title: 'Academic & Technical Foundations',
    items: [
      'Computer Networks',
      'Operating Systems',
      'Database Management Systems',
      'Data Structures',
      'Programming Fundamentals',
    ],
  },
];

export const certifications = [
  {
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte',
    date: 'November 2026',
    kind: 'JOB SIMULATION',
  },
  {
    title: 'Cyber Security Operations Job Simulation',
    issuer: 'DATACOM',
    date: 'November 2026',
    kind: 'JOB SIMULATION',
  },
];

export const achievements = [
  {
    title: 'Team Lead',
    detail: 'Smart India Hackathon 2025',
    date: 'Oct — Nov 2025',
    kind: 'LEADERSHIP',
  },
  {
    title: 'Best Team Award',
    detail: 'National-Level Hackathon',
    date: 'March 2025',
    kind: 'RECOGNITION',
  },
];

export const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    shortDegree: 'B.Tech CSE',
    institution: 'Rajiv Gandhi College of Engineering and Technology',
    location: 'Puducherry, India',
    period: 'Expected 2027',
    score: '8.91',
    scoreSuffix: '/10.0',
    scoreLabel: 'CGPA',
    featured: true,
  },
  {
    degree: 'Higher Secondary School Certificate (HSC)',
    shortDegree: 'HSC',
    institution: "St. Anne's Girls' Higher Secondary School",
    location: 'Cuddalore, India',
    score: '75',
    scoreSuffix: '%',
    scoreLabel: 'Percentage',
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    shortDegree: 'SSLC',
    institution: 'Sri Saraswathi Vidhyaalaya Matriculation Higher Secondary School',
    location: 'Cuddalore, India',
    score: '75',
    scoreSuffix: '%',
    scoreLabel: 'Percentage',
  },
];

export const telemetry = {
  events: [
    { time: '14:02:11', file: 'Q3_report.pdf', action: 'RENAMED', tone: 'warn' },
    { time: '14:02:12', file: 'backup.7z', action: 'ENCRYPTED', tone: 'alert' },
    { time: '14:02:13', file: 'payroll.xlsx', action: 'WRITE BURST', tone: 'watch' },
  ],
  ports: [
    { port: '22', service: 'SSH', state: 'OPEN', tone: 'ok' },
    { port: '80', service: 'HTTP', state: 'OPEN', tone: 'ok' },
    { port: '443', service: 'HTTPS', state: 'FILTERED', tone: 'warn' },
    { port: '445', service: 'SMB', state: 'HIGH RISK', tone: 'alert' },
    { port: '3389', service: 'RDP', state: 'CLOSED', tone: 'muted' },
  ],
};
