import {
    BeakerIcon,
    BugAntIcon,
    CloudIcon,
    CodeBracketIcon,
    CommandLineIcon,
    DevicePhoneMobileIcon,
    ShieldCheckIcon,
    ViewfinderCircleIcon as RadarIcon,
} from "@heroicons/react/24/outline";

export type Lang = "en" | "ar";
export type IconType = typeof BugAntIcon;

/* ------------------------------------------------------------------ */
/* Shared, non-translated data                                         */
/* ------------------------------------------------------------------ */

export const site = {
    name: "Abazar Adam",
    url: "https://www.abazaradam.me",
    email: "abazeradamwork@gmail.com",
    phone: "+60 17-580 3025",
    phoneHref: "tel:+60175803025",
    github: "https://github.com/AbazarAdam",
    linkedin: "https://www.linkedin.com/in/abazaradam",
    cv: "/certificates/MyCV-Abazar.pdf?v=20261226",
};

export const projectRepos = [
    { name: "CyberThreatX", url: "https://github.com/AbazarAdam/CyberThreatX", label: "github.com/AbazarAdam/CyberThreatX" },
    { name: "ReconMaster", url: "https://github.com/AbazarAdam/ReconMaster", label: "github.com/AbazarAdam/ReconMaster" },
    { name: "CyberGuardX", url: "https://github.com/AbazarAdam/CyberGuardX", label: "github.com/AbazarAdam/CyberGuardX" },
];

export const cyberThreatX = {
    repo: "https://github.com/AbazarAdam/CyberThreatX",
    repoLabel: "github.com/AbazarAdam/CyberThreatX",
    dashboardImage: "/projects/cyberthreatx-dashboard.png",
    matrixImage: "/projects/cyberthreatx-attack-matrix.png",
};

export const certifications = [
    {
        title: "Fortinet Certified Associate in Cybersecurity",
        issuer: "Fortinet",
        file: "/certificates/Fortinet%20Associate%20in%20Cybersecurity%20Cert.pdf",
    },
    {
        title: "Cisco Networking Academy – Ethical Hacker",
        issuer: "Cisco Networking Academy",
        file: "/certificates/Ethical_Hacker_cert_Cisco.pdf.pdf",
    },
    {
        title: "Fortinet Certified Fundamentals – Cybersecurity",
        issuer: "Fortinet NSE Fundamentals Track",
        file: "/certificates/Fortinet%20Certified%20Fundamentals%20in%20Cybersecurity.pdf",
    },
    {
        title: "Getting Started in Cybersecurity 3.0",
        issuer: "Fortinet Training",
        file: "/certificates/Fortinet%20NSE%201.pdf",
    },
    {
        title: "Technical Introduction to Cybersecurity 3.0",
        issuer: "Fortinet Training",
        file: "/certificates/Tech-Intro-Fortinet-Cert.pdf",
    },
    {
        title: "FortiGate 7.6 Operator Certification",
        issuer: "Fortinet",
        file: "/certificates/FortGATE%207.6%20Opreator%20Cert.pdf",
    },
    {
        title: "Website Development from 5G Technology",
        issuer: "5G Technology",
        file: "/certificates/Certificate%20Website%205G.pdf",
    },
    {
        title: "HP LIFE – Marketing Benefits vs. Product Features",
        issuer: "HP LIFE",
        file: "/certificates/HP%20LIFE%20%E2%80%93%20Marketing%20Benefits%20vs.%20Product%20Features.pdf",
    },
    {
        title: "HP LIFE – Data Presentation",
        issuer: "HP LIFE",
        file: "/certificates/HP%20LIFE%20%E2%80%93%20Data%20Presentation.pdf",
    },
    {
        title: "HP LIFE – Effective Website Design",
        issuer: "HP LIFE",
        file: "/certificates/HP%20LIFE%20%E2%80%93%20Effective%20Website%20Design.pdf",
    },
    {
        title: "Cisco – Cyber Threat Management",
        issuer: "Cisco Networking Academy",
        file: "/certificates/Cisco_Cyber_Threat_Management_cert.pdf",
    },
    {
        title: "Cisco – Network Defense",
        issuer: "Cisco Networking Academy",
        file: "/certificates/Cisco_Network_Defense_cert.pdf",
    },
];

export const badges = [
    { title: "Associate Cybersecurity", image: "/Badges/Associate-Cybersecurity.png" },
    { title: "Ethical Hacker", image: "/Badges/Ethical-Hacker.png" },
    { title: "FortiGate Operator", image: "/Badges/FortiGate-Operator.png" },
    { title: "ISC2 Candidate", image: "/Badges/ISC2-Candidate.png" },
    { title: "Cyber Threat Management", image: "/Badges/Cyber Threat Management.png" },
    { title: "Network Defense", image: "/Badges/Network Defense.png" },
];

/* ------------------------------------------------------------------ */
/* Translated copy                                                     */
/* ------------------------------------------------------------------ */

export type ExperienceItem = {
    role: string;
    company: string;
    period: string;
    summary: string;
    highlights: readonly string[];
    tags: readonly string[];
};

export type ProjectItem = {
    name: string;
    period: string;
    summary?: string;
    highlights: readonly string[];
    tags: readonly string[];
};

export type SkillGroup = {
    title: string;
    icon: IconType;
    featured?: boolean;
    skills: readonly string[];
};

export type Copy = {
    navLinks: readonly { label: string; href: string }[];
    nav: { cv: string; menu: string };
    status: string;
    hero: {
        kicker: string;
        title: string;
        summary: string;
        typewriter: string;
        ctaCv: string;
        ctaContact: string;
    };
    stats: readonly { value: string; label: string }[];
    profile: { title: string; paragraphs: readonly string[]; tags: readonly string[] };
    about: { title: string; body: string; focusLabel: string; focusAreas: readonly string[] };
    experience: { title: string; intro: string; items: readonly ExperienceItem[] };
    projects: {
        title: string;
        intro: string;
        featured: string;
        version: string;
        name: string;
        period: string;
        highlights: readonly string[];
        tags: readonly string[];
        metrics: readonly { value: string; label: string }[];
        viewRepo: string;
        tabs: { dashboard: string; matrix: string };
        screenshotAlt: { dashboard: string; matrix: string };
        caption: string;
        openFull: string;
        moreTitle: string;
        items: readonly ProjectItem[];
        moreOnGithub: string;
    };
    skills: { title: string; intro: string; groups: readonly SkillGroup[] };
    education: {
        title: string;
        degree: string;
        school: string;
        period: string;
        award: string;
        focusLabel: string;
        coursework: readonly string[];
    };
    certifications: { title: string; description: string; view: string; badgesTitle: string };
    languages: {
        title: string;
        languagesLabel: string;
        softSkillsLabel: string;
        list: readonly { label: string; level: string }[];
        softSkills: readonly string[];
    };
    objective: { title: string; text: string };
    contact: {
        title: string;
        intro: string;
        focusLabel: string;
        currentFocus: string;
        email: string;
        phone: string;
        copy: string;
        copied: string;
    };
    backToTop: string;
};

export const copy: Record<Lang, Copy> = {
    en: {
        navLinks: [
            { label: "About", href: "#about" },
            { label: "Experience", href: "#experience" },
            { label: "Projects", href: "#projects" },
            { label: "Skills", href: "#skills" },
            { label: "Education", href: "#education" },
            { label: "Certifications", href: "#certifications" },
            { label: "Contact", href: "#contact" },
        ],
        nav: { cv: "View CV", menu: "Open menu" },
        status: "Open to software & security engineering opportunities",
        hero: {
            kicker: "Software Engineering & Cybersecurity Portfolio",
            title: "Software Engineer & Cybersecurity Engineer",
            summary:
                "I build secure full-stack and mobile applications and detection tooling, from Spring Boot banking APIs to a Sigma-based SOC platform. Cybersecurity student at Multimedia University and founder of EvoTech, serving 50+ clients.",
            typewriter: "Analyzing threats. Fortifying networks. Securing the future.",
            ctaCv: "View CV",
            ctaContact: "Contact Me",
        },
        stats: [
            { value: "50+", label: "Clients served at EvoTech" },
            { value: "88", label: "Sigma rules in CyberThreatX" },
            { value: String(certifications.length), label: "Certificates & credentials" },
            { value: "2025", label: "Dean's List Award" },
        ],
        profile: {
            title: "Profile Snapshot",
            paragraphs: [
                "Software and cybersecurity engineer with hands-on experience in full-stack and mobile development, application security, and AI-assisted tools.",
                "Founder of EvoTech, delivering software solutions and technical services to 50+ clients.",
                "Builder of CyberThreatX, an offline-capable SOC platform with 88 Sigma rules mapped to MITRE ATT&CK.",
            ],
            tags: ["Spring Boot", "React", "Application Security", "Detection Engineering", "Penetration Testing"],
        },
        about: {
            title: "About Me",
            body:
                "I'm a Cybersecurity student and software engineer who enjoys building systems that are secure by design. During my internship at Penril Datability I shipped a full-stack banking application, a React Native client and contributed to an AI-assisted log analysis tool, then hardened them through authorized penetration testing. Outside of work I build detection tooling such as CyberThreatX, and I run EvoTech, where I have delivered software and IT services to 50+ clients.",
            focusLabel: "Core Competencies",
            focusAreas: [
                "Secure Software Engineering",
                "Detection Engineering",
                "Application Security",
                "Threat Analysis",
                "Incident Response",
            ],
        },
        experience: {
            title: "Experience",
            intro: "Professional roles where I built, tested and secured real systems.",
            items: [
                {
                    role: "Software Engineering Intern",
                    company: "Penril Datability (M) Sdn Bhd",
                    period: "2026",
                    summary:
                        "Built full-stack banking applications, mobile experiences and an AI-assisted log analysis tool while applying secure engineering practices.",
                    highlights: [
                        "Built a full-stack banking application using Spring Boot, React, and MySQL with REST APIs, JWT authentication, RBAC, account management, and transactional transfers.",
                        "Developed a React Native mobile application integrated with the backend API, including authentication, account views, transaction history, transfers, and profile features.",
                        "Conducted authorized penetration testing and security hardening for access control, unsafe file handling, security misconfigurations, and dependency vulnerabilities.",
                        "Contributed to an internal AI-assisted log analysis tool across log processing, frontend/backend integration, AI analysis features, and application testing.",
                        "Implemented service-layer unit tests using JUnit and Mockito and improved error handling, configuration, and technical documentation.",
                    ],
                    tags: ["Spring Boot", "React", "React Native", "MySQL", "JWT", "RBAC", "JUnit", "Mockito"],
                },
                {
                    role: "Cybersecurity Consultant & QA",
                    company: "Fawrico Platform",
                    period: "2026",
                    summary:
                        "Security assessments and quality assurance on platform features.",
                    highlights: [
                        "Performed security assessments, vulnerability analysis, quality assurance, and platform validation.",
                        "Identified and reported security flaws and misconfigurations.",
                        "Collaborated with developers to improve application reliability, functionality, and security.",
                    ],
                    tags: ["Security Assessment", "Vulnerability Analysis", "QA"],
                },
                {
                    role: "Founder & Technical Lead",
                    company: "EvoTech",
                    period: "2024",
                    summary:
                        "Delivered software solutions, websites, automation systems and IT services to 50+ clients.",
                    highlights: [
                        "Managed requirements, development, testing, deployment, and maintenance while leading technical decisions and client collaboration.",
                        "Applied secure SDLC and security hardening practices to reduce vulnerability exposure.",
                        "Led remote cross-functional technical teams and project deployments.",
                    ],
                    tags: ["Web Development", "Automation", "Client Delivery", "Secure SDLC"],
                },
            ],
        },
        projects: {
            title: "Projects",
            intro: "Security and engineering projects I designed and built end to end.",
            featured: "Featured project",
            version: "v1.2",
            name: "CyberThreatX — SOC-in-a-Box Platform",
            period: "2026",
            highlights: [
                "Built a Flask/SQLite SOC platform that ingests EVTX/JSON/CSV logs in real time and evaluates 88 Sigma rules mapped to MITRE ATT&CK, with a live coverage matrix.",
                "Designed a correlation engine that groups alerts into incidents (brute force, multi-stage attack chains, bursts) and an explainable anomaly-scoring layer.",
                "Delivered analyst workflow: filtering, bulk triage, RBAC, audit log, OTX threat-intel enrichment, a UI-configurable log folder and duplicate-safe re-scans.",
                "Hardened with CSRF protection and login rate limiting; works fully offline; Docker-ready.",
            ],
            tags: ["Flask", "SQLite", "Sigma", "MITRE ATT&CK", "EVTX", "RBAC", "OTX", "Docker"],
            metrics: [
                { value: "88", label: "Sigma rules" },
                { value: "ATT&CK", label: "Mapped coverage" },
                { value: "Offline", label: "Fully local" },
                { value: "Docker", label: "Ready" },
            ],
            viewRepo: "View source on GitHub",
            tabs: { dashboard: "Dashboard", matrix: "ATT&CK Matrix" },
            screenshotAlt: {
                dashboard:
                    "CyberThreatX v1.2 dashboard showing alert totals, detections over time, severity mix, ATT&CK tactics, riskiest hosts and top detection rules",
                matrix:
                    "CyberThreatX v1.2 MITRE ATT&CK coverage matrix showing rule coverage and techniques observed in alerts",
            },
            caption: "Screenshots from CyberThreatX v1.2 analyzing sample Windows event logs.",
            openFull: "Open full size",
            moreTitle: "More projects",
            items: [
                {
                    name: "CyberGuardX — Security Assessment Platform",
                    period: "2026",
                    summary:
                        "Self-hosted toolkit that checks websites, links, emails and passwords, then explains how to fix what it finds.",
                    highlights: [
                        "Built a passive website scanner that grades HTTPS, certificates, security headers, cookies and DNS records, with OWASP and CWE references and suggested fixes.",
                        "Created an explainable link analyzer that scores look-alike brands, hidden destinations and shortened links without opening them.",
                        "Added email breach lookups and leaked-password checks that send only the first five characters of the password's hash.",
                        "Covered the scanner, tools and API with automated tests that run in CI.",
                    ],
                    tags: ["Python", "FastAPI", "OWASP", "Reporting"],
                },
                {
                    name: "ReconMaster — Reconnaissance Framework",
                    period: "2026",
                    summary:
                        "Self-hosted attack surface mapping tool that finds what an organisation exposes and ranks what to fix first.",
                    highlights: [
                        "Combines subdomain discovery, port scanning, HTTP service detection and public cloud storage checks in one scoped scan.",
                        "Designed a modular async engine using FastAPI, AsyncIO and Playwright, with rate limits for each service.",
                        "Tracks changes between scans, sends alerts and exports HTML, CSV and JSON reports, with automated tests in CI.",
                    ],
                    tags: ["FastAPI", "AsyncIO", "Playwright", "OSINT"],
                },
                {
                    name: "Security Research & Lab Simulation",
                    period: "2025 – Present",
                    summary: "Simulated penetration testing in controlled lab environments.",
                    highlights: [
                        "Network traffic analysis and anomaly detection using Wireshark.",
                        "Vulnerability scanning and exploitation practice with the Metasploit framework.",
                        "OSINT investigations and attack surface mapping.",
                    ],
                    tags: ["Kali Linux", "Wireshark", "Metasploit", "OSINT"],
                },
            ],
            moreOnGithub: "More on GitHub",
        },
        skills: {
            title: "Technical Skills",
            intro: "Engineering and security skills I use day to day.",
            groups: [
                {
                    title: "SOC / Detection Engineering",
                    icon: RadarIcon,
                    featured: true,
                    skills: ["Sigma", "MITRE ATT&CK", "Windows Event Logs", "Alert Correlation"],
                },
                {
                    title: "Software Engineering",
                    icon: CodeBracketIcon,
                    skills: [
                        "Java",
                        "Python",
                        "C / C++",
                        "SQL",
                        "Bash",
                        "Object-Oriented Programming",
                        "SDLC",
                        "Secure Coding",
                    ],
                },
                {
                    title: "Full-Stack & Mobile",
                    icon: DevicePhoneMobileIcon,
                    skills: [
                        "Spring Boot",
                        "React",
                        "React Native",
                        "FastAPI",
                        "Flask",
                        "REST APIs",
                        "JWT",
                        "RBAC",
                        "AI Integration",
                    ],
                },
                {
                    title: "Testing & Quality",
                    icon: BeakerIcon,
                    skills: ["JUnit", "Mockito", "Unit Testing", "Debugging", "CI/CD Fundamentals"],
                },
                {
                    title: "Offensive Security",
                    icon: BugAntIcon,
                    skills: [
                        "Penetration Testing",
                        "Red Team Operations",
                        "Vulnerability Assessment",
                        "Privilege Escalation",
                        "Social Engineering",
                        "Credential Harvesting",
                    ],
                },
                {
                    title: "Defensive Security",
                    icon: ShieldCheckIcon,
                    skills: [
                        "SOC Monitoring",
                        "SIEM Analysis",
                        "Endpoint Hardening",
                        "Threat Intelligence",
                        "Access Control Policies",
                    ],
                },
                {
                    title: "Security Tools",
                    icon: CommandLineIcon,
                    skills: [
                        "Kali Linux Suite",
                        "Burp Suite / OWASP ZAP",
                        "Nmap",
                        "Wireshark",
                        "Metasploit",
                        "Splunk",
                        "QRadar",
                    ],
                },
                {
                    title: "Cloud, Data & Systems",
                    icon: CloudIcon,
                    skills: [
                        "AWS Fundamentals",
                        "Docker",
                        "Git",
                        "Cloud Deployment",
                        "MySQL",
                        "PostgreSQL",
                        "SQL / NoSQL",
                        "Linux (Debian/RedHat)",
                        "Windows Server",
                        "Active Directory",
                    ],
                },
            ],
        },
        education: {
            title: "Education",
            degree: "B.Comp.Sc. (Hons.) in Cybersecurity",
            school: "Multimedia University (MMU), Malaysia",
            period: "2023 – 2027",
            award: "Dean's List Award, 2025",
            focusLabel: "Relevant Coursework",
            coursework: [
                "Ethical Hacking and Penetration Testing",
                "Cybersecurity Fundamentals",
                "Network Security",
                "Cryptography and Data Security",
                "Software Engineering Fundamentals",
                "Object-Oriented Programming and Data Structures",
                "Algorithm Design and Analysis",
                "Database Fundamentals",
                "Computer Networks",
            ],
        },
        certifications: {
            title: "Certifications",
            description:
                "Verified credentials in cybersecurity, network defense and technology. Open any certificate to view the original.",
            view: "View Certificate",
            badgesTitle: "Digital Badges",
        },
        languages: {
            title: "Languages & Strengths",
            languagesLabel: "Languages",
            softSkillsLabel: "Professional Competencies",
            list: [
                { label: "Arabic", level: "Native" },
                { label: "English", level: "Fluent (Professional)" },
                { label: "Spanish", level: "Beginner" },
            ],
            softSkills: [
                "Analytical Problem Solving",
                "Strategic Risk Assessment",
                "Technical Documentation",
                "Team Leadership",
                "Effective Communication",
            ],
        },
        objective: {
            title: "Career Objective",
            text: "Seeking a software engineering or security engineering role where I can build secure systems and detection tooling, backed by hands-on internship experience in full-stack, mobile and application security.",
        },
        contact: {
            title: "Let's Work Together",
            intro:
                "Open to opportunities in Software Engineering, Cybersecurity Engineering, and Security Research. The fastest way to reach me is by email.",
            focusLabel: "Current Focus",
            currentFocus:
                "Actively engineering CyberGuard's advanced threat heuristics, extending CyberThreatX with more detections and integrations, and expanding ReconMaster's offensive reconnaissance capabilities.",
            email: "Email",
            phone: "Phone",
            copy: "Copy email",
            copied: "Copied!",
        },
        backToTop: "Back to top",
    },

    ar: {
        navLinks: [
            { label: "نبذة عني", href: "#about" },
            { label: "الخبرة", href: "#experience" },
            { label: "المشاريع", href: "#projects" },
            { label: "المهارات", href: "#skills" },
            { label: "التعليم", href: "#education" },
            { label: "الشهادات", href: "#certifications" },
            { label: "التواصل", href: "#contact" },
        ],
        nav: { cv: "عرض السيرة الذاتية", menu: "فتح القائمة" },
        status: "متاح لفرص هندسة البرمجيات والأمن السيبراني",
        hero: {
            kicker: "محفظة هندسة البرمجيات والأمن السيبراني",
            title: "مهندس برمجيات ومهندس أمن سيبراني",
            summary:
                "أبني تطبيقات متكاملة وتطبيقات للهواتف وأدوات كشف التهديدات، من واجهات Spring Boot المصرفية إلى منصة SOC قائمة على Sigma. طالب أمن سيبراني في جامعة الوسائط المتعددة ومؤسس EvoTech لأكثر من 50 عميلًا.",
            typewriter: "تحليل التهديدات. تحصين الشبكات. تأمين المستقبل.",
            ctaCv: "عرض السيرة الذاتية",
            ctaContact: "تواصل معي",
        },
        stats: [
            { value: "50+", label: "عميل في EvoTech" },
            { value: "88", label: "قاعدة Sigma في CyberThreatX" },
            { value: String(certifications.length), label: "شهادة واعتماد" },
            { value: "2025", label: "قائمة العميد" },
        ],
        profile: {
            title: "لمحة مهنية",
            paragraphs: [
                "مهندس برمجيات وأمن سيبراني بخبرة عملية في التطوير المتكامل وتطبيقات الهاتف وأمن التطبيقات والأدوات المدعومة بالذكاء الاصطناعي.",
                "مؤسس EvoTech، أقدم حلولًا برمجية وخدمات تقنية لأكثر من 50 عميلًا.",
                "مطوّر CyberThreatX، منصة SOC تعمل دون اتصال مع 88 قاعدة Sigma مرتبطة بإطار MITRE ATT&CK.",
            ],
            tags: ["Spring Boot", "React", "أمن التطبيقات", "هندسة الكشف", "اختبار الاختراق"],
        },
        about: {
            title: "نبذة عني",
            body:
                "أنا طالب أمن سيبراني ومهندس برمجيات أحب بناء أنظمة آمنة بالتصميم. خلال تدريبي في Penril Datability بنيت تطبيقًا مصرفيًا متكاملًا وتطبيق React Native وساهمت في أداة لتحليل السجلات بمساعدة الذكاء الاصطناعي، ثم عززتها عبر اختبارات اختراق مصرح بها. وخارج العمل أبني أدوات الكشف مثل CyberThreatX، وأدير EvoTech حيث قدمت حلولًا برمجية وخدمات تقنية لأكثر من 50 عميلًا.",
            focusLabel: "الكفاءات الأساسية",
            focusAreas: [
                "هندسة البرمجيات الآمنة",
                "هندسة الكشف",
                "أمن التطبيقات",
                "تحليل التهديدات",
                "الاستجابة للحوادث",
            ],
        },
        experience: {
            title: "الخبرة",
            intro: "أدوار مهنية بنيت واختبرت وأمّنت فيها أنظمة حقيقية.",
            items: [
                {
                    role: "متدرب هندسة برمجيات",
                    company: "Penril Datability (M) Sdn Bhd",
                    period: "2026",
                    summary:
                        "بناء تطبيقات مصرفية متكاملة وتجارب للهواتف وأداة لتحليل السجلات بمساعدة الذكاء الاصطناعي مع تطبيق ممارسات الهندسة الآمنة.",
                    highlights: [
                        "بناء تطبيق مصرفي متكامل باستخدام Spring Boot وReact وMySQL مع واجهات REST ومصادقة JWT والتحكم في الوصول RBAC وإدارة الحسابات والتحويلات المالية.",
                        "تطوير تطبيق React Native متكامل مع الواجهة الخلفية، يتضمن المصادقة وعرض الحسابات وسجل المعاملات والتحويلات وميزات الملف الشخصي.",
                        "إجراء اختبارات اختراق مصرح بها وتعزيز الأمان لمعالجة مشكلات التحكم في الوصول والتعامل غير الآمن مع الملفات وإعدادات الأمان الخاطئة وثغرات التبعيات.",
                        "المساهمة في أداة داخلية لتحليل السجلات بمساعدة الذكاء الاصطناعي عبر معالجة السجلات وتكامل الواجهتين الأمامية والخلفية وميزات التحليل والاختبار.",
                        "تنفيذ اختبارات وحدات لطبقة الخدمات باستخدام JUnit وMockito وتحسين معالجة الأخطاء والإعدادات والتوثيق التقني.",
                    ],
                    tags: ["Spring Boot", "React", "React Native", "MySQL", "JWT", "RBAC", "JUnit", "Mockito"],
                },
                {
                    role: "مستشار أمن سيبراني وضمان جودة",
                    company: "Fawrico Platform",
                    period: "2026",
                    summary: "تقييمات أمنية وضمان جودة لميزات المنصة.",
                    highlights: [
                        "إجراء تقييمات أمنية وتحليل الثغرات وضمان الجودة والتحقق من المنصة.",
                        "تحديد الثغرات الأمنية وسوء الإعدادات والإبلاغ عنها.",
                        "التعاون مع المطورين لتحسين موثوقية التطبيق ووظائفه وأمانه.",
                    ],
                    tags: ["تقييم أمني", "تحليل الثغرات", "ضمان الجودة"],
                },
                {
                    role: "المؤسس والقائد التقني",
                    company: "EvoTech",
                    period: "2024",
                    summary:
                        "تقديم حلول برمجية ومواقع وأنظمة أتمتة وخدمات تقنية لأكثر من 50 عميلًا.",
                    highlights: [
                        "إدارة المتطلبات والتطوير والاختبار والنشر والصيانة مع قيادة القرارات التقنية والتعاون مع العملاء.",
                        "تطبيق ممارسات SDLC الآمنة وتعزيز الأمان لتقليل التعرض للثغرات.",
                        "قيادة فرق تقنية متعددة الوظائف عن بعد ونشر المشاريع.",
                    ],
                    tags: ["تطوير الويب", "الأتمتة", "تسليم المشاريع", "SDLC آمن"],
                },
            ],
        },
        projects: {
            title: "المشاريع",
            intro: "مشاريع أمنية وهندسية صممتها وبنيتها من البداية إلى النهاية.",
            featured: "المشروع المميز",
            version: "v1.2",
            name: "CyberThreatX — منصة SOC متكاملة",
            period: "2026",
            highlights: [
                "بناء منصة SOC باستخدام Flask وSQLite تستوعب سجلات EVTX/JSON/CSV في الوقت الفعلي وتقيّم 88 قاعدة Sigma مرتبطة بإطار MITRE ATT&CK مع مصفوفة تغطية حية.",
                "تصميم محرك ارتباط يجمع التنبيهات في حوادث (القوة الغاشمة، سلاسل الهجوم متعددة المراحل، الدفعات) وطبقة تسجيل شذوذ قابلة للتفسير.",
                "تقديم سير عمل للمحلل: التصفية، الفرز الجماعي، RBAC، سجل التدقيق، إثراء استخبارات التهديدات عبر OTX، مجلد سجلات قابل للضبط من الواجهة وإعادة فحص آمنة من التكرار.",
                "تعزيز الأمان بحماية CSRF وتحديد معدل تسجيل الدخول؛ يعمل دون اتصال بالكامل؛ جاهز لـ Docker.",
            ],
            tags: ["Flask", "SQLite", "Sigma", "MITRE ATT&CK", "EVTX", "RBAC", "OTX", "Docker"],
            metrics: [
                { value: "88", label: "قاعدة Sigma" },
                { value: "ATT&CK", label: "تغطية مرتبطة" },
                { value: "دون اتصال", label: "محلي بالكامل" },
                { value: "Docker", label: "جاهز" },
            ],
            viewRepo: "عرض الشيفرة على GitHub",
            tabs: { dashboard: "لوحة المعلومات", matrix: "مصفوفة ATT&CK" },
            screenshotAlt: {
                dashboard:
                    "لوحة معلومات CyberThreatX v1.2 تعرض إجمالي التنبيهات والكشف عبر الزمن وتوزيع الخطورة وتكتيكات ATT&CK وأخطر الأجهزة وأهم قواعد الكشف",
                matrix:
                    "مصفوفة تغطية MITRE ATT&CK في CyberThreatX v1.2 تعرض تغطية القواعد والتقنيات المرصودة في التنبيهات",
            },
            caption: "لقطات شاشة من CyberThreatX v1.2 أثناء تحليل سجلات أحداث Windows تجريبية.",
            openFull: "فتح بالحجم الكامل",
            moreTitle: "مشاريع أخرى",
            items: [
                {
                    name: "CyberGuardX — منصة تقييم أمني",
                    period: "2026",
                    summary: "مجموعة أدوات ذاتية الاستضافة تفحص المواقع والروابط والبريد الإلكتروني وكلمات المرور، ثم تشرح كيفية إصلاح ما تجده.",
                    highlights: [
                        "بناء ماسح مواقع غير تدخلي يقيّم HTTPS والشهادات وترويسات الأمان وملفات تعريف الارتباط وسجلات DNS، مع مراجع OWASP وCWE وإصلاحات مقترحة.",
                        "إنشاء محلل روابط يوضح أسباب تقييمه، ويرصد العلامات التجارية المقلدة والوجهات المخفية والروابط المختصرة دون فتحها.",
                        "إضافة فحص تسريبات البريد الإلكتروني وكلمات المرور المسربة مع إرسال أول خمسة أحرف فقط من بصمة كلمة المرور (hash).",
                        "تغطية الماسح والأدوات وواجهة API باختبارات آلية تعمل ضمن CI.",
                    ],
                    tags: ["Python", "FastAPI", "OWASP", "التقارير"],
                },
                {
                    name: "ReconMaster — إطار استطلاع",
                    period: "2026",
                    summary: "أداة ذاتية الاستضافة لرسم سطح الهجوم، تكتشف ما هو مكشوف لدى المؤسسة وترتب ما يجب إصلاحه أولاً.",
                    highlights: [
                        "تجمع اكتشاف النطاقات الفرعية ومسح المنافذ واكتشاف خدمات HTTP وفحص التخزين السحابي العام في فحص واحد محدد النطاق.",
                        "تصميم محرك نمطي غير متزامن باستخدام FastAPI وAsyncIO وPlaywright مع تحديد معدل الطلبات لكل خدمة.",
                        "تتبع التغييرات بين عمليات الفحص، وإرسال التنبيهات، وتصدير تقارير HTML وCSV وJSON، مع اختبارات آلية ضمن CI.",
                    ],
                    tags: ["FastAPI", "AsyncIO", "Playwright", "OSINT"],
                },
                {
                    name: "الأبحاث الأمنية ومحاكاة المختبرات",
                    period: "2025 – حتى الآن",
                    summary: "اختبارات اختراق محاكاة في بيئات معملية خاضعة للرقابة.",
                    highlights: [
                        "تحليل حركة مرور الشبكة والكشف عن الشذوذ باستخدام Wireshark.",
                        "ممارسة مسح الثغرات واستغلالها باستخدام إطار Metasploit.",
                        "تحقيقات OSINT ورسم خرائط سطح الهجوم.",
                    ],
                    tags: ["Kali Linux", "Wireshark", "Metasploit", "OSINT"],
                },
            ],
            moreOnGithub: "المزيد على GitHub",
        },
        skills: {
            title: "المهارات التقنية",
            intro: "مهارات هندسية وأمنية أستخدمها يوميًا.",
            groups: [
                {
                    title: "SOC / هندسة الكشف",
                    icon: RadarIcon,
                    featured: true,
                    skills: ["Sigma", "MITRE ATT&CK", "سجلات أحداث Windows", "ارتباط التنبيهات"],
                },
                {
                    title: "هندسة البرمجيات",
                    icon: CodeBracketIcon,
                    skills: [
                        "Java",
                        "Python",
                        "C / C++",
                        "SQL",
                        "Bash",
                        "البرمجة كائنية التوجه",
                        "دورة حياة تطوير البرمجيات",
                        "البرمجة الآمنة",
                    ],
                },
                {
                    title: "التطوير المتكامل وتطبيقات الهاتف",
                    icon: DevicePhoneMobileIcon,
                    skills: [
                        "Spring Boot",
                        "React",
                        "React Native",
                        "FastAPI",
                        "Flask",
                        "واجهات REST",
                        "JWT",
                        "RBAC",
                        "تكامل الذكاء الاصطناعي",
                    ],
                },
                {
                    title: "الاختبار والجودة",
                    icon: BeakerIcon,
                    skills: ["JUnit", "Mockito", "اختبار الوحدات", "تصحيح الأخطاء", "أساسيات CI/CD"],
                },
                {
                    title: "الأمن الهجومي",
                    icon: BugAntIcon,
                    skills: [
                        "اختبار الاختراق",
                        "عمليات الفريق الأحمر",
                        "تقييم الثغرات",
                        "تصعيد الامتيازات",
                        "الهندسة الاجتماعية",
                        "جمع بيانات الاعتماد",
                    ],
                },
                {
                    title: "الأمن الدفاعي",
                    icon: ShieldCheckIcon,
                    skills: [
                        "مراقبة SOC",
                        "تحليل SIEM",
                        "تقوية الأنظمة الطرفية",
                        "استخبارات التهديدات",
                        "سياسات التحكم في الوصول",
                    ],
                },
                {
                    title: "أدوات الأمن",
                    icon: CommandLineIcon,
                    skills: [
                        "مجموعة Kali Linux",
                        "Burp Suite / OWASP ZAP",
                        "Nmap",
                        "Wireshark",
                        "Metasploit",
                        "Splunk",
                        "QRadar",
                    ],
                },
                {
                    title: "السحابة والبيانات والأنظمة",
                    icon: CloudIcon,
                    skills: [
                        "أساسيات AWS",
                        "Docker",
                        "Git",
                        "النشر السحابي",
                        "MySQL",
                        "PostgreSQL",
                        "SQL / NoSQL",
                        "Linux (Debian/RedHat)",
                        "Windows Server",
                        "Active Directory",
                    ],
                },
            ],
        },
        education: {
            title: "التعليم",
            degree: "بكالوريوس علوم الحاسب (مع مرتبة الشرف) في الأمن السيبراني",
            school: "جامعة الوسائط المتعددة (MMU)، ماليزيا",
            period: "2023 – 2027",
            award: "قائمة العميد، 2025",
            focusLabel: "المقررات ذات الصلة",
            coursework: [
                "القرصنة الأخلاقية واختبار الاختراق",
                "أساسيات الأمن السيبراني",
                "أمن الشبكات",
                "التشفير وأمن البيانات",
                "أساسيات هندسة البرمجيات",
                "البرمجة كائنية التوجه وهياكل البيانات",
                "تصميم الخوارزميات وتحليلها",
                "أساسيات قواعد البيانات",
                "شبكات الحاسوب",
            ],
        },
        certifications: {
            title: "الشهادات",
            description:
                "اعتمادات موثقة في الأمن السيبراني والدفاع عن الشبكات والتقنية. افتح أي شهادة لعرض النسخة الأصلية.",
            view: "عرض الشهادة",
            badgesTitle: "الشارات الرقمية",
        },
        languages: {
            title: "اللغات ونقاط القوة",
            languagesLabel: "اللغات",
            softSkillsLabel: "الكفاءات المهنية",
            list: [
                { label: "العربية", level: "لغة أم" },
                { label: "الإنجليزية", level: "طلاقة (مستوى مهني)" },
                { label: "الإسبانية", level: "مبتدئ" },
            ],
            softSkills: [
                "حل المشكلات التحليلي",
                "تقييم المخاطر الاستراتيجي",
                "التوثيق التقني",
                "قيادة الفريق",
                "التواصل الفعال",
            ],
        },
        objective: {
            title: "الهدف المهني",
            text: "أسعى إلى دور في هندسة البرمجيات أو هندسة الأمن أبني فيه أنظمة آمنة وأدوات كشف، مدعومًا بخبرة تدريب عملية في التطوير المتكامل وتطبيقات الهاتف وأمن التطبيقات.",
        },
        contact: {
            title: "لنعمل معًا",
            intro:
                "منفتح للفرص في هندسة البرمجيات وهندسة الأمن السيبراني والبحث الأمني. أسرع وسيلة للتواصل هي البريد الإلكتروني.",
            focusLabel: "التركيز الحالي",
            currentFocus:
                "العمل على تطوير تقنيات الكشف المتقدمة في CyberGuard، وتوسيع CyberThreatX بمزيد من قواعد الكشف والتكاملات، وتعزيز قدرات الاستطلاع الهجومي في ReconMaster.",
            email: "البريد الإلكتروني",
            phone: "الهاتف",
            copy: "نسخ البريد",
            copied: "تم النسخ!",
        },
        backToTop: "العودة للأعلى",
    },
};
