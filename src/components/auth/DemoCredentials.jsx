import React, { useState } from "react";
import { ArrowUpRight, Copy, GraduationCap, Landmark, ShieldCheck, UserRound } from "lucide-react";
import { DEMO_ACCOUNTS } from "../../data/demoData";

const roleIcons = {
    Student: GraduationCap,
    University: Landmark,
    "HEC Admin": ShieldCheck,
    Verifier: UserRound,
};

const DemoCredentials = ({ onTryDemo }) => {
    const [copied, setCopied] = useState("");

    const copyValue = async (label, value) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(label);
            window.setTimeout(() => setCopied(""), 1600);
        } catch {
            setCopied("Copy unavailable");
            window.setTimeout(() => setCopied(""), 2200);
        }
    };

    return (
        <section aria-labelledby="demo-access-title" className="w-full">
            <div className="mb-5 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Explore CareerKey</p>
                <h2 id="demo-access-title" className="mt-2 text-2xl font-bold text-slate-900">Live demo access</h2>
                <p className="mt-2 text-sm text-slate-600">Use these sample-only accounts to explore each portal. No backend account is required.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {DEMO_ACCOUNTS.map((account) => {
                    const Icon = roleIcons[account.role];
                    return (
                        <article key={account.roleCode} className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
                            <div className="mb-3 flex items-center gap-3">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                                    <Icon size={20} aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                    <h3 className="font-semibold text-slate-900">{account.role}</h3>
                                    <p className="text-xs text-slate-500">Demo portal</p>
                                </div>
                            </div>
                            <p className="mb-4 min-h-10 text-xs leading-5 text-slate-600">{account.description}</p>
                            <div className="space-y-2">
                                <CredentialField label="Email" value={account.email} onCopy={() => copyValue(`${account.role} email`, account.email)} />
                                <CredentialField label="Password" value={account.password} onCopy={() => copyValue(`${account.role} password`, account.password)} />
                            </div>
                            {copied.startsWith(`${account.role} `) && (
                                <p role="status" className="mt-2 text-xs font-medium text-emerald-700">
                                    {copied.endsWith("Copy unavailable") ? copied : `${copied} copied`}
                                </p>
                            )}
                            <button
                                type="button"
                                onClick={() => onTryDemo(account)}
                                className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                            >
                                Try {account.role} demo <ArrowUpRight size={16} aria-hidden="true" />
                            </button>
                        </article>
                    );
                })}
            </div>
            <p className="mt-3 text-center text-xs text-slate-500">Demo credentials are simulated and do not authenticate with the live service.</p>
        </section>
    );
};

const CredentialField = ({ label, value, onCopy }) => (
    <div className="flex min-w-0 items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2">
        <div className="min-w-0">
            <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-500">{label}</span>
            <span className="block truncate text-xs text-slate-800">{value}</span>
        </div>
        <button
            type="button"
            onClick={onCopy}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-600 transition hover:bg-white hover:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-700"
            aria-label={`Copy ${label.toLowerCase()}`}
            title={`Copy ${label.toLowerCase()}`}
        >
            <Copy size={14} aria-hidden="true" />
        </button>
    </div>
);

export default DemoCredentials;
