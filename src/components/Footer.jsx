import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BadgeCheck, BrainCircuit, QrCode } from "lucide-react";
import { BrandWordmark } from "./BrandLogo";
import { siteConfig } from "../config/siteConfig";

const trustBadges = [
    { label: "Blockchain secured", icon: BadgeCheck },
    { label: "AI powered", icon: BrainCircuit },
    { label: "Instant QR verify", icon: QrCode },
];

const quickLinks = [
    { label: "Home", to: "/" },
    { label: "Live Demo", to: "/#live-demo" },
    { label: "How It Works / Docs", to: "/docs#workflow" },
    { label: "Verify a Degree", to: "/verifier-portal" },
    { label: "Login", to: "/login" },
];

const Footer = () => {
    const developer = siteConfig.leadDeveloper;

    return (
        <footer className="w-full border-t border-slate-800/80 bg-[#060b14] text-slate-200">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-[1.15fr_0.7fr_1.15fr] lg:gap-12">
                    <section aria-labelledby="footer-brand">
                    <BrandWordmark variant="mono" className="h-12 w-48" />
                    <h2 id="footer-brand" className="sr-only">{siteConfig.projectName}</h2>
                    <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
                        {siteConfig.tagline}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                        {trustBadges.map(({ label, icon: Icon }) => (
                            <span
                                key={label}
                                className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200"
                            >
                                {React.createElement(Icon, { size: 14, className: "text-emerald-400", "aria-hidden": true })}
                                {label}
                            </span>
                        ))}
                    </div>
                    </section>

                    <nav aria-label="Footer quick links">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-white">Quick links</h2>
                    <ul className="mt-4 space-y-3">
                        {quickLinks.map(({ label, to }) => (
                            <li key={label}>
                                <Link
                                    to={to}
                                    className="text-sm text-slate-300 transition-colors hover:text-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    </nav>

                    <section aria-labelledby="footer-contact">
                    <h2 id="footer-contact" className="text-sm font-bold uppercase tracking-wider text-white">
                        Developer & contact
                    </h2>
                    <p className="mt-4 font-semibold text-white">{developer.name}</p>
                    <p className="mt-1 text-sm leading-5 text-slate-400">{developer.role}</p>
                    <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                        <a className="break-all text-emerald-300 hover:text-emerald-200" href={developer.portfolio} target="_blank" rel="noreferrer">
                            Portfolio <ArrowUpRight size={13} className="inline" aria-hidden="true" />
                        </a>
                        <a className="text-slate-300 hover:text-emerald-300" href={`mailto:${developer.email}`}>Email Shahis</a>
                        <a className="text-slate-300 hover:text-emerald-300" href={`tel:${developer.phone.replace(/\s/g, "")}`}>{developer.phone}</a>
                        <a className="text-slate-300 hover:text-emerald-300" href={developer.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
                        <a className="text-slate-300 hover:text-emerald-300" href={developer.github} target="_blank" rel="noreferrer">GitHub</a>
                        <a className="text-slate-300 hover:text-emerald-300" href={developer.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                    </div>
                    <div className="mt-5 border-t border-slate-800 pt-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">FYP team</p>
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                            {siteConfig.teamMembers.map((member) => (
                                <li key={member.name}>
                                    {member.link ? (
                                        <a href={member.link} target="_blank" rel="noreferrer" className="hover:text-emerald-300">
                                            {member.name}
                                        </a>
                                    ) : member.name}
                                    <span className="text-slate-500"> · {member.role}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-3 text-xs text-slate-500">{siteConfig.university}</p>
                    </div>
                    </section>
                </div>

                <div className="mt-10 border-t border-slate-800 pt-5">
                    <div className="flex flex-col gap-3 text-xs leading-5 text-slate-400 md:flex-row md:items-center md:justify-between">
                        <p>© {new Date().getFullYear()} {siteConfig.projectName}. All rights reserved.</p>
                        <p className="max-w-2xl">
                            Demo mode uses sample data for exploration only; it is not an official degree record or live attestation.
                        </p>
                        <a className="font-semibold text-slate-200 hover:text-emerald-300" href={developer.portfolio} target="_blank" rel="noreferrer">
                            Built by Shahis Khan <ArrowUpRight size={13} className="inline" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
