import React from "react";
import { FlaskConical } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { DEMO_ACCOUNTS } from "../../data/demoData";

const DemoModeBanner = () => {
    const { isDemoMode, user, switchDemoRole } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const portalRoute = DEMO_ACCOUNTS.some((account) => account.destination === location.pathname)
        || location.pathname === "/hec/register-university";

    if (!isDemoMode || !portalRoute) return null;

    const changePortal = (event) => {
        const account = DEMO_ACCOUNTS.find((item) => item.roleCode === event.target.value);
        if (!account || account.roleCode === user?.roles?.[0]) return;
        switchDemoRole(account.roleCode);
        window.setTimeout(() => navigate(account.destination), 0);
    };

    return (
        <div className="flex min-h-12 flex-wrap items-center justify-between gap-2 border-b border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-950 sm:px-6">
            <p className="flex items-center gap-2 font-medium">
                <FlaskConical size={16} aria-hidden="true" />
                <span><strong>Demo Mode</strong> <span className="font-normal text-amber-800">— Sample Data only</span></span>
            </p>
            <label className="flex items-center gap-2 text-xs font-semibold text-amber-950">
                Switch portal
                <select
                    value={user?.roles?.[0] || ""}
                    onChange={changePortal}
                    className="min-h-9 rounded-lg border border-amber-300 bg-white px-2 text-xs text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-amber-700"
                    aria-label="Switch demo portal"
                >
                    {DEMO_ACCOUNTS.map((account) => (
                        <option key={account.roleCode} value={account.roleCode}>{account.role}</option>
                    ))}
                </select>
            </label>
        </div>
    );
};

export default DemoModeBanner;
