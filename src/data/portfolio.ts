export type JourneyStatus = "Completed" | "In Progress" | "Planned";

export interface SkillItem {
  name: string;
  evidenceTitle: string;
  evidenceType: "Professional Experience" | "Project" | "Lab" | "Certification";
  evidenceDetail: string;
  repoUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: "server" | "container" | "cloud" | "code" | "network" | "shield";
  summary: string;
  skills: SkillItem[];
}

export interface EcosystemNode {
  id: string;
  label: string;
  category: string;
  shortTag: string;
  x: number; // percentage on 1000x560 canvas
  y: number;
  knowledge: string;
  projectOrLab: string;
  evidenceKind: "Experience & Project" | "Project" | "Lab & Project" | "Certification & Project" | "Experience & Labs";
  repoName?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Graduation Project" | "Independent Project" | "Cloud Project" | "Engineering Labs";
  badge: string;
  description: string;
  stack: string[];
  implementationDetails: string[];
  githubUrl?: string;
  githubLabel?: string;
  architectureKind?: "dual-branch" | "helpdesk-api" | "fitmeal-ai" | "devops-labs";
}

export interface JourneyItem {
  id: string;
  area: string;
  status: JourneyStatus;
  focus: string;
  evidence: string;
  nextMilestone: string;
  repoUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  summary: string;
  category: "Cloud" | "Infrastructure" | "Leadership" | "AI & Engineering";
}

export interface GitHubRepoItem {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  updated_at?: string;
}

export const PROFILE = {
  brand: "AHMED.OS",
  brandSub: "Engineering Beyond Code",
  tagline:
    "Building Reliable Systems. Automating Infrastructure. Engineering the Future.",
  name: "Ahmed Alawar",
  role: "DevOps Engineer",
  positioning: "DevOps Engineer | Cloud & Infrastructure",
  heroHeadline: "Engineering Reliable Infrastructure.",
  heroDescription:
    "Communication and Electronics Engineering graduate with a background in software engineering, cybersecurity, networking, and cloud technologies. Focused on building reliable infrastructure, automating workflows, and developing scalable systems.",
  location: "Cairo, Egypt",
  email: "ahmedalawar8@gmail.com",
  linkedin: "https://www.linkedin.com/in/ahmedalawar/",
  github: "https://github.com/ahmedalawar",
  githubUsername: "ahmedalawar",
  resumePath: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Ahmed_Alawar_CV.pdf`,
  languages: ["Arabic (Native)", "English (Fluent)", "French (Beginner)"],
  education: {
    degree: "Bachelor's Degree in Communication and Electronics Engineering",
    institution: "Benha University",
    period: "Sep 2019 – Jun 2024",
    graduationProject:
      "Secured Dual-Branch Corporate Network Topology with Site-to-Site VPNs, Enterprise Firewalls, Cisco Routers & Switches, and built-in Network IPS (Grade: Excellent).",
    coursework: [
      "CCNA (TCP/IP, DNS, Routing & Switching, VLANs, ACLs)",
      "Network Security",
      "Operating Systems (Linux & Windows)",
      "Programming Fundamentals",
    ],
  },
  aboutParagraphs: [
    "I am a Communication and Electronics Engineering graduate from Benha University (2024) building a focused career in DevOps and Cloud Infrastructure. My engineering foundation spans backend software development with Python and Django, daily Linux system administration, enterprise networking, and practical cybersecurity defense.",
    "Through freelance backend work and hands-on infrastructure labs, I containerize applications with Docker, configure Nginx as a reverse proxy and hardened web server, and automate operational tasks with Bash, Python, and PowerShell. Alongside this, I teach Cybersecurity, Networking, and Python at iSchool—having delivered 1,000+ live sessions focused on real-time troubleshooting and clear systems thinking.",
    "Certified as an AWS Certified Cloud Practitioner and Huawei Cloud Certified Developer Associate (HCCDA), I am intentionally bridging software engineering, network security, and cloud operations—continuing to deepen my skills across CI/CD, Infrastructure as Code, Kubernetes, and observability.",
  ],
  aboutPillars: [
    {
      label: "Education",
      value: "B.Sc. Communication & Electronics Engineering",
      detail: "Benha University (2019–2024) · Graduation Project Grade: Excellent",
    },
    {
      label: "Cloud Credentials",
      value: "AWS CCP & Huawei Cloud HCCDA",
      detail: "Cloud architecture, IAM governance, VPC networking & security",
    },
    {
      label: "Core Systems",
      value: "Linux, Docker, Nginx & Python",
      detail: "Containerized backends, reverse proxies, and automation scripts",
    },
    {
      label: "Security & Networking",
      value: "Network Defense & OWASP Top 10",
      detail: "VPN/IPS/Firewall topology design & hands-on CTF/security labs",
    },
  ],
} as const;

export const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "ecosystem", label: "Ecosystem" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "DevOps Journey" },
  { id: "certifications", label: "Certifications" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "infra-os",
    title: "Infrastructure & Operating Systems",
    icon: "server",
    summary: "Daily Linux administration, server environments, and virtualization platforms.",
    skills: [
      {
        name: "Linux",
        evidenceTitle: "Freelance Deployments & ALX System Engineering Labs",
        evidenceType: "Professional Experience",
        evidenceDetail:
          "Daily operations in Linux environments for application deployment, shell scripting, permissions auditing, SSH configuration, and web stack debugging.",
        repoUrl: "https://github.com/ahmedalawar/alx-system_engineering-devops",
      },
      {
        name: "Ubuntu",
        evidenceTitle: "Server & Deployment Environment",
        evidenceType: "Professional Experience",
        evidenceDetail:
          "Used for deploying Dockerized Django applications, configuring Nginx reverse proxies, and running operational automation scripts.",
      },
      {
        name: "Kali Linux",
        evidenceTitle: "Practical Cybersecurity & Pentesting Labs",
        evidenceType: "Lab",
        evidenceDetail:
          "Used across TryHackMe, Hack The Box, and Root-Me labs for network enumeration, vulnerability analysis, and security auditing.",
      },
      {
        name: "Windows Server",
        evidenceTitle: "Cross-Platform Administration & Instruction",
        evidenceType: "Professional Experience",
        evidenceDetail:
          "Administering Windows environments, PowerShell operational scripts, access permission auditing, and real-time OS troubleshooting at iSchool.",
      },
      {
        name: "VMware",
        evidenceTitle: "Virtualized Network & Security Lab Environments",
        evidenceType: "Lab",
        evidenceDetail:
          "Provisioning isolated virtual machines for Linux/Windows administration practice, security labs, and multi-host testing.",
      },
      {
        name: "Hyper-V",
        evidenceTitle: "Windows Virtualization & Isolated Lab Hosts",
        evidenceType: "Lab",
        evidenceDetail:
          "Running local guest VMs on Windows for OS administration, service testing, and safe security exercises.",
      },
    ],
  },
  {
    id: "devops-automation",
    title: "DevOps & Automation",
    icon: "container",
    summary: "Containerization, reverse proxy routing, operational scripting, and version control.",
    skills: [
      {
        name: "Docker",
        evidenceTitle: "HelpDesk Lite & Independent Backend Deployments",
        evidenceType: "Project",
        evidenceDetail:
          "Containerizing Python/Django backend services for consistent local-to-production environments and reproducible service packaging.",
        repoUrl: "https://github.com/ahmedalawar/Icareer_Help_desk_IT",
      },
      {
        name: "Nginx",
        evidenceTitle: "Reverse Proxy Hardening & LinkedIn Learning Training",
        evidenceType: "Professional Experience",
        evidenceDetail:
          "Configuring Nginx as a web server and reverse proxy for routing, load handling, header hardening, and reliable request delivery.",
        repoUrl: "https://github.com/ahmedalawar/alx-system_engineering-devops",
      },
      {
        name: "Bash",
        evidenceTitle: "Operational Automation & Shell Engineering",
        evidenceType: "Lab",
        evidenceDetail:
          "Writing Bash scripts for environment setup, log checks, permissions automation, and system engineering workflows.",
        repoUrl: "https://github.com/ahmedalawar/alx-system_engineering-devops",
      },
      {
        name: "Python",
        evidenceTitle: "Backend APIs, Automation Scripting & Instruction",
        evidenceType: "Professional Experience",
        evidenceDetail:
          "Building Django REST APIs, automating operational/security workflows, and teaching Python programming across 1,000+ live sessions.",
        repoUrl: "https://github.com/ahmedalawar/Icareer_Help_desk_IT",
      },
      {
        name: "Git",
        evidenceTitle: "Source Control Across Projects & Labs",
        evidenceType: "Professional Experience",
        evidenceDetail:
          "Managing structured commits, branching, and version history across independent software projects and systems engineering repositories.",
      },
      {
        name: "GitHub",
        evidenceTitle: "Public Engineering Portfolio & Code Hosting",
        evidenceType: "Project",
        evidenceDetail:
          "Maintaining 11 public repositories spanning Python backends, shell DevOps labs, and C systems programming.",
        repoUrl: "https://github.com/ahmedalawar",
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud",
    icon: "cloud",
    summary: "Certified cloud architecture foundations, IAM governance, and cloud security controls.",
    skills: [
      {
        name: "AWS",
        evidenceTitle: "AWS Certified Cloud Practitioner (2026) & FitMeal Pro",
        evidenceType: "Certification",
        evidenceDetail:
          "Validated AWS Cloud architecture foundations, shared responsibility model, and cloud-hosted AI web deployment via AWS PartyRock.",
      },
      {
        name: "AWS IAM",
        evidenceTitle: "Cloud Identity & Least-Privilege Access Governance",
        evidenceType: "Certification",
        evidenceDetail:
          "Applying Identity and Access Management policies, roles, and least-privilege governance principles validated in AWS CCP.",
      },
      {
        name: "Huawei Cloud",
        evidenceTitle: "Huawei Cloud Certified Developer Associate (HCCDA)",
        evidenceType: "Certification",
        evidenceDetail:
          "Certified (Mar 2026, ID: HWENDCTEDA166235) in enterprise cloud networking, VPCs, security controls, and modern IT infrastructure.",
      },
      {
        name: "Cloud Security",
        evidenceTitle: "Multi-Cloud Security & Access Control Foundations",
        evidenceType: "Certification",
        evidenceDetail:
          "Combining AWS shared responsibility and IAM controls with Huawei Cloud VPC security and network defense principles.",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: "code",
    summary: "Structured web backends, RESTful API design, RBAC workflows, and relational databases.",
    skills: [
      {
        name: "Python",
        evidenceTitle: "Full-Stack Web Applications & Custom APIs",
        evidenceType: "Professional Experience",
        evidenceDetail:
          "Core language for backend web applications, object-oriented data models, and operational automation tools.",
        repoUrl: "https://github.com/ahmedalawar/AirBnB_clone",
      },
      {
        name: "Django",
        evidenceTitle: "HelpDesk Lite IT Ticketing System",
        evidenceType: "Project",
        evidenceDetail:
          "Engineered an internal support ticketing platform with strict state machine rules, SLA delay tracking, audit logging, and 3-tier RBAC.",
        repoUrl: "https://github.com/ahmedalawar/Icareer_Help_desk_IT",
      },
      {
        name: "Django REST Framework",
        evidenceTitle: "Freelance RESTful API Engineering",
        evidenceType: "Professional Experience",
        evidenceDetail:
          "Designing authenticated REST APIs with token/session handling, input validation, and standardized error responses.",
      },
      {
        name: "REST APIs",
        evidenceTitle: "Secure API Design & Integration",
        evidenceType: "Professional Experience",
        evidenceDetail:
          "Building and integrating RESTful services with authorization boundaries, OWASP Top 10 protections, and structured JSON contracts.",
      },
      {
        name: "MySQL",
        evidenceTitle: "Relational Schema Design & Query Troubleshooting",
        evidenceType: "Professional Experience",
        evidenceDetail:
          "Designing normalized relational database schemas and performing root-cause troubleshooting across application and data layers.",
      },
      {
        name: "SQLite",
        evidenceTitle: "HelpDesk Lite Persistent Data Layer",
        evidenceType: "Project",
        evidenceDetail:
          "Used for lightweight relational persistence, ticket lifecycle records, and immutable audit log storage in HelpDesk Lite.",
        repoUrl: "https://github.com/ahmedalawar/Icareer_Help_desk_IT",
      },
    ],
  },
  {
    id: "networking",
    title: "Networking",
    icon: "network",
    summary: "CCNA-grounded enterprise routing, switching, VPNs, firewalls, and traffic analysis.",
    skills: [
      {
        name: "TCP/IP",
        evidenceTitle: "Network Fundamentals, Labs & Technical Instruction",
        evidenceType: "Professional Experience",
        evidenceDetail:
          "Deep grounding in ports, protocols, subnetting, and traffic analysis across CCNA coursework, security labs, and iSchool instruction.",
      },
      {
        name: "DNS",
        evidenceTitle: "Web Infrastructure & Networking Labs",
        evidenceType: "Lab",
        evidenceDetail:
          "Understanding name resolution, DNS traffic inspection, and web infrastructure routing fundamentals.",
        repoUrl: "https://github.com/ahmedalawar/alx-system_engineering-devops",
      },
      {
        name: "Routing & Switching",
        evidenceTitle: "Secured Dual-Branch Network Topology (Graduation Project)",
        evidenceType: "Project",
        evidenceDetail:
          "Implemented multi-branch Cisco router and Layer 2/3 switch topologies with VLAN segmentation (Grade: Excellent).",
      },
      {
        name: "VPN",
        evidenceTitle: "Site-to-Site Corporate VPN Architecture",
        evidenceType: "Project",
        evidenceDetail:
          "Designed encrypted Site-to-Site VPN connectivity linking dual corporate branches securely in the Benha University graduation project.",
      },
      {
        name: "Firewalls",
        evidenceTitle: "Enterprise Perimeter Security & Instruction",
        evidenceType: "Project",
        evidenceDetail:
          "Configured enterprise firewall policies in the dual-branch topology and teach firewall defense concepts at iSchool.",
      },
      {
        name: "ACL",
        evidenceTitle: "Granular Port & Protocol Access Control Lists",
        evidenceType: "Project",
        evidenceDetail:
          "Authored granular port and protocol ACL rules to enforce least-privilege traffic flow and block unauthorized access.",
      },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    icon: "shield",
    summary: "Access control, OWASP mitigation, intrusion prevention, and offensive/defensive labs.",
    skills: [
      {
        name: "IAM",
        evidenceTitle: "User Access Management & Least Privilege",
        evidenceType: "Project",
        evidenceDetail:
          "Applied IAM/UAM principles across AWS Cloud, Linux/Windows auditing, and HelpDesk Lite's 3-tier RBAC authorization matrix.",
      },
      {
        name: "OWASP Top 10",
        evidenceTitle: "Secure Coding, Vulnerability Labs & Instruction",
        evidenceType: "Professional Experience",
        evidenceDetail:
          "Mitigating SQLi, XSS, broken authentication, and IDOR in Django apps while teaching OWASP Top 10 remediation in live classes.",
      },
      {
        name: "IPS",
        evidenceTitle: "Built-In Network Intrusion Prevention System",
        evidenceType: "Project",
        evidenceDetail:
          "Integrated a Network IPS as a secondary defense layer to inspect packets and mitigate network attacks in real time.",
      },
      {
        name: "Ethical Hacking",
        evidenceTitle: "iSchool Instructor & TryHackMe / HTB / Root-Me Labs",
        evidenceType: "Lab",
        evidenceDetail:
          "Actively solving CTF machines covering enumeration, web exploitation, and privilege escalation while mentoring students.",
      },
      {
        name: "Network Defense",
        evidenceTitle: "Defense-in-Depth Architecture & Teaching",
        evidenceType: "Professional Experience",
        evidenceDetail:
          "Combining perimeter firewalls, VPN encryption, IPS inspection, and ACL filtering to harden network topologies.",
      },
    ],
  },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: "linux",
    label: "Linux",
    category: "Operating Systems",
    shortTag: "Ubuntu · Kali · SSH",
    x: 185,
    y: 115,
    knowledge:
      "Daily Linux administration covering shell environments, file permissions, service management, SSH access, process debugging, and system hardening across Ubuntu and Kali Linux.",
    projectOrLab:
      "ALX System Engineering & DevOps Labs (shell permissions, SSH, web stack debugging) + daily freelance deployment host.",
    evidenceKind: "Lab & Project",
    repoName: "alx-system_engineering-devops",
    repoUrl: "https://github.com/ahmedalawar/alx-system_engineering-devops",
  },
  {
    id: "docker",
    label: "Docker",
    category: "Containerization",
    shortTag: "Containers · Isolation",
    x: 500,
    y: 74,
    knowledge:
      "Containerizing Python and Django backend applications for reproducible runtime environments, cleaner service boundaries, and reliable deployment workflows.",
    projectOrLab:
      "HelpDesk Lite & Freelance RESTful API Backend Deployments containerized with Docker and fronted by Nginx.",
    evidenceKind: "Experience & Project",
    repoName: "Icareer_Help_desk_IT",
    repoUrl: "https://github.com/ahmedalawar/Icareer_Help_desk_IT",
  },
  {
    id: "aws",
    label: "AWS",
    category: "Cloud Platform",
    shortTag: "CCP · IAM · PartyRock",
    x: 815,
    y: 115,
    knowledge:
      "AWS Certified Cloud Practitioner (2026) with validated fundamentals in cloud architecture, AWS IAM least-privilege access governance, shared responsibility model, and cloud AI app deployment.",
    projectOrLab:
      "AWS Certified Cloud Practitioner (2026) & FitMeal Pro cloud-hosted AI application built with AWS PartyRock.",
    evidenceKind: "Certification & Project",
  },
  {
    id: "nginx",
    label: "Nginx",
    category: "Edge & Reverse Proxy",
    shortTag: "Reverse Proxy · TLS",
    x: 882,
    y: 280,
    knowledge:
      "Configuring Nginx as a web server and reverse proxy for clean traffic routing, load handling, request standardization, and security hardening.",
    projectOrLab:
      "Nginx Web Server & Reverse Proxy Training (2026), HelpDesk Lite deployment architecture, and ALX web server labs.",
    evidenceKind: "Experience & Project",
    repoName: "alx-system_engineering-devops",
    repoUrl: "https://github.com/ahmedalawar/alx-system_engineering-devops",
  },
  {
    id: "networking",
    label: "Networking",
    category: "Enterprise Networks",
    shortTag: "TCP/IP · VPN · ACLs",
    x: 815,
    y: 445,
    knowledge:
      "CCNA-level networking foundations across TCP/IP, DNS, routing & switching, VLANs, Site-to-Site VPNs, firewalls, ACLs, and packet traffic analysis.",
    projectOrLab:
      "Secured Dual-Branch Corporate Network Topology (Graduation Project — Grade: Excellent) & iSchool Networking instruction.",
    evidenceKind: "Project",
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    category: "Defense & IAM",
    shortTag: "OWASP · IPS · CTF",
    x: 500,
    y: 486,
    knowledge:
      "Applying defense-in-depth across applications and networks: IAM/RBAC, OWASP Top 10 remediation, Network IPS, firewall rules, and offensive/defensive lab practice.",
    projectOrLab:
      "TryHackMe, Hack The Box & Root-Me labs + 1,000+ live cybersecurity and ethical hacking sessions taught at iSchool.",
    evidenceKind: "Experience & Labs",
  },
  {
    id: "automation",
    label: "Automation",
    category: "Operational Scripting",
    shortTag: "Bash · PowerShell · Git",
    x: 185,
    y: 445,
    knowledge:
      "Automating repetitive environment setup, log inspection, configuration routines, and operational tasks using Bash, Python, and PowerShell managed via Git/GitHub.",
    projectOrLab:
      "Freelance operational scripting workflows & ALX shell/configuration management exercises.",
    evidenceKind: "Experience & Labs",
    repoName: "alx-system_engineering-devops",
    repoUrl: "https://github.com/ahmedalawar/alx-system_engineering-devops",
  },
  {
    id: "python",
    label: "Python",
    category: "Backend & Scripting",
    shortTag: "Django · DRF · Scripts",
    x: 118,
    y: 280,
    knowledge:
      "Engineering backend services and REST APIs with Python, Django, and Django REST Framework alongside OOP modeling, SQL databases, and operational automation scripts.",
    projectOrLab:
      "HelpDesk Lite (Django RBAC ticketing system), AirBnB_clone, and live Python instruction at iSchool.",
    evidenceKind: "Experience & Project",
    repoName: "Icareer_Help_desk_IT",
    repoUrl: "https://github.com/ahmedalawar/Icareer_Help_desk_IT",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "ischool",
    role: "Cybersecurity, Networking & Programming Instructor (Rank 5)",
    organization: "iSchool",
    period: "February 2026 – Present",
    type: "Technical Instruction & Mentoring",
    location: "Cairo, Egypt",
    summary:
      "Delivering live, practical technical instruction across cybersecurity, network defense, and Python programming while diagnosing real-time lab and system issues.",
    highlights: [
      "Delivered 1,000+ live technical sessions teaching Cybersecurity fundamentals, Ethical Hacking, OWASP Top 10 vulnerabilities, Firewalls, Network Defense, TCP/IP protocols, and Python programming.",
      "Diagnose and resolve complex coding, operating system (Windows/Linux), network routing, and security lab issues for students in real time under time pressure.",
      "Break down complex security architectures, access control models, and software engineering concepts into clear, practical lessons in both English and Arabic.",
    ],
    tags: [
      "1,000+ Live Sessions",
      "Cybersecurity",
      "Ethical Hacking",
      "OWASP Top 10",
      "Network Defense",
      "TCP/IP",
      "Python",
      "Real-Time Troubleshooting",
    ],
  },
  {
    id: "freelance",
    role: "Software & Backend Engineer (Freelance / Independent Projects)",
    organization: "Self-Employed",
    period: "June 2024 – Present",
    type: "Backend & Infrastructure Engineering",
    location: "Cairo, Egypt",
    summary:
      "Designing, securing, containerizing, and deploying full-stack Python/Django applications and RESTful APIs on Linux infrastructure.",
    highlights: [
      "Design, build, and maintain full-stack web applications and RESTful APIs using Python, Django, and MySQL/SQLite, implementing secure session management, token/user authentication, authorization workflows, and input validation to mitigate OWASP Top 10 risks.",
      "Work daily in Linux environments, utilizing Docker for containerized deployments and configuring Nginx as a web server and reverse proxy to improve application security, load handling, and service reliability.",
      "Write Python, Bash, and PowerShell scripts to automate environment setup, log checks, and operational workflows while managing source code via Git/GitHub.",
      "Architect relational SQL schemas using OOP principles and perform systematic debugging and root-cause analysis across application, database, and network layers.",
    ],
    tags: [
      "Python",
      "Django",
      "REST APIs",
      "Docker",
      "Nginx",
      "Linux",
      "MySQL / SQLite",
      "Bash & PowerShell",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "dual-branch-network",
    title: "Secured Dual-Branch Network Topology with VPN & IPS",
    subtitle: "Enterprise Perimeter & Encrypted Multi-Branch Connectivity",
    category: "Graduation Project",
    badge: "Graduation Project · Grade: Excellent",
    description:
      "Designed and implemented a high-availability, secured corporate network topology connecting two branches using Site-to-Site VPNs, enterprise firewalls, Cisco routers and Layer 2/3 switches, and an integrated Intrusion Prevention System (IPS).",
    stack: [
      "Site-to-Site VPN",
      "Network IPS",
      "Enterprise Firewalls",
      "Cisco Routing & Switching",
      "Layer 2/3 Switches",
      "ACLs",
    ],
    implementationDetails: [
      "Architected a dual-branch corporate topology with redundant routing, VLAN segmentation on Layer 2/3 switches, and encrypted Site-to-Site VPN tunnels between branch sites.",
      "Integrated a built-in Network Intrusion Prevention System (IPS) as a secondary defense layer behind perimeter firewalls to inspect live traffic and mitigate network attacks.",
      "Enforced granular port and protocol Access Control Lists (ACLs) to restrict unauthorized lateral movement and apply least-privilege network access.",
      "Earned an Excellent grade as the Bachelor's Graduation Project in Communication and Electronics Engineering at Benha University.",
    ],
    architectureKind: "dual-branch",
  },
  {
    id: "helpdesk-lite",
    title: "HelpDesk Lite & RESTful API Backend Systems",
    subtitle: "Role-Based IT Ticketing Platform & Containerized Deployment",
    category: "Independent Project",
    badge: "Verified GitHub Repo · RBAC & Docker",
    description:
      "Architected and deployed an internal IT support ticketing platform and custom RESTful APIs incorporating 3-tier Role-Based Access Control (Employee, Staff, Manager), strict ticket lifecycle state enforcement, SLA delay tracking, and immutable audit logging.",
    stack: [
      "Python",
      "Django",
      "REST APIs",
      "SQL (MySQL / SQLite)",
      "Nginx",
      "Docker",
      "RBAC / IAM",
    ],
    implementationDetails: [
      "Implemented a linear ticket state machine (NEW → IN_PROGRESS → RESOLVED / REJECTED) enforced at the model layer with append-only TicketAuditLog traceability.",
      "Enforced 3-tier Role-Based Access Control (Employee, Staff Member, Manager/Admin) with least-privilege permissions and 403 Forbidden route protection.",
      "Built automatic 48-hour SLA delay detection for unresolved tickets alongside staff triage queues and executive manager dashboards.",
      "Containerized backend services with Docker and configured Nginx for reverse proxy routing, secure request handling, and standardized status/error responses.",
    ],
    githubUrl: "https://github.com/ahmedalawar/Icareer_Help_desk_IT",
    githubLabel: "ahmedalawar/Icareer_Help_desk_IT",
    architectureKind: "helpdesk-api",
  },
  {
    id: "fitmeal-pro",
    title: "FitMeal Pro — Cloud AI Web Application",
    subtitle: "Interactive AWS Generative AI Nutrition & Workout Planner",
    category: "Cloud Project",
    badge: "Cloud AI Application · AWS PartyRock",
    description:
      "Built and deployed an interactive cloud-hosted web application leveraging AWS generative AI services and APIs to process dynamic user inputs and generate automated, personalized nutrition and workout plans.",
    stack: ["AWS PartyRock", "Cloud AI APIs", "Generative AI Workflows"],
    implementationDetails: [
      "Designed structured prompt and workflow chains on AWS PartyRock to process dynamic user fitness goals, preferences, and constraints.",
      "Integrated cloud AI capabilities to output structured nutrition recommendations and tailored workout routines automatically.",
      "Deployed as an accessible cloud-hosted interactive web application without manual server overhead.",
    ],
    architectureKind: "fitmeal-ai",
  },
  {
    id: "alx-devops-labs",
    title: "System Engineering, Linux & Web Stack Labs",
    subtitle: "Hands-On Shell, Networking, SSH & Web Server Engineering",
    category: "Engineering Labs",
    badge: "Verified GitHub Repo · Hands-On Labs",
    description:
      "Public collection of practical Linux system administration, Bash scripting, networking, SSH, configuration management, Nginx web server setup, and web stack debugging exercises.",
    stack: ["Linux", "Bash", "SSH", "Nginx", "Networking", "Web Stack Debugging"],
    implementationDetails: [
      "Covers shell basics, permissions, I/O redirections, variables/expansions, and automated system administration scripting.",
      "Includes networking fundamentals, web infrastructure design exercises, SSH client/server setup, and configuration management basics.",
      "Documents web server setup and methodical root-cause web stack debugging tasks (0x0D & 0x17).",
    ],
    githubUrl: "https://github.com/ahmedalawar/alx-system_engineering-devops",
    githubLabel: "ahmedalawar/alx-system_engineering-devops",
    architectureKind: "devops-labs",
  },
];

export const DEVOPS_JOURNEY: JourneyItem[] = [
  {
    id: "linux-admin",
    area: "Linux Administration",
    status: "Completed",
    focus: "Ubuntu & Kali operations, permissions, SSH, Bash scripting, and web stack debugging.",
    evidence:
      "Daily Linux deployment environment in freelance work + verified ALX System Engineering & DevOps shell/SSH/debugging labs.",
    nextMilestone: "Deepen systemd hardening and automated host auditing scripts.",
    repoUrl: "https://github.com/ahmedalawar/alx-system_engineering-devops",
  },
  {
    id: "docker",
    area: "Docker",
    status: "Completed",
    focus: "Containerizing Python/Django services and pairing containers with Nginx reverse proxies.",
    evidence:
      "Containerized backend deployments in independent projects (HelpDesk Lite & REST API systems).",
    nextMilestone: "Multi-stage production image optimization and container image scanning.",
    repoUrl: "https://github.com/ahmedalawar/Icareer_Help_desk_IT",
  },
  {
    id: "aws-cloud",
    area: "AWS Cloud",
    status: "Completed",
    focus: "AWS architecture fundamentals, IAM least-privilege governance, shared responsibility, and cloud AI.",
    evidence:
      "AWS Certified Cloud Practitioner (2026) + Huawei Cloud HCCDA (Mar 2026) + FitMeal Pro cloud deployment.",
    nextMilestone: "Hands-on VPC, EC2, RDS, and IAM automation labs toward Solutions Architect / SysOps depth.",
  },
  {
    id: "cicd",
    area: "CI/CD",
    status: "In Progress",
    focus: "Automated linting, test execution, container builds, and deployment pipelines.",
    evidence:
      "Currently building on Git/GitHub source control, Bash/Python operational scripting, and automated testing concepts from AWS AI Practitioner Challenge.",
    nextMilestone: "Publish reproducible GitHub Actions CI/CD pipelines for Dockerized Django services.",
  },
  {
    id: "iac",
    area: "Infrastructure as Code",
    status: "In Progress",
    focus: "Declarative cloud provisioning and repeatable host configuration management.",
    evidence:
      "Extending prior configuration management labs (ALX 0x0A) and cloud fundamentals into declarative infrastructure definitions.",
    nextMilestone: "Build reusable Terraform modules for VPC, security groups, and compute provisioning + Ansible playbooks.",
  },
  {
    id: "kubernetes",
    area: "Kubernetes",
    status: "Planned",
    focus: "Container orchestration, deployments, services, ingress routing, and workload scaling.",
    evidence:
      "Scheduled next after completing CI/CD and IaC lab milestones, building directly on Docker and Nginx reverse proxy experience.",
    nextMilestone: "Local cluster labs (minikube/k3s) deploying containerized web APIs with Ingress and RBAC.",
  },
  {
    id: "monitoring-logging",
    area: "Monitoring and Logging",
    status: "Planned",
    focus: "Infrastructure metrics, centralized log aggregation, dashboards, and incident alerting.",
    evidence:
      "Extending current script-based log checks and root-cause troubleshooting toward full observability stacks.",
    nextMilestone: "Instrument containerized services with Prometheus metrics, Grafana dashboards, and structured log pipelines.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "aws-ccp",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "2026",
    summary:
      "Validated expertise in AWS Cloud architecture, cloud security & compliance, AWS Identity and Access Management (IAM), shared responsibility model, and least-privilege access governance.",
    category: "Cloud",
  },
  {
    id: "huawei-hccda",
    title: "Huawei Cloud Certified Developer Associate (HCCDA – Tech Essentials)",
    issuer: "Huawei Cloud",
    date: "March 2026",
    credentialId: "HWENDCTEDA166235",
    summary:
      "Validated knowledge of enterprise networking, cloud security controls, virtual private clouds (VPCs), and modern IT infrastructure.",
    category: "Cloud",
  },
  {
    id: "mckinsey-forward",
    title: "McKinsey Forward Program",
    issuer: "McKinsey & Company",
    date: "2026",
    summary:
      "Certified in structured problem-solving, analytical thinking, digital adaptability, and effective corporate communication.",
    category: "Leadership",
  },
  {
    id: "nginx-training",
    title: "Nginx Web Server & Reverse Proxy Training",
    issuer: "LinkedIn Learning",
    date: "2026",
    summary:
      "Practical configuration of Nginx for web serving, reverse proxy architecture, load balancing, and web security hardening.",
    category: "Infrastructure",
  },
  {
    id: "next-path",
    title: "Next Path Program — Tech Track",
    issuer: "iCareer × Plan International Egypt",
    date: "September 2026",
    summary:
      "Extracurricular career development program focused on technical readiness, cross-functional collaboration, and corporate leadership.",
    category: "Leadership",
  },
  {
    id: "aws-ai-challenge",
    title: "AWS AI Practitioner Challenge & Vibecoding",
    issuer: "LinkedIn Learning",
    date: "2026",
    summary:
      "Cloud AI solution building, modern coding workflows, automated testing, and AI-assisted software engineering.",
    category: "AI & Engineering",
  },
];

// Verified snapshot from https://api.github.com/users/ahmedalawar/repos (graceful fallback if API rate-limited or offline)
export const FALLBACK_GITHUB_REPOS: GitHubRepoItem[] = [
  {
    name: "Icareer_Help_desk_IT",
    description: "help desk IT project",
    language: "Python",
    html_url: "https://github.com/ahmedalawar/Icareer_Help_desk_IT",
  },
  {
    name: "alx-system_engineering-devops",
    description: null,
    language: "Shell",
    html_url: "https://github.com/ahmedalawar/alx-system_engineering-devops",
  },
  {
    name: "AirBnB_clone",
    description: null,
    language: "Python",
    html_url: "https://github.com/ahmedalawar/AirBnB_clone",
  },
  {
    name: "alx-higher_level_programming",
    description: null,
    language: "Python",
    html_url: "https://github.com/ahmedalawar/alx-higher_level_programming",
  },
  {
    name: "simple_shell",
    description: null,
    language: "C",
    html_url: "https://github.com/ahmedalawar/simple_shell",
  },
  {
    name: "alx-low_level_programming",
    description: null,
    language: "C",
    html_url: "https://github.com/ahmedalawar/alx-low_level_programming",
  },
  {
    name: "binary_trees",
    description: null,
    language: "C",
    html_url: "https://github.com/ahmedalawar/binary_trees",
  },
  {
    name: "printf",
    description: "implement own printf function",
    language: "C",
    html_url: "https://github.com/ahmedalawar/printf",
  },
  {
    name: "RSA-Factoring-Challenge",
    description: null,
    language: null,
    html_url: "https://github.com/ahmedalawar/RSA-Factoring-Challenge",
  },
  {
    name: "alx-pre_course",
    description:
      "I'm now a ALX Student, this is my first repository as a full-stack engineer",
    language: "Shell",
    html_url: "https://github.com/ahmedalawar/alx-pre_course",
  },
  {
    name: "alx-zero_day",
    description:
      "I'm now a ALX Student, this is my first repository as a full-stack engineer",
    language: "Shell",
    html_url: "https://github.com/ahmedalawar/alx-zero_day",
  },
];
