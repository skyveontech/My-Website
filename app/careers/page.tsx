// app/careers/page.tsx
"use client";

import { useMemo, useState } from "react";
import SmartEmailButton from "@/app/components/SmartEmailButton";

type Level = "Entry" | "Mid";
type Track =
  | ".NET"
  | "Cloud DevOps"
  | "SAP FICO"
  | "SAP ABAP"
  | "Java"
  | "Python"
  | "Workday"
  | "Data Analyst"
  | "Data Engineer"
  | "Data Science & AI";

type Job = {
  id: string;
  title: string;
  track: Track;
  level: Level;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  tags?: string[];
};

const LOCATION = "Columbus, OH (On-site; may include unanticipated U.S. locations)";
const EMAIL = "hr@skyveon.ai"; // HR inbox

// Prefilled email text for the Apply button
function emailSubject(job: Job) {
  return `Application — ${job.title}`;
}
function emailBody(job: Job) {
  return [
    "Hi Skyveon Hiring Team,",
    "",
    `I'm applying for the ${job.title} role.`,
    "",
    "BASICS",
    "• Full name:",
    "• Phone:",
    "• Current location (City, State):",
    "• Work authorization:",
    "",
    "LINKS",
    "• LinkedIn:",
    "• GitHub/Portfolio:",
    "",
    "EXPERIENCE SNAPSHOT",
    "• Years of experience:",
    "• Most recent employer / project:",
    "• Notice period / availability:",
    "",
    "Please find my resume attached.",
    "",
    "Thank you,",
    "",
  ].join("\n");
}

const ALL_JOBS: Job[] = [
  // ---------- .NET ----------
  {
    id: "net-mid",
    title: "Software Engineer — Full Stack .NET (Mid Level)",
    track: ".NET",
    level: "Mid",
    summary:
      "Own .NET services and modern front-ends; drive CI/CD and quality across the stack.",
    responsibilities: [
      "Design/implement ASP.NET Core services and REST APIs.",
      "Build responsive UIs (React/Angular); optimize SQL/EF.",
      "Unit/integration tests; CI/CD and code reviews; mentor juniors.",
    ],
    qualifications: [
      "2+ years full-stack .NET; C#/ASP.NET Core/MVC/REST proficiency.",
      "Front-end framework experience; SQL schema design; Agile/Git.",
    ],
    tags: [".NET", "Mid level", "On-site", "Full-time"],
  },
  {
    id: "net-entry",
    title: "Software Engineer — Full Stack .NET (Entry Level)",
    track: ".NET",
    level: "Entry",
    summary:
      "Learn and build business-critical web apps with ASP.NET Core, C#, and modern JS.",
    responsibilities: [
      "Develop features in ASP.NET Core/C# and Entity Framework.",
      "Contribute to front-end (HTML/CSS/JS + React/Angular).",
      "Assist with testing, debugging, API integrations, and docs.",
    ],
    qualifications: [
      "STEM bachelor’s/master’s or equivalent.",
      "Academic/internship experience with .NET; OOP fundamentals; basic SQL.",
    ],
    tags: [".NET", "Entry", "On-site", "Full-time"],
  },

  // ---------- Cloud DevOps ----------
  {
    id: "devops-mid",
    title: "Software Engineer — Cloud DevOps (Mid Level)",
    track: "Cloud DevOps",
    level: "Mid",
    summary:
      "Build/optimize IaC and CI/CD across clouds; container orchestration; reliability at scale.",
    responsibilities: [
      "Manage CI/CD (Jenkins/GitLab/GitHub Actions).",
      "Terraform/Ansible/CloudFormation for infrastructure-as-code.",
      "Deploy/manage Kubernetes; implement monitoring/logging/alerting.",
      "Troubleshoot production issues; enforce security/compliance.",
    ],
    qualifications: [
      "2+ years DevOps/SRE/Cloud Eng; AWS/Azure/GCP.",
      "Docker, Kubernetes, Helm; scripting (Python/Bash/Go).",
    ],
    tags: ["Cloud", "Kubernetes", "Mid level", "On-site", "Full-time"],
  },
  {
    id: "devops-entry",
    title: "Software Engineer — Cloud DevOps (Entry Level)",
    track: "Cloud DevOps",
    level: "Entry",
    summary:
      "Learn cloud automation and CI/CD; help ship scalable, reliable infrastructure.",
    responsibilities: [
      "Assist with IaC (Terraform/CloudFormation).",
      "Support CI/CD (Jenkins/GitHub Actions).",
      "Monitor production systems; learn Docker/Kubernetes.",
      "Document scripts and configurations.",
    ],
    qualifications: [
      "STEM bachelor’s/master’s or equivalent.",
      "Familiarity with AWS/Azure/GCP; scripting (Python/Bash/PowerShell).",
      "Understanding of CI/CD, Linux, and basic networking.",
    ],
    tags: ["Cloud", "Entry", "On-site", "Full-time"],
  },

  // ---------- SAP FICO ----------
  {
    id: "fico-mid",
    title: "Software Engineer — SAP FICO (Mid Level)",
    track: "SAP FICO",
    level: "Mid",
    summary:
      "Configure and support SAP FICO across GL/AP/AR/AA/CO; integrations and cutovers.",
    responsibilities: [
      "Configure/maintain FICO (GL, AP, AR, AA, CO, Bank).",
      "Support period-end/year-end; handle transports/data migrations.",
      "Work on integrations with MM/SD/HR; testing/UAT/cutover.",
    ],
    qualifications: [
      "2+ years hands-on SAP FICO config; S/4HANA preferred.",
      "FICO integration points; LSMW/IDocs/BAPIs a plus.",
    ],
    tags: ["SAP", "Finance", "Mid level", "On-site", "Full-time"],
  },
  {
    id: "fico-entry",
    title: "Software Engineer — SAP FICO (Entry Level)",
    track: "SAP FICO",
    level: "Entry",
    summary:
      "Start your SAP FICO journey supporting configuration, testing, and documentation.",
    responsibilities: [
      "Assist with FICO config (GL/AP/AR/Assets).",
      "Support process mapping, master data, and testing.",
      "Document test cases/results; help with production support.",
    ],
    qualifications: [
      "STEM bachelor’s/master’s or equivalent; finance/IS background helpful.",
      "ERP basics + accounting principles; strong analytical skills.",
    ],
    tags: ["SAP", "Finance", "Entry", "On-site", "Full-time"],
  },

  // ---------- SAP ABAP ----------
  {
    id: "abap-mid",
    title: "Software Engineer — SAP ABAP (Mid Level)",
    track: "SAP ABAP",
    level: "Mid",
    summary:
      "Design, build, and tune ABAP solutions across modules; forms, interfaces, and exits.",
    responsibilities: [
      "Custom programs/reports/interfaces; BADIs, User Exits, BAPIs.",
      "SmartForms/SAPScript/Adobe Forms; IDocs.",
      "Unit tests, performance tuning, documentation; cross-module collaboration.",
    ],
    qualifications: [
      "2+ years SAP ABAP; OO ABAP/CDS Views familiarity.",
      "Module exposure (FICO/MM/SD/HR); strong debugging.",
    ],
    tags: ["SAP", "ABAP", "Mid level", "On-site", "Full-time"],
  },
  {
    id: "abap-entry",
    title: "Software Engineer — SAP ABAP (Entry Level)",
    track: "SAP ABAP",
    level: "Entry",
    summary:
      "Learn ABAP development: reports, forms, and enhancements in real projects.",
    responsibilities: [
      "Assist with custom reports/forms/enhancements.",
      "Support testing/debugging; document technical specs.",
      "Learn function modules, BAPIs, BADIs, User Exits.",
    ],
    qualifications: [
      "STEM bachelor’s/master’s or equivalent.",
      "Academic/training experience in ABAP; DB fundamentals; analytical mindset.",
    ],
    tags: ["SAP", "ABAP", "Entry", "On-site", "Full-time"],
  },

  // ---------- Java ----------
  {
    id: "java-mid",
    title: "Software Engineer — Full Stack Java (Mid Level)",
    track: "Java",
    level: "Mid",
    summary:
      "Design and deliver enterprise web apps using Spring Boot and modern JS frameworks.",
    responsibilities: [
      "Backend services with Java/Spring Boot; REST APIs.",
      "Frontend with React/Angular/Vue; integrate third-party services.",
      "Unit/integration tests; CI/CD; mentor junior devs.",
    ],
    qualifications: [
      "2+ years Java full-stack; React/Angular/Vue.",
      "CI/CD, Git, SQL/relational DB design; Agile collaboration.",
    ],
    tags: ["Java", "Mid level", "On-site", "Full-time"],
  },
  {
    id: "java-entry",
    title: "Software Engineer — Full Stack Java (Entry Level)",
    track: "Java",
    level: "Entry",
    summary:
      "Build end-to-end web applications with Java, Spring Boot, and modern UIs.",
    responsibilities: [
      "Assist with Java/Spring Boot features and REST endpoints.",
      "UI development with HTML/CSS/JS + React/Angular.",
      "Testing/debugging; secure, maintainable code practices.",
    ],
    qualifications: [
      "STEM bachelor’s/master’s or equivalent.",
      "Academic project exposure to Java/Spring; Git/DB basics.",
    ],
    tags: ["Java", "Entry", "On-site", "Full-time"],
  },

  // ---------- Python ----------
  {
    id: "py-mid",
    title: "Software Engineer — Full Stack Python (Mid Level)",
    track: "Python",
    level: "Mid",
    summary:
      "Build data-driven apps with Python APIs (Flask/Django) and modern JS front-ends.",
    responsibilities: [
      "Backend APIs with Flask/Django; OAuth/security best practices.",
      "Frontend with React/Vue/Angular; integrate third-party APIs.",
      "Automated tests; Docker; CI/CD; performance/scalability.",
    ],
    qualifications: [
      "2+ years full-stack Python; REST frameworks + modern JS.",
      "Docker, Git, CI/CD; cloud familiarity; strong API design.",
    ],
    tags: ["Python", "Mid level", "On-site", "Full-time"],
  },
  {
    id: "py-entry",
    title: "Software Engineer — Full Stack Python (Entry Level)",
    track: "Python",
    level: "Entry",
    summary:
      "Contribute to Python backends and modern front-ends; learn by shipping.",
    responsibilities: [
      "Assist in Flask/Django services and REST endpoints.",
      "Build responsive UIs (React/Vue/Angular).",
      "Write clean, testable code; collaborate in stand-ups and reviews.",
    ],
    qualifications: [
      "STEM bachelor’s/master’s or equivalent; Python exposure.",
      "Frontend fundamentals, Git/SQL basics; eagerness to learn.",
    ],
    tags: ["Python", "Entry", "On-site", "Full-time"],
  },

  // ---------- Workday ----------
  {
    id: "workday-mid",
    title: "Software Engineer — Workday (Mid Level)",
    track: "Workday",
    level: "Mid",
    summary:
      "Configure Workday HCM; reporting, integrations, data migration, and security.",
    responsibilities: [
      "Maintain HCM modules (Comp, Benefits, Time, Recruiting).",
      "Reports, calculated fields, dashboards; Studio/Core Connectors.",
      "Data migration, security, compliance; change/enhancement delivery.",
    ],
    qualifications: [
      "2+ years Workday config/support; reporting/security/EIB.",
      "Strong problem-solving/communication; stakeholder collaboration.",
    ],
    tags: ["Workday", "Mid level", "On-site", "Full-time"],
  },
  {
    id: "workday-entry",
    title: "Software Engineer — Workday (Entry Level)",
    track: "Workday",
    level: "Entry",
    summary:
      "Support Workday configuration, integrations, reporting, and real-time support.",
    responsibilities: [
      "Assist with HCM config (Core HR/Payroll/Benefits/Recruiting).",
      "Build custom reports; support data loads and testing.",
      "Troubleshoot access/transactions; document processes.",
    ],
    qualifications: [
      "STEM bachelor’s/master’s or equivalent; ERP/HCM exposure helpful.",
      "Excel + data basics; strong analytical and communication skills.",
    ],
    tags: ["Workday", "Entry", "On-site", "Full-time"],
  },

  // ---------- Data Analyst ----------
  {
    id: "da-mid",
    title: "Software Engineer / Data Analyst (Mid Level)",
    track: "Data Analyst",
    level: "Mid",
    summary:
      "Build dashboards, automate reporting, and deliver analytical insights.",
    responsibilities: [
      "Create Power BI/Tableau dashboards for business KPIs.",
      "Write complex SQL; automate reporting workflows.",
      "Root-cause analysis; partner with data engineers/stakeholders.",
    ],
    qualifications: [
      "2+ years BI/analytics; SQL, Excel, and one viz tool.",
      "Large-dataset wrangling; clear communication of insights.",
    ],
    tags: ["Analytics", "Mid level", "On-site", "Full-time"],
  },
  {
    id: "da-entry",
    title: "Software Engineer / Data Analyst (Entry Level)",
    track: "Data Analyst",
    level: "Entry",
    summary:
      "Learn BI fundamentals: clean data, build reports, and track metrics.",
    responsibilities: [
      "Gather/clean data (Excel/SQL/APIs); create charts/reports.",
      "Define metrics; assist ad-hoc analysis; document definitions.",
      "Work with users to translate data needs.",
    ],
    qualifications: [
      "STEM bachelor’s/master’s or equivalent.",
      "Basic SQL/Excel; exposure to Power BI/Tableau; detail-oriented.",
    ],
    tags: ["Analytics", "Entry", "On-site", "Full-time"],
  },

  // ---------- Data Engineer ----------
  {
    id: "de-mid",
    title: "Software Engineer / Data Engineer (Mid Level)",
    track: "Data Engineer",
    level: "Mid",
    summary:
      "Design/optimize pipelines, warehouses, and real-time/batch data flows.",
    responsibilities: [
      "Pipelines with Python/Spark/cloud ETL; data lakes/warehouses.",
      "Integrate structured/semi-structured sources; performance tuning.",
      "CI/CD and data testing frameworks.",
    ],
    qualifications: [
      "2+ years pipeline development; strong SQL + Python.",
      "Cloud data tools (Glue/Dataflow/ADF) familiarity.",
    ],
    tags: ["Data", "Mid level", "On-site", "Full-time"],
  },
  {
    id: "de-entry",
    title: "Software Engineer / Data Engineer (Entry Level)",
    track: "Data Engineer",
    level: "Entry",
    summary:
      "Help build pipelines and clean/load data across cloud/on-prem platforms.",
    responsibilities: [
      "Assist with ETL/ELT pipelines (Python/ETL tools).",
      "Map/clean/load source data; support warehouse modeling.",
      "Write automation scripts for batch loads.",
    ],
    qualifications: [
      "STEM bachelor’s/master’s or equivalent.",
      "Exposure to SQL/Python/cloud data tools; ETL concepts.",
    ],
    tags: ["Data", "Entry", "On-site", "Full-time"],
  },

  // ---------- Data Science & AI ----------
  {
    id: "ai-mid",
    title: "Software Engineer — Data Science & AI Engineering (Mid Level)",
    track: "Data Science & AI",
    level: "Mid",
    summary:
      "Design, train, and deploy ML/LLM solutions, RAG pipelines, and agentic workflows.",
    responsibilities: [
      "Build ML models (sklearn/XGBoost/TensorFlow/PyTorch).",
      "Fine-tune LLMs; implement RAG with vector DBs; agent frameworks.",
      "MLOps with MLflow/DVC + cloud; dashboards and AIOps contributions.",
    ],
    qualifications: [
      "2+ years ML development/deployment; Python/SQL; cloud (AWS/GCP/Azure).",
      "LangChain/LlamaIndex; Docker/K8s for AI workflows; strong communication.",
    ],
    tags: ["AI/ML", "Mid level", "On-site", "Full-time"],
  },
  {
    id: "ai-entry",
    title: "Software Engineer — Data Science & AI Engineering (Entry Level)",
    track: "Data Science & AI",
    level: "Entry",
    summary:
      "Learn ML/LLM basics, RAG workflows, and MLOps by building real prototypes.",
    responsibilities: [
      "Prep/clean/explore data; assist in model training/eval.",
      "Try LLM fine-tuning, embeddings, simple RAG pipelines.",
      "Document experiments and results; join reviews and discussions.",
    ],
    qualifications: [
      "STEM bachelor’s (CS/Data/Stats/Math/etc.); Python/SQL basics.",
      "Familiarity with sklearn/HF/TensorFlow; strong curiosity for GenAI.",
    ],
    tags: ["AI/ML", "Entry", "On-site", "Full-time"],
  },
];

const TRACKS: ("All tracks" | Track)[] = [
  "All tracks",
  "Cloud DevOps",
  "SAP FICO",
  "SAP ABAP",
  ".NET",
  "Java",
  "Python",
  "Workday",
  "Data Analyst",
  "Data Engineer",
  "Data Science & AI",
];

const LEVELS: Level[] = ["Entry", "Mid"];

export default function CareersPage() {
  const [track, setTrack] = useState<"All tracks" | Track>("All tracks");
  const [level, setLevel] = useState<Level | "All">("All");

  const filtered = useMemo(() => {
    return ALL_JOBS.filter((j) => {
      const trackOk = track === "All tracks" ? true : j.track === track;
      const levelOk = level === "All" ? true : j.level === level;
      return trackOk && levelOk;
    });
  }, [track, level]);

  return (
    <main className="mx-auto max-w-6xl px-4 md:px-6 pb-16">
      {/* Hero */}
      <section className="pt-10 md:pt-14 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Careers at <span className="brand-gradient-text">Skyveon</span>
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-gray-600">
          We turn ideas into dependable systems. If you love practical engineering,
          clear ownership, and measurable impact, you’ll fit right in.
        </p>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {TRACKS.map((t) => (
            <button
              key={t}
              onClick={() => setTrack(t)}
              className={`pill ${t === track ? "brand-gradient text-white border-transparent" : ""}`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setLevel("All")}
            className={`pill ${level === "All" ? "brand-gradient text-white border-transparent" : ""}`}
          >
            All levels
          </button>
          {LEVELS.map((l) => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className={`pill ${level === l ? "brand-gradient text-white border-transparent" : ""}`}
            >
              {l}
            </button>
          ))}
        </div>
      </section>

      {/* List */}
      <section className="mt-10 grid gap-6">
        {filtered.map((job) => (
          <article key={job.id} className="card p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h2 className="text-xl md:text-2xl font-bold">{job.title}</h2>
              <div className="flex flex-wrap gap-2">
                <span className="pill">{job.track}</span>
                <span className="pill">{job.level} level</span>
                {job.tags?.map((t) => (
                  <span className="pill" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-3 text-gray-700">{job.summary}</p>

            <div className="mt-4 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-semibold">Key responsibilities</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700">
                  {job.responsibilities.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Qualifications</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700">
                  {job.qualifications.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-gray-600">
              <span className="pill">{LOCATION}</span>
              <span className="pill">Full-time</span>
              <span className="pill">On-site</span>
            </div>

            <div className="mt-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <p className="text-xs text-gray-500">
                Skyveon is an Equal Opportunity Employer. We participate in E-Verify.
                For accessibility or accommodations, email {EMAIL}.
              </p>

              {/* Apply via Email with fallback (HR inbox) */}
              <div className="flex flex-col items-start md:items-end gap-1">
                <SmartEmailButton
                  to={EMAIL}
                  label="Apply"
                  subject={emailSubject(job)}
                  body={emailBody(job)}
                  className="btn-primary rounded-full px-5 py-2 text-sm no-underline"
                />
                <span className="text-xs text-gray-600">
                  Or email us directly at{" "}
                  <a href={`mailto:${EMAIL}`} className="underline">
                    {EMAIL}
                  </a>
                </span>
              </div>
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="py-16 text-center text-gray-600">
            No openings match your filters yet. Try a different track or level.
          </div>
        )}
      </section>
    </main>
  );
}