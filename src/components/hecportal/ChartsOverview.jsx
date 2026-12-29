import React from "react";

const requestStats = [
    { label: "HEC verified", value: 68, count: "1,284", color: "bg-emerald-600" },
    { label: "Pending review", value: 22, count: "416", color: "bg-amber-500" },
    { label: "Returned", value: 10, count: "189", color: "bg-rose-500" },
];

const monthlyStats = [
    { month: "Jun", value: 34 },
    { month: "Jul", value: 48 },
    { month: "Aug", value: 42 },
    { month: "Sep", value: 64 },
    { month: "Oct", value: 72 },
    { month: "Nov", value: 88 },
];

const ChartsOverview = () => (
    <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-2">
                <div>
                    <h3 className="font-bold text-slate-900">Attestation outcomes</h3>
                    <p className="mt-1 text-xs text-slate-500">Sample request distribution</p>
                </div>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">Demo analytics</span>
            </div>
            <div className="space-y-5">
                {requestStats.map((item) => (
                    <div key={item.label}>
                        <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                            <span className="font-medium text-slate-700">{item.label}</span>
                            <span className="font-semibold tabular-nums text-slate-900">{item.count}</span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                            <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.value}%` }} />
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                {requestStats.map((item) => (
                    <span key={item.label} className="inline-flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                        {item.label}
                    </span>
                ))}
            </div>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex items-start justify-between gap-2">
                <div>
                    <h3 className="font-bold text-slate-900">Monthly blockchain anchors</h3>
                    <p className="mt-1 text-xs text-slate-500">Successful attestations on Sepolia testnet</p>
                </div>
                <span className="text-xs font-semibold text-emerald-800">Last 6 months</span>
            </div>
            <div className="flex h-40 items-end justify-around gap-3 border-b border-slate-200 px-2">
                {monthlyStats.map((item) => (
                    <div key={item.month} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                        <span className="text-[10px] font-semibold tabular-nums text-slate-600">{item.value}</span>
                        <div
                            className="w-full max-w-10 rounded-t-lg bg-gradient-to-t from-emerald-700 to-teal-500 transition-[height] duration-300"
                            style={{ height: `${item.value}%` }}
                            role="img"
                            aria-label={`${item.value} attestations in ${item.month}`}
                        />
                        <span className="text-[10px] text-slate-500">{item.month}</span>
                    </div>
                ))}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <span className="text-xs text-slate-600">Total anchored documents</span>
                <span className="font-mono text-sm font-semibold text-slate-900">1,926</span>
            </div>
        </section>
    </div>
);

export default ChartsOverview;
