import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowRight,
    BadgeCheck,
    Blocks,
    BrainCircuit,
    Building2,
    CheckCircle2,
    FileCheck2,
    GraduationCap,
    Landmark,
    QrCode,
    ScanLine,
    ShieldCheck,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DemoCredentials from "../components/auth/DemoCredentials";
import { useAuth } from "../contexts/AuthContext";

const workflowSteps = [
    {
        title: "Student submits",
        description: "The student sends a degree request and its supporting document for review.",
        icon: GraduationCap,
    },
    {
        title: "University reviews",
        description: "The institution verifies the record and forwards approved requests to HEC.",
        icon: Building2,
    },
    {
        title: "HEC attests",
        description: "Attestation, IPFS storage, blockchain anchoring, and QR steps complete the record.",
        icon: Landmark,
    },
    {
        title: "Employer verifies",
        description: "A verifier scans the QR or looks up the digital degree ID.",
        icon: ScanLine,
    },
];

const platformFeatures = [
    {
        title: "Institution-led approvals",
        description: "Student, university, and HEC portals provide clear hand-offs and request status.",
        icon: FileCheck2,
    },
    {
        title: "Blockchain integrity",
        description: "An attestation hash provides a durable reference for later credential checks.",
        icon: Blocks,
    },
    {
        title: "QR and ID verification",
        description: "Recruiters can open a public lookup from a QR code or a digital degree ID.",
        icon: QrCode,
    },
    {
        title: "Career recommendations",
        description: "Students can explore relevant career and job recommendations in their portal.",
        icon: BrainCircuit,
    },
];

const portalCards = [
    {
        name: "Student",
        description: "Submit requests, follow progress, and access degree records.",
        icon: GraduationCap,
        to: "/login#live-demo",
        action: "Explore student portal",
    },
    {
        name: "University",
        description: "Review student records and process attestation requests.",
        icon: Building2,
        to: "/login#live-demo",
        action: "Explore university portal",
    },
    {
        name: "HEC Admin",
        description: "Review approvals and complete attestation workflow steps.",
        icon: Landmark,
        to: "/login#live-demo",
        action: "Explore HEC portal",
    },
    {
        name: "Verifier",
        description: "Check a credential through the public QR or ID lookup.",
        icon: ScanLine,
        to: "/verifier-portal",
        action: "Open verification",
    },
];

const LandingPage = () => {
    const { loginDemo } = useAuth();
    const navigate = useNavigate();

    const tryDemo = (account) => {
        loginDemo(account.roleCode);
        navigate(account.destination);
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <Navbar />

            <main className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
                <section className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
                    <div className="max-w-2xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                            <ShieldCheck size={15} aria-hidden="true" />
                            Degree attestation, made easier to verify
                        </div>
                        <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem]">
                            Academic credentials, <span className="text-emerald-700">verified with confidence.</span>
                        </h1>
                        <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                            CareerKey connects student submissions, university and HEC review, and employer verification in one clear workflow.
                        </p>
                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                            <a
                                href="#live-demo"
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                            >
                                Explore Demo &amp; Portals <ArrowRight size={17} aria-hidden="true" />
                            </a>
                            <Link
                                to="/verifier-portal"
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-300 hover:bg-emerald-50/60 hover:text-emerald-800"
                            >
                                <QrCode size={17} aria-hidden="true" />
                                Verify a Degree
                            </Link>
                        </div>
                        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
                            <span className="inline-flex items-center gap-2">
                                <CheckCircle2 size={16} className="text-emerald-700" aria-hidden="true" />
                                Role-based review
                            </span>
                            <span className="inline-flex items-center gap-2">
                                <CheckCircle2 size={16} className="text-emerald-700" aria-hidden="true" />
                                Sample-only live demo
                            </span>
                        </div>
                    </div>

                    <aside className="relative mx-auto w-full max-w-xl" aria-label="Sample credential preview">
                        <div className="absolute -right-4 -top-4 h-28 w-28 rounded-3xl bg-emerald-100/70" aria-hidden="true" />
                        <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-3xl bg-slate-200/70" aria-hidden="true" />
                        <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 sm:p-7">
                            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                                        <GraduationCap size={23} aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-900">Credential preview</p>
                                        <p className="mt-0.5 text-xs text-slate-500">CareerKey verification record</p>
                                    </div>
                                </div>
                                <span className="shrink-0 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-800">
                                    Sample
                                </span>
                            </div>

                            <div className="py-5">
                                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Degree holder</p>
                                <h2 className="mt-1 text-xl font-bold text-slate-950">Muhammad Saqib</h2>
                                <p className="mt-1 text-sm text-slate-600">BS Software Engineering</p>
                                <p className="mt-1 text-sm text-slate-500">University of Mianwali</p>
                            </div>

                            <div className="grid gap-3 rounded-2xl bg-slate-50 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                                <div className="min-w-0">
                                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Digital degree ID</p>
                                    <p className="mt-1 break-all font-mono text-sm font-semibold text-slate-800">CK-DEMO-2023-026</p>
                                </div>
                                <div className="inline-flex items-center gap-1.5 justify-self-start rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-800 sm:justify-self-end">
                                    <BadgeCheck size={15} aria-hidden="true" />
                                    Demo verified
                                </div>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                                <span className="inline-flex items-center gap-1.5">
                                    <Blocks size={14} className="text-emerald-700" aria-hidden="true" />
                                    Blockchain reference
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1.5">
                                    <QrCode size={14} className="text-emerald-700" aria-hidden="true" />
                                    QR lookup
                                </span>
                            </div>
                        </div>
                    </aside>
                </section>

                <section id="live-demo" className="scroll-mt-28 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-8">
                    <DemoCredentials onTryDemo={tryDemo} />
                </section>

                <section id="how-it-works" className="scroll-mt-28 py-16 sm:py-20">
                    <SectionHeading
                        eyebrow="A clear path from request to verification"
                        title="How CareerKey works"
                        description="Each team handles its part of the attestation process, with a clear hand-off to the next reviewer."
                    />
                    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                        {workflowSteps.map(({ title, description, icon: Icon }, index) => (
                            <article key={title} className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                                <div className="flex items-center justify-between">
                                    <IconBadge icon={Icon} />
                                    <span className="font-mono text-xs font-semibold text-slate-400">0{index + 1}</span>
                                </div>
                                <h3 className="mt-5 text-base font-semibold text-slate-900">{title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="features" className="scroll-mt-28 border-t border-slate-200 py-16 sm:py-20">
                    <SectionHeading
                        eyebrow="Built around trust and clarity"
                        title="A practical credential workflow"
                        description="Purpose-built tools make it easier for institutions to review records and for employers to check them."
                    />
                    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                        {platformFeatures.map(({ title, description, icon: Icon }) => (
                            <article key={title} className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                                <IconBadge icon={Icon} />
                                <h3 className="mt-5 text-base font-semibold text-slate-900">{title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
                            </article>
                        ))}
                    </div>

                    <div className="mt-14">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Explore by role</p>
                                <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">One platform, four portals</h3>
                            </div>
                            <p className="max-w-xl text-sm leading-relaxed text-slate-600">
                                Use the sample accounts to explore portal screens. Demo activity stays separate from live records.
                            </p>
                        </div>
                        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {portalCards.map(({ name, description, icon: Icon, to, action }) => (
                                <article key={name} className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                                    <IconBadge icon={Icon} />
                                    <h4 className="mt-5 text-base font-semibold text-slate-900">{name}</h4>
                                    <p className="mt-2 min-h-10 text-sm leading-relaxed text-slate-600">{description}</p>
                                    <Link to={to} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-900">
                                        {action} <ArrowRight size={15} aria-hidden="true" />
                                    </Link>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-8 sm:py-12">
                    <div className="mx-auto max-w-5xl rounded-2xl border border-slate-800 bg-slate-900 p-6 text-white shadow-lg shadow-slate-900/10 sm:p-10">
                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                            <div className="max-w-2xl">
                                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">CareerKey FYP demonstration</p>
                                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Explore the demo. Plan your next step.</h2>
                                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                                    Try the sample portals, then talk with the team about a workflow tailored to your institution.
                                </p>
                            </div>
                            <div className="flex shrink-0 flex-col gap-3 sm:w-auto">
                                <a href="#live-demo" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400">
                                    Explore portals <ArrowRight size={16} aria-hidden="true" />
                                </a>
                                <Link to="/docs" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-600 px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-white/5">
                                    Read the platform guide
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

const SectionHeading = ({ eyebrow, title, description }) => (
    <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{title}</h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{description}</p>
    </div>
);

const IconBadge = ({ icon }) => (
    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
        {React.createElement(icon, { size: 21, "aria-hidden": true })}
    </span>
);

export default LandingPage;
