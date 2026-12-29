import React, { useState } from "react";
import Navbar from "../components/hecportal/Navbar";
import Sidebar from "../components/hecportal/Sidebar";
import Dashboard from "../components/hecportal/Dashboard";
import RequestStatus from "../components/hecportal/RequestStatus";
import VerifiedRequests from "../components/hecportal/VerifiedRequests";
import AuditLogs from "../components/hecportal/AuditLogs";
import ChartsOverview from "../components/hecportal/ChartsOverview";
import UniversityRegistration from "../components/hecportal/UniversityRegistration";

const admin = { name: "HEC Admin" };

const HecPortalPage = () => {
    const [activeTab, setActiveTab] = useState("dashboard");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-slate-50">
            {sidebarOpen && <button type="button" aria-label="Close menu overlay" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-50 bg-slate-950/40 lg:hidden" />}
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="flex min-w-0 flex-1 flex-col">
                <Navbar admin={admin} onMenuClick={() => setSidebarOpen(true)} />

                <div className="flex flex-1 flex-col">
                    <main className="flex-1 p-4 sm:p-6 lg:p-8">
                        {activeTab === "dashboard" && <Dashboard />}
                        {activeTab === "pending" && <RequestStatus />}
                        {activeTab === "verified" && <VerifiedRequests />}
                        {activeTab === "logs" && <AuditLogs />}
                        {activeTab === "charts" && <ChartsOverview />}
                        {activeTab === "register" && <UniversityRegistration />}
                    </main>
                    <footer className="py-5 bg-white text-center text-sm text-emerald-700 shadow-md mt-auto">
                        © 2025 CareerKey • Blockchain Verified Attestations
                    </footer>
                </div>
            </div>
        </div>
    );
};

export default HecPortalPage;
