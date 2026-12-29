import React, { useState } from "react";
import Sidebar from "../components/universityportal/Sidebar";
import Header from "../components/universityportal/Header";
import Dashboard from "../components/universityportal/Dashboard";
import Students from "../components/universityportal/Students";
import Attestations from "../components/universityportal/Attestations";
import DegreeIssuance from "../components/universityportal/DegreeIssuance";
import Verification from "../components/universityportal/Verification";
import Reports from "../components/universityportal/Reports";
import Settings from "../components/universityportal/Settings";
import DegreeRequestsView from "../components/universityportal/DegreeRequestsView";

const UniversityPortal = () => {
    const [activeTab, setActiveTab] = useState("dashboard");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const renderContent = () => {
        switch (activeTab) {
            case "dashboard": return <Dashboard />;
            case "students": return <Students />;
            case "attestations": return <Attestations />;
            case "degree-requests": return <DegreeRequestsView />;
            case "degree-issuance": return <DegreeIssuance />;
            case "verification": return <Verification />;
            case "reports": return <Reports />;
            case "settings": return <Settings />;
            default: return <Dashboard />;
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-50">
            {sidebarOpen && <button type="button" aria-label="Close menu overlay" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-50 bg-slate-950/40 lg:hidden" />}
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="flex min-w-0 flex-1 flex-col">
                <Header title={activeTab.replace("-", " ").toUpperCase()} universityName="University of Mianwali" onMenuClick={() => setSidebarOpen(true)} />

                <div className="relative flex-1 p-4 sm:p-6 lg:p-8">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default UniversityPortal;
