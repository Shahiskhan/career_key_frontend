import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Blocks,
    BookOpen,
    BriefcaseBusiness,
    Building2,
    CheckCircle2,
    CircleHelp,
    Code2,
    Database,
    FileCheck2,
    GraduationCap,
    Landmark,
    LockKeyhole,
    Menu,
    QrCode,
    ScanLine,
    Server,
    ShieldCheck,
    X,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { siteConfig } from "../config/siteConfig";

const sections = [
    { id: "overview", label: "Overview" },
    { id: "architecture", label: "Architecture & stack" },
    { id: "workflow", label: "Portals & workflow" },
    { id: "security", label: "Security & verification" },
    { id: "integration", label: "API & integrations" },
    { id: "deployment", label: "Deployment & FAQ" },
];

const benefits = [
    {
        title: "Students",
        description: "Submit an attestation request, follow its review status, and share a credential for verification.",
        icon: GraduationCap,
    },
    {
        title: "Universities",
        description: "Review student-submitted records and verify or reject degree requests before HEC review.",
        icon: Building2,
    },
    {
        title: "HEC administrators",
        description: "Review university-approved requests and coordinate attestation, storage, QR, and blockchain steps.",
        icon: Landmark,
    },
    {
        title: "Employers and verifiers",
        description: "Use a public verification page to look up a degree by QR code or digital degree ID.",
        icon: ScanLine,
    },
];

const architectureSteps = [
    {
        title: "Student / university upload",
        description: "A student submits a request and supporting document for institutional review.",
        icon: GraduationCap,
    },
    {
        title: "Document processing & IPFS",
        description: "The backend stores the attestation document in IPFS and returns its content identifier to the portal.",
        icon: Database,
    },
    {
        title: "Blockchain hash anchoring",
        description: "After review, the backend anchors a document integrity hash through the Ethereum smart-contract workflow.",
        icon: Blocks,
    },
    {
        title: "QR code generation",
        description: "The attested record receives a QR-linked identifier that opens the verification journey.",
        icon: QrCode,
    },
    {
        title: "Public verification",
        description: "The verifier service checks the record and its blockchain reference when a QR or degree ID is submitted.",
        icon: CheckCircle2,
    },
];

const techStack = [
    {
        name: "Frontend",
        tools: "React 19 · Vite · React Router",
        note: "Confirmed in the frontend package manifest and routes.",
        icon: Code2,
    },
    {
        name: "UI and browser features",
        tools: "Tailwind CSS · Lucide · html5-qrcode · jsQR",
        note: "Responsive styling, icons, and QR scanning dependencies used by the app.",
        icon: ScanLine,
    },
    {
        name: "API integration",
        tools: "Axios · REST service modules",
        note: "Frontend services cover auth, degree requests, dashboards, jobs, and verification.",
        icon: Server,
    },
    {
        name: "Backend and database",
        tools: "Spring Boot · Java 21 · PostgreSQL",
        note: "Implemented as part of the complete FYP system; the public showcase is kept separate from its live services.",
        icon: Database,
    },
    {
        name: "Blockchain and storage",
        tools: "Ethereum · Web3j · IPFS",
        note: "The attestation workflow uses IPFS document storage and Ethereum-based hash anchoring.",
        icon: Blocks,
    },
    {
        name: "Recommendations",
        tools: "Student jobs API integration",
        note: "Career recommendations are integrated through the student service; the public demo displays isolated sample results.",
        icon: BriefcaseBusiness,
    },
];

const portals = [
    {
        title: "Student portal",
        route: "/student-portal",
        icon: GraduationCap,
        steps: [
            "Create an account or sign in with a student account.",
            "Submit a degree attestation request with the required details and document.",
            "Track university and HEC review progress, then access the credential when available.",
            "Explore job recommendations from the student area.",
        ],
    },
    {
        title: "University portal",
        route: "/university-portal",
        icon: Building2,
        steps: [
            "Open the institution dashboard and review incoming student requests.",
            "Check the submitted student and degree details against institutional records.",
            "Verify or reject the request; approved requests can proceed to HEC review.",
        ],
    },
    {
        title: "HEC / admin portal",
        route: "/hec-portal",
        icon: Landmark,
        steps: [
            "Review requests forwarded from universities and approve or reject them.",
            "Continue the attestation workflow with the available stamp and document-upload actions.",
            "Complete QR and blockchain-result steps, then review the resulting status and audit information.",
        ],
    },
    {
        title: "Verifier / employer",
        route: "/verifier-portal",
        icon: ScanLine,
        steps: [
            "Open the public Verify Degree page; a portal account is not required for the route.",
            "Scan a QR code or enter the credential's digital degree ID.",
            "Review the returned status and available credential metadata.",
        ],
    },
];

const apiModules = [
    {
        title: "Authentication",
        detail: "Login, student and university registration, current-user lookup, logout, and token refresh.",
    },
    {
        title: "Degree submission and review",
        detail: "Create requests, list them by student, university, or status, and record university and HEC decisions.",
    },
    {
        title: "Attestation workflow",
        detail: "Expose HEC actions for stamping, IPFS upload, QR stamping, and storing a blockchain result.",
    },
    {
        title: "Verification lookup",
        detail: "Submit a degree request ID for verification and display the response on the public verifier page.",
    },
    {
        title: "Dashboards and recommendations",
        detail: "Load role dashboards and request student job recommendations through dedicated service modules.",
    },
];

const faqs = [
    {
        question: "Can CareerKey be customized for our university?",
        answer: "Yes. We can tailor the complete system to your institution: branding, portal roles, approval stages, required documents, reporting, and access policies. We first map your existing process, then agree on the implementation and rollout scope.",
    },
    {
        question: "Is student data exposed on-chain?",
        answer: "No full degree file or student profile is written to the blockchain. Documents and personal details stay in the application/storage layer; the chain records the verification hash and attestation reference. Those on-chain references are public and immutable, so a client deployment should continue to avoid putting identifying information in transaction data.",
    },
    {
        question: "How fast is verification?",
        answer: "The QR and degree-ID workflow is designed for near-instant verification, typically returning a result within seconds when the API and network are available. Exact response time depends on the connected services and network conditions.",
    },
    {
        question: "Can it integrate with an existing ERP or LMS?",
        answer: "Yes. We can plan an integration with your ERP, LMS, or student information system using its available APIs or an agreed data exchange. Identity matching, permissions, and data ownership are scoped with your team first.",
    },
    {
        question: "Why does the public demo use sample data instead of the live backend?",
        answer: "The public demo is deliberately isolated so visitors can explore every portal without exposing real student records, credentials, or live infrastructure. It uses sample IDs, hashes, statuses, and workflows; the complete FYP backend and blockchain flow can be shown in a scheduled walkthrough.",
    },
    {
        question: "Can you build and deploy a real project like CareerKey for us?",
        answer: "Yes. CareerKey is a working FYP system spanning the portals, backend APIs, document storage, and blockchain attestation flow. We can use that experience to scope and build a production-ready solution for your organization, including your workflows, security requirements, integrations, and deployment environment.",
    },
];

const SectionHeading = ({ eyebrow, title, description }) => (
    <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{title}</h2>
        {description && <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">{description}</p>}
    </div>
);

const DocumentationPage = () => {
    const [activeSection, setActiveSection] = useState("overview");
    const [mobileNavOpen, setMobileNavOpen] = useState(false);

    const handleSectionClick = (id) => {
        setActiveSection(id);
        setMobileNavOpen(false);
    };

    const sectionLinks = (className = "") => sections.map((section) => (
        <a
            key={section.id}
            href={`#${section.id}`}
            onClick={() => handleSectionClick(section.id)}
            aria-current={activeSection === section.id ? "location" : undefined}
            className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                activeSection === section.id
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
            } ${className}`}
        >
            {section.label}
        </a>
    ));

    return (
        <div className="min-h-screen bg-gradient-to-br from-white via-emerald-50/50 to-slate-50">
            <Navbar />
            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">

                <header className="mx-auto max-w-5xl py-10 sm:py-14">
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm">
                        <BookOpen size={15} aria-hidden="true" />
                        CareerKey platform guide
                    </div>
                    <h1 className="mt-5 max-w-4xl text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                        Understand the workflow, portals, and verification journey.
                    </h1>
                    <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
                        A practical guide for students, universities, HEC administrators, and employers exploring
                        {` ${siteConfig.projectName}`}. The complete FYP system includes its backend and blockchain
                        attestation workflow; this public showcase uses isolated sample data so visitors can safely
                        explore the portals without connecting to live records or infrastructure.
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                        <Link
                            to="/login#live-demo"
                            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                        >
                            Explore demo portals <ArrowRight size={17} aria-hidden="true" />
                        </Link>
                        <Link
                            to="/verifier-portal"
                            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-emerald-300 hover:text-emerald-800"
                        >
                            Open degree verification <ArrowUpRight size={16} aria-hidden="true" />
                        </Link>
                    </div>
                </header>

                <div className="grid gap-8 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10">
                    <div className="lg:hidden">
                        <button
                            type="button"
                            aria-expanded={mobileNavOpen}
                            aria-controls="docs-mobile-navigation"
                            onClick={() => setMobileNavOpen((open) => !open)}
                            className="flex min-h-11 w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-800 shadow-sm"
                        >
                            <span className="inline-flex items-center gap-2">
                                <Menu size={17} aria-hidden="true" />
                                On this page
                            </span>
                            {mobileNavOpen ? <X size={17} aria-hidden="true" /> : <ArrowDown size={17} aria-hidden="true" />}
                        </button>
                        {mobileNavOpen && (
                            <nav id="docs-mobile-navigation" aria-label="Documentation sections" className="mt-2 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                                {sectionLinks()}
                            </nav>
                        )}
                    </div>

                    <aside className="hidden lg:block">
                        <nav aria-label="Documentation sections" className="sticky top-6 rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-sm backdrop-blur">
                            <p className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                                Guide contents
                            </p>
                            {sectionLinks()}
                        </nav>
                    </aside>

                    <main className="min-w-0 space-y-8">
                        <section id="overview" className="scroll-mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                            <SectionHeading
                                eyebrow="01 · Overview"
                                title="A trusted path from attestation to verification"
                                description="CareerKey brings the degree request, institutional review, and credential lookup journeys into a single role-based interface."
                            />
                            <div className="grid gap-5 md:grid-cols-[1.05fr_0.95fr]">
                                <div className="rounded-2xl bg-slate-50 p-5">
                                    <h3 className="font-bold text-slate-900">The problem</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        Paper-heavy attestation can be slow to coordinate, difficult to track, and hard for employers to validate independently. Fake or altered credentials increase the need for a clear, auditable review process.
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
                                    <h3 className="font-bold text-slate-900">The approach</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-700">
                                        CareerKey connects role-specific request and approval portals with document storage, blockchain hash anchoring, QR generation, and a public verification workflow.
                                    </p>
                                </div>
                            </div>
                            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                {benefits.map(({ title, description, icon: Icon }) => (
                                    <article key={title} className="flex gap-3 rounded-2xl border border-slate-200 p-4">
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                                            {React.createElement(Icon, { size: 20, "aria-hidden": true })}
                                        </span>
                                        <div>
                                            <h3 className="font-bold text-slate-900">{title}</h3>
                                            <p className="mt-1 text-sm leading-5 text-slate-600">{description}</p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section id="architecture" className="scroll-mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                            <SectionHeading
                                eyebrow="02 · Architecture"
                                title="How a credential moves through the system"
                                description="The complete system connects document submission, institutional approvals, IPFS storage, blockchain hash anchoring, QR generation, and verifier lookup. This public showcase uses sample records instead of the live services."
                            />
                            <ol className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
                                {architectureSteps.map(({ title, description, icon: Icon }, index) => (
                                    <React.Fragment key={title}>
                                        <li className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                                            <div className="flex items-center justify-between">
                                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-800 shadow-sm">
                                                    {React.createElement(Icon, { size: 20, "aria-hidden": true })}
                                                </span>
                                                <span className="font-mono text-xs font-semibold text-slate-400">0{index + 1}</span>
                                            </div>
                                            <h3 className="mt-4 text-sm font-bold leading-5 text-slate-900">{title}</h3>
                                            <p className="mt-2 text-xs leading-5 text-slate-600">{description}</p>
                                        </li>
                                        {index < architectureSteps.length - 1 && (
                                            <span className="flex justify-center text-emerald-600" aria-hidden="true">
                                                <ArrowRight className="rotate-90 lg:rotate-0" size={18} />
                                            </span>
                                        )}
                                    </React.Fragment>
                                ))}
                            </ol>
                            <div className="mt-7">
                                <h3 className="text-lg font-bold text-slate-950">Technology stack</h3>
                                <p className="mt-1 text-sm leading-6 text-slate-600">
                                    The full FYP implementation combines the frontend with a working API backend, IPFS storage, and Ethereum attestation. The public showcase remains isolated from real records and live infrastructure.
                                </p>
                                <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                                    {techStack.map(({ name, tools, note, icon: Icon }) => (
                                        <article key={name} className="rounded-2xl border border-slate-200 bg-white p-4">
                                            <div className="flex items-center gap-2">
                                                {React.createElement(Icon, { size: 17, className: "text-emerald-700", "aria-hidden": true })}
                                                <h4 className="text-sm font-bold text-slate-900">{name}</h4>
                                            </div>
                                            <p className="mt-2 font-mono text-xs leading-5 text-slate-800">{tools}</p>
                                            <p className="mt-2 text-xs leading-5 text-slate-500">{note}</p>
                                        </article>
                                    ))}
                                </div>
                            </div>
                        </section>

                        <section id="workflow" className="scroll-mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                            <SectionHeading
                                eyebrow="03 · User portals"
                                title="End-to-end workflows by role"
                                description="Each role gets a focused portal. Use the demo selector to explore the matching sample experience; demo actions do not alter live records."
                            />
                            <div className="grid gap-4 xl:grid-cols-2">
                                {portals.map(({ title, route, icon: Icon, steps }) => (
                                    <article key={title} className="flex flex-col rounded-2xl border border-slate-200 p-5">
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                                                {React.createElement(Icon, { size: 21, "aria-hidden": true })}
                                            </span>
                                            <div>
                                                <h3 className="font-bold text-slate-950">{title}</h3>
                                                <p className="mt-0.5 font-mono text-xs text-slate-500">{route}</p>
                                            </div>
                                        </div>
                                        <ol className="mt-4 flex-1 space-y-2.5">
                                            {steps.map((step, index) => (
                                                <li key={step} className="flex gap-2.5 text-sm leading-5 text-slate-600">
                                                    <span className="font-mono text-xs font-semibold text-emerald-700">{String(index + 1).padStart(2, "0")}</span>
                                                    {step}
                                                </li>
                                            ))}
                                        </ol>
                                        <Link
                                            to="/login#live-demo"
                                            className="mt-5 inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
                                        >
                                            Try this portal in demo mode <ArrowRight size={15} aria-hidden="true" />
                                        </Link>
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section id="security" className="scroll-mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                            <SectionHeading
                                eyebrow="04 · Security & trust"
                                title="What verification can establish"
                                description="A QR code is an entry point to a lookup, not a security guarantee by itself. Trust comes from the record, review process, and integrity checks behind that lookup."
                            />
                            <div className="grid gap-3 md:grid-cols-2">
                                <article className="rounded-2xl border border-slate-200 p-5">
                                    <LockKeyhole className="text-emerald-700" size={21} aria-hidden="true" />
                                    <h3 className="mt-3 font-bold text-slate-900">Integrity references</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        When a degree document is submitted, its cryptographic hash acts as an integrity fingerprint. Later verification can compare that fingerprint with the approved attestation reference.
                                    </p>
                                </article>
                                <article className="rounded-2xl border border-slate-200 p-5">
                                    <Database className="text-emerald-700" size={21} aria-hidden="true" />
                                    <h3 className="mt-3 font-bold text-slate-900">Content-addressed storage</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        The document is stored off-chain in IPFS and addressed by its CID. A CID alone does not prove that a degree is authentic; university and HEC approvals remain part of the trust chain.
                                    </p>
                                </article>
                                <article className="rounded-2xl border border-slate-200 p-5">
                                    <Blocks className="text-emerald-700" size={21} aria-hidden="true" />
                                    <h3 className="mt-3 font-bold text-slate-900">Blockchain record</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        After institutional approval, the attestation workflow anchors the document hash and verification reference through the Ethereum smart-contract flow. The blockchain record helps detect later document changes.
                                    </p>
                                </article>
                                <article className="rounded-2xl border border-slate-200 p-5">
                                    <FileCheck2 className="text-emerald-700" size={21} aria-hidden="true" />
                                    <h3 className="mt-3 font-bold text-slate-900">QR / ID lookup</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        A QR or digital degree ID opens the verifier lookup. The service retrieves the attestation record and checks its blockchain reference rather than trusting a screenshot or QR image alone.
                                    </p>
                                </article>
                            </div>
                            <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                                <strong>Public-demo note:</strong> live APIs, production credentials, real student records, and blockchain infrastructure are intentionally not exposed through this showcase. The demo uses isolated sample data; request a private walkthrough to explore the complete system.
                            </div>
                        </section>

                        <section id="integration" className="scroll-mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                            <SectionHeading
                                eyebrow="05 · API & integration"
                                title="A high-level view for client teams"
                                description="The frontend groups calls behind service modules and an Axios client. Demo mode uses a separate mock adapter; normal sessions continue using the existing live API path."
                            />
                            <div className="grid gap-3 sm:grid-cols-2">
                                {apiModules.map(({ title, detail }) => (
                                    <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                                        <h3 className="font-bold text-slate-900">{title}</h3>
                                        <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
                                    </article>
                                ))}
                            </div>
                            <div className="mt-4 flex gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 text-sm leading-6 text-blue-950">
                                <ShieldCheck className="mt-0.5 shrink-0 text-blue-700" size={19} aria-hidden="true" />
                                <p>
                                    API base URLs, credentials, and server-side secrets should be managed by the deployment team. This guide intentionally omits environment values, keys, and private configuration.
                                </p>
                            </div>
                        </section>

                        <section id="deployment" className="scroll-mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                            <SectionHeading
                                eyebrow="06 · Deployment & FAQ"
                                title="Prepare a client deployment"
                                description="A production rollout should coordinate the frontend build with the approved backend, storage gateway, chain, access policy, and operational owners."
                            />
                            <div className="grid gap-3 sm:grid-cols-3">
                                {[
                                    ["1", "Agree the workflow", "Confirm roles, approval rules, required documents, and data-retention responsibilities."],
                                    ["2", "Connect environments", "Provision the backend, IPFS gateway, and blockchain settings in a secured environment, then verify the integrations in staging."],
                                    ["3", "Release and operate", "Deploy the built frontend with SPA route fallback, then monitor API, storage, and verification availability."],
                                ].map(([step, title, detail]) => (
                                    <article key={step} className="rounded-2xl bg-slate-50 p-4">
                                        <p className="font-mono text-xs font-bold text-emerald-700">STEP {step}</p>
                                        <h3 className="mt-2 font-bold text-slate-900">{title}</h3>
                                        <p className="mt-2 text-sm leading-5 text-slate-600">{detail}</p>
                                    </article>
                                ))}
                            </div>
                            <div className="mt-7 space-y-3">
                                {faqs.map(({ question, answer }) => (
                                    <details key={question} className="group rounded-2xl border border-slate-200 bg-white p-4 open:border-emerald-200 open:bg-emerald-50/30">
                                        <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-slate-900">
                                            <CircleHelp className="shrink-0 text-emerald-700" size={18} aria-hidden="true" />
                                            <span className="flex-1">{question}</span>
                                            <ArrowDown className="shrink-0 text-slate-400 transition-transform group-open:rotate-180" size={16} aria-hidden="true" />
                                        </summary>
                                        <p className="mt-3 pl-7 text-sm leading-6 text-slate-600">{answer}</p>
                                    </details>
                                ))}
                            </div>

                            <div className="mt-7 rounded-3xl bg-gradient-to-br from-slate-950 to-slate-800 p-6 text-white sm:p-8">
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">Let’s plan your rollout</p>
                                <h3 className="mt-2 text-2xl font-bold">Request a custom demo or contact the developer</h3>
                                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                                    Discuss university workflows, integration requirements, or a tailored demo with {siteConfig.leadDeveloper.name}.
                                </p>
                                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                                    <a
                                        href={siteConfig.leadDeveloper.portfolio}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
                                    >
                                        Contact developer <ArrowUpRight size={16} aria-hidden="true" />
                                    </a>
                                    <a
                                        href={siteConfig.leadDeveloper.whatsapp}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-600 px-4 py-3 text-sm font-semibold text-white transition hover:border-emerald-300 hover:text-emerald-200"
                                    >
                                        WhatsApp {siteConfig.leadDeveloper.phone}
                                    </a>
                                    <a
                                        href={`mailto:${siteConfig.leadDeveloper.email}`}
                                        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-600 px-4 py-3 text-sm font-semibold text-white transition hover:border-emerald-300 hover:text-emerald-200"
                                    >
                                        Email {siteConfig.leadDeveloper.email}
                                    </a>
                                </div>
                            </div>
                            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                                <span>Project team · {siteConfig.university}</span>
                                <Link to="/" className="font-semibold text-emerald-800 hover:text-emerald-900">Back to CareerKey home</Link>
                            </div>
                        </section>
                    </main>
                </div>

            </div>
            <Footer />
        </div>
    );
};

export default DocumentationPage;
