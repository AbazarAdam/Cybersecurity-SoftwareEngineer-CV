# Project Report: Software & Cybersecurity Portfolio Website

## 1. Project Overview
**Project Name**: Abazar Adam Software & Cybersecurity Portfolio
**Owner**: Abazar Adam
**Role**: Software Engineer & Cybersecurity Engineer

**Purpose**:
To provide a centralized, professional platform for hiring managers and technical recruiters to evaluate my software engineering, cybersecurity skills, certifications, and project experience. The website acts as a dynamic CV, demonstrating full-stack, mobile, and secure engineering capabilities.

**Target Audience**:
- Cybersecurity Recruiters & HR
- SOC Managers & Team Leads
- Technical Interviewers

## 2. Features & Modules

### Core Modules
- **Interactive Hero Section**: Immediate value proposition with "View CV" call-to-action, animated planet background, and professional summary.
- **Infinite Scroll Certificates**: A premium, dual-row carousel showcasing authentic certifications (Fortinet, Cisco).
    - *Impact*: Demonstrates continuous learning and verified credentials in an engaging way.
- **Digital Badges Gallery**: Visual representation of achievements (Ethical Hacker, FortiGate Operator, Cyber Threat Management, Network Defense).
- **Project Showcase**: Detailed breakdown of major security projects:
    - **CyberGuardX**: Self-hosted toolkit that checks websites, links, emails and passwords, with explained scores and suggested fixes.
    - **CyberThreatX (v1.2)**: SOC-in-a-Box platform with real-time log ingestion, 88 Sigma rules mapped to MITRE ATT&CK, alert correlation, explainable anomaly scoring, and Docker-ready packaging.
    - **ReconMaster**: Self-hosted attack surface mapping tool with parallel subdomain discovery, port scanning, change tracking and prioritised fixes.
    - *Impact*: Proves ability to build and secure complex offensive and defensive systems.
    - **Fawrico Platform**: Delivered security assessments, vulnerability analysis, and QA testing to strengthen platform stability and data protection.
- **Premium Header**: Scroll-aware sticky navigation with backdrop blur, animated link underlines, and spring-animated mobile Sheet menu.
- **Multi-Language Support**: Seamless toggling between English and Arabic.
    - *Impact*: Highlights bilingual communication skills suitable for global and regional roles.

### Technical Sections
- **Skills Matrix**: Categorized view of software engineering, full-stack/mobile development, testing, cloud/tools, offensive security, and defensive security skills.
- **Experience Timeline**: Chronological display of roles at EvoTech, CyberGuardX, CyberThreatX, ReconMaster, and academic achievements.
- **Penril Datability Internship**: Software Engineering Intern experience building banking applications, a React Native mobile app, and an AI-assisted log analysis tool.

## 3. Technical Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | Next.js 16 (React 19) | Performance, SEO, and Component-based architecture. |
| **Styling** | Tailwind CSS v4 | Rapid, utility-first styling with custom configuration. |
| **Language** | TypeScript | Type safety and code maintainability. |
| **Icons** | Heroicons + Lucide React | Consistent, lightweight SVG iconography. |
| **UI Components** | shadcn-style (CVA + Radix) | Reusable Button and Sheet primitives. |
| **Animation** | Framer Motion + CSS Keyframes | Hardware-accelerated animations and spring transitions. |
| **Localization** | Custom React State | Managing English/Arabic content states. |

## 4. Experience & Projects Summary

### **EvoTech (Founder & Tech Lead)**
- Leading a tech services firm delivering secure web solutions to 50+ clients.
- **Impact**: Mitigated active phishing campaigns for clients and managed cross-functional teams.

### **Penril Datability (M) Sdn Bhd — Software Engineering Intern (2026)**
- Built a full-stack banking application using Spring Boot, React, and MySQL with REST APIs, JWT, RBAC, account management, and transactional transfers.
- Developed a React Native mobile application integrated with the backend API.
- Conducted authorized penetration testing and security hardening.
- Contributed to an AI-assisted log analysis tool and implemented JUnit/Mockito service-layer tests.

### **Fawrico Platform — Cybersecurity Consultant & QA (2026)**
- Conducted security assessments and vulnerability analysis on platform features.
- Identified and reported security flaws and misconfigurations.
- Collaborated with developers to improve secure coding practices and performed QA testing to ensure platform stability and compliance.
- **Impact**: Improved overall system reliability and user data protection through targeted security remediation and QA validation.

### **CyberGuardX (Project Lead)**
- Developed a self-hosted web security assessment toolkit.
- **Key Features**:
    - Passive website scanner with OWASP and CWE references and suggested fixes.
    - Explainable link analyzer that never opens the link.
    - Email breach lookups and leaked-password checks.

### **CyberThreatX v1.2 (SOC-in-a-Box Platform)**
- Flask/SQLite SOC platform ingesting EVTX/JSON/CSV logs in real time and evaluating 88 Sigma rules mapped to MITRE ATT&CK, with a live coverage matrix.
- **Key Features**:
    - Correlation engine grouping alerts into incidents (brute force, multi-stage attack chains, bursts).
    - Explainable anomaly scoring (novelty, severity, off-hours).
    - Analyst workflow: filtering, bulk triage, RBAC, audit log, OTX threat-intel enrichment, UI-configurable log folder, duplicate-safe re-scans.
    - Hardened with CSRF protection and login rate limiting; works fully offline; Docker-ready.
- **Source**: https://github.com/AbazarAdam/CyberThreatX

### **ReconMaster (Advanced Reconnaissance Framework)**
- Developed modular automated reconnaissance framework.
- **Key Features**:
    - Parallel subdomain discovery, port scanning and HTTP service detection.
    - Public cloud storage checks, change tracking and HTML, CSV and JSON reports.
    - Modular async engine using FastAPI, AsyncIO and Playwright, with rate limits for each service.

### **Lab Simulations & Research**
- Intensive hands-on experience with **Kali Linux**, **Metasploit**, and **Wireshark**.
- Conducted simulated penetration tests and network traffic analysis.

## 5. Languages, Skills & Badges

### **Professional Competencies**
- **Languages**: Arabic (Native), English (Fluent), Spanish (Beginner).
- **Soft Skills**: Strategic Risk Assessment, Team Leadership, Technical Documentation.
- **Software Engineering**: Java, Python, C/C++, SQL, Bash, Spring Boot, React, React Native, FastAPI, Flask, REST APIs, JWT, RBAC, MySQL, PostgreSQL, JUnit, Mockito, unit testing, debugging, OOP, SDLC, secure coding, CI/CD fundamentals, cloud deployment, AI integration, Git, Docker, Linux.
- **CV**: [View the current CV](/certificates/MyCV-Abazar.pdf)

### **Certifications & Badges**
- Fortinet Certified Associate (FCA)
- Cisco Ethical Hacker
- Cisco – Cyber Threat Management
- Cisco – Network Defense
- ISC2 Candidate
- FortiGate Operator
- Cyber Threat Management Badge
- Network Defense Badge

## 6. Enhancements & Future Work
- **Advanced Threat Dashboard**: Integrating a real-time threat map into the CyberThreatX section.
- **Blog Integration**: Adding a technical blog to share write-ups on CTF challenges and recent CVEs.
- **Dark/Light Mode Refinement**: Further polishing the light mode experience.

## 7. Folder Structure Overview

```
/app
├── components/          # Reusable UI components
│   ├── CertificatesCarousel.tsx  # Infinite scroll logic
│   ├── Navbar.tsx                # Navigation & State
│   ├── HeroBackground.tsx        # Gradient mesh background
│   ├── ScrollToTop.tsx           # Scroll-to-top button
│   ├── ui/                       # shadcn-style primitives
│   │   ├── button.tsx
│   │   └── sheet.tsx
│   └── ...
├── data/
│   └── content.ts       # Text content & translations
├── globals.css          # Global styles & animations
├── layout.tsx           # Root layout structure
└── page.tsx             # Main application entry point
/lib
└── utils.ts             # Utility functions (cn)
/public
├── certificates/        # PDF assets (CV, certifications)
└── Badges/              # Badge images
```

## 8. Summary
This project represents a synthesis of modern web engineering and cybersecurity expertise. It is designed to be scalable, maintainable, and visually impactful. By adhering to clean code practices and a user-centric design, it effectively communicates readiness for high-level security roles.

The inclusion of dual-language support, interactive elements like the infinite certificate scroll, and detailed project showcases for CyberGuardX, CyberThreatX, and ReconMaster reflects a commitment to quality and attention to detail—core attributes of a successful security professional.
