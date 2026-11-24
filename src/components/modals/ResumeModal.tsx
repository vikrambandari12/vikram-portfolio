import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  Printer,
  Mail,
  Phone,
  FileText
} from 'lucide-react';
import { LinkedinIcon } from '../common/BrandIcons';
import {
  PERSONAL_INFO,
  SKILL_CATEGORIES,
  WORK_EXPERIENCE,
  KEY_PROJECTS,
  EDUCATION_DATA,
  LANGUAGES_DATA
} from '../../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadTextResume = () => {
    const resumeText = `========================================================================
VIKRAM BANDARI
Backend Developer | .NET 8 / .NET 10 | Microservices | Fintech API Engineering
Phone: ${PERSONAL_INFO.phone} | Email: ${PERSONAL_INFO.email}
LinkedIn: ${PERSONAL_INFO.linkedin}
Location: ${PERSONAL_INFO.location}
========================================================================

PROFESSIONAL SUMMARY:
${PERSONAL_INFO.summary}

KEY HIGHLIGHTS:
- 4.7+ Years of Experience in scalable, secure, high-availability enterprise and fintech applications
- Delivered 40+ production REST APIs across 8+ microservices
- Cut average API response time by ~25% through query optimization and Redis distributed caching
- Reduced debugging time by ~40% through unified custom middleware
- 80%+ Unit test coverage with NUnit

TECHNICAL SKILLS:
- Languages & Frameworks: C#, ASP.NET Core (.NET 8 / .NET 10), ASP.NET Web API, ASP.NET MVC, .NET 6, .NET Framework 4.8, WCF, LINQ, async / await
- API & Security: RESTful APIs, YARP API Gateway, Nginx, OAuth 2.0, JWT, MFA, Role-Based Access Control, Custom Middleware, Rate Limiting, Payload Encryption / Decryption, Swagger / OpenAPI
- Databases & Caching: PostgreSQL, SQL Server, Redis, Entity Framework Core (Code-First & Database-First), ADO.NET, T-SQL, Stored Procedures, Query Optimization
- Cloud & DevOps: Microsoft Azure, Docker, IIS, Windows Services, CI/CD Pipelines, Git, TFS
- Architecture & Patterns: Microservices, API Gateway, Clean Architecture, Repository Pattern, Unit of Work, N-Tier, Maker-Checker Workflow, SOLID, OOP, Dependency Injection
- Testing & Tools: NUnit, xUnit, Postman, Visual Studio, VS Code, JIRA, Agile / Scrum, AI-Assisted Development (Claude Code, GitHub Copilot)
- Frontend: React 18, TypeScript, Vite, TanStack React Query, Axios, Angular, HTML, CSS, JavaScript

PROFESSIONAL EXPERIENCE:
1. Software Engineer — Stt Pay Techs Private Limited (May 2025 – Present)
- Designed and developed 40+ RESTful Web API endpoints in ASP.NET Core (.NET 8, migrating to .NET 10) across three fintech products: a PPI wallet platform, a P2P lending portal, and a FASTag portal.
- Implemented YARP API Gateway for centralized routing, load balancing, and reverse proxy via Nginx across 8+ microservices.
- Integrated OAuth 2.0 / JWT authentication and built custom middleware for request logging, error handling, and audit trails, reducing debugging time by ~40%.
- Built a centralized token management and encryption / decryption layer for bank APIs, so consuming MVC applications send only the required parameters.
- Used Redis as a distributed cache and token store for high-read endpoints and idempotency keys; optimized PostgreSQL queries via EF Core and ADO.NET to cut average response time by ~25%.
- Containerized services with Docker, hosted APIs on IIS, and converted legacy .NET Framework 4.8 executables into Windows Services.

2. Software Engineer — Probot Software Solutions Pvt. Ltd. (May 2022 – May 2025)
- Built RESTful APIs and ASP.NET MVC controllers across 3+ enterprise applications in the automotive and asset-management domains.
- Developed and integrated microservices using Web API, applying SOLID principles and N-Tier architecture for maintainability and scalability.
- Implemented Entity Framework Core (Code-First & Database-First) and authored optimized T-SQL stored procedures, improving query performance by ~30%.
- Wrote NUnit unit tests achieving 80%+ code coverage, managed source control with Git / TFS, and tracked issues in JIRA.
- Deployed applications to Microsoft Azure and provided post-release production support within Agile sprint cycles.

KEY PROJECTS:
1. FASTag Portal — Bank API Integration Layer (Aug 2026 – Present)
- Centralized token generation, encryption, and decryption handling both client-side and bank-side encryption formats in one service.
- Simplified API contract for the MVC team: clients send only required parameters in encrypted form; backend decrypts, maps to 50+ bank parameters, and forwards call.
- Encrypted client credentials server-side before outbound bank calls, keeping secrets out of consuming applications.
- Set up application server, hosted APIs on IIS, and converted legacy .NET Framework 4.8 executables into Windows Services.

2. Lender Portal — P2P Lending & Investor Platform (Jan 2026 – Jul 2026)
- Built lending platform where borrower companies from MOI Corp are reviewed in Lender Admin Portal with admin approval workflows.
- Implemented investor onboarding through self-registration and admin-assisted onboarding with maker-checker approvals.
- Designed 8 microservices (19 .NET 8 projects) behind YARP API Gateway: IAM, Investor Onboarding, KYC/AML, Approval, Company, Marketplace, and External Integration.
- Developed Marketplace service for loans, investment offers, investments, and repayments using Claude Code.

3. MoiterWokz — RBI-Compliant Prepaid Payment Instrument (PPI) Platform (May 2025 – Dec 2025)
- Built RBI-compliant PPI platform spanning 4 web portals and a Parent-Teen mobile app.
- Implemented YARP API Gateway with OAuth 2.0, JWT pipelines, and audit logging across 8+ microservices.
- Integrated Redis for distributed caching, session and token management, and rate-limiting.
- Repository Pattern over PostgreSQL (EF Core and ADO.NET), cutting query response times by ~25%.

4. AutoEasy — Dealership Management System (ISUZU) (Feb 2024 – May 2025)
- APIs and MVC controllers for inventory, sales, claims, and customer follow-up modules.
- EF Core Code-First migrations, T-SQL stored procedures, Azure-hosted deployment, RBAC & JWT security.

5. Falcon GS — Asset Management System (USA) (May 2023 – Feb 2024)
- REST APIs for employee-asset lifecycle covering allocation, termination, and utilization reports.
- Audit-trail logging for every asset allocation and transfer; optimized queries using indexed views.

6. NFI — Manufacturing Order Processing System (USA) (May 2022 – Apr 2023)
- WCF services and ADO.NET for real-time inventory queries and order fulfilment.
- SQL Server schemas, stored procedures, and transactional processing with rollback handling.

EDUCATION:
- B.Tech in Mechanical Engineering, Malla Reddy College of Engineering & Technology (JNTU) 2022 | 62%

LANGUAGES:
- English (Professional), Hindi, Telugu, Tamil
`;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Vikram_Bandari_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-dark-950/90 backdrop-blur-md"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-dark-900 border border-cyan-500/30 rounded-2xl shadow-2xl z-10 flex flex-col"
        >
          {/* Action Toolbar */}
          <div className="sticky top-0 bg-dark-950/95 backdrop-blur-md px-6 py-4 border-b border-white/10 flex items-center justify-between z-20">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-cyan-400" />
              <span className="font-bold text-white text-sm">
                Curriculum Vitae — {PERSONAL_INFO.name}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-800 hover:bg-dark-750 text-slate-300 hover:text-white border border-white/10 text-xs font-mono transition-colors"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5 text-cyan-400" />
                <span>Print / Save PDF</span>
              </button>

              <button
                onClick={handleDownloadTextResume}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-indigo-400 text-dark-950 font-bold text-xs hover:shadow-glow-cyan transition-all"
                title="Download formatted resume"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-dark-800 text-slate-400 hover:text-white border border-white/10 ml-1 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Printable Resume Document Container */}
          <div className="p-6 sm:p-10 space-y-8 bg-dark-900 text-slate-200 font-sans text-xs sm:text-sm print:bg-white print:text-black">
            
            {/* Header / Identity */}
            <div className="border-b border-white/10 pb-6 text-center sm:text-left space-y-2">
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-sm font-mono text-cyan-400 font-semibold">
                Backend Developer | .NET 8 / .NET 10 | Microservices | Fintech API Engineering
              </p>
              
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-2 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  {PERSONAL_INFO.phone}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  {PERSONAL_INFO.email}
                </span>
                <span>•</span>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-cyan-400 hover:underline"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  linkedin.com/in/vikram-bandari
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider border-b border-white/10 pb-1">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {PERSONAL_INFO.summary}
              </p>
            </div>

            {/* Technical Skills */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider border-b border-white/10 pb-1">
                TECHNICAL SKILLS
              </h2>
              <div className="space-y-2 text-xs">
                {SKILL_CATEGORIES.map((cat) => (
                  <div key={cat.id} className="grid grid-cols-1 sm:grid-cols-4 gap-1">
                    <span className="font-semibold text-slate-200">{cat.title}:</span>
                    <span className="sm:col-span-3 text-slate-400">
                      {cat.skills.map((s) => s.name).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Experience */}
            <div className="space-y-6">
              <h2 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider border-b border-white/10 pb-1">
                PROFESSIONAL EXPERIENCE
              </h2>
              {WORK_EXPERIENCE.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-bold text-white text-sm">
                      {exp.role} — <span className="text-cyan-400">{exp.company}</span>
                    </h3>
                    <span className="font-mono text-xs text-slate-400">{exp.period}</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-300">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Key Projects */}
            <div className="space-y-6">
              <h2 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider border-b border-white/10 pb-1">
                KEY PROJECTS
              </h2>
              {KEY_PROJECTS.map((proj) => (
                <div key={proj.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-bold text-white text-sm">
                      {proj.title}
                    </h3>
                    <span className="font-mono text-xs text-slate-400">{proj.period}</span>
                  </div>
                  <p className="font-mono text-[11px] text-cyan-400">
                    {proj.technologies.join(', ')}
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300">
                    {proj.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="leading-relaxed">{feat}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Education & Languages */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-white/10">
              <div className="space-y-1">
                <h2 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                  EDUCATION
                </h2>
                <p className="text-xs font-semibold text-white">
                  {EDUCATION_DATA.degree} in {EDUCATION_DATA.specialization}
                </p>
                <p className="text-xs text-slate-400">{EDUCATION_DATA.institution}</p>
                <p className="text-[11px] font-mono text-slate-500">
                  Graduation: {EDUCATION_DATA.year} | Score: {EDUCATION_DATA.score}
                </p>
              </div>

              <div className="space-y-1">
                <h2 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                  LANGUAGES
                </h2>
                <p className="text-xs text-slate-300">
                  {LANGUAGES_DATA.map((l) => `${l.language} (${l.proficiency.split(' ')[0]})`).join(', ')}
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
