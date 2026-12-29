import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BrandLogo } from "../BrandLogo";
import { useAuth } from "../../contexts/AuthContext";
import { Menu, X } from "lucide-react";

const StudentNavbar = ({ activeSection, onNavigate }) => {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    const navigateTo = (section) => {
        onNavigate(section);
        setMenuOpen(false);
    };

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <nav className="relative flex items-center justify-between px-4 py-3 bg-white/90 backdrop-blur-md rounded-2xl shadow-md border border-emerald-100 sm:px-6 sm:py-4">
            <div className="flex items-center gap-3">
                <BrandLogo className="h-11 w-11 rounded-xl bg-white p-0.5 shadow-sm ring-1 ring-slate-200" />
                <div>
                    <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent leading-tight">CareerKey</h1>
                    <p className="text-[11px] text-gray-500 tracking-wide uppercase">Student Portal</p>
                </div>
            </div>
            <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-800 lg:hidden"
                aria-label={menuOpen ? "Close student portal menu" : "Open student portal menu"}
                aria-expanded={menuOpen}
            >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="hidden items-center gap-4 lg:flex">
                <button
                    onClick={() => navigateTo('dashboard')}
                    className={`whitespace-nowrap text-sm font-semibold transition-colors ${activeSection === 'dashboard' ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'}`}
                >
                    Dashboard
                </button>
                <button
                    onClick={() => navigateTo('degree-request')}
                    className={`whitespace-nowrap text-sm font-semibold transition-colors ${activeSection === 'degree-request' ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'}`}
                >
                    Degree Request
                </button>
                <button
                    onClick={() => navigateTo('jobs')}
                    className={`whitespace-nowrap text-sm font-semibold transition-colors ${activeSection === 'jobs' ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'}`}
                >
                    Job Recommendations
                </button>
                <button
                    onClick={() => navigateTo('documents')}
                    className={`whitespace-nowrap text-sm font-semibold transition-colors ${activeSection === 'documents' ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'}`}
                >
                    My Documents
                </button>
                <button
                    onClick={() => navigateTo('profile')}
                    className={`whitespace-nowrap text-sm font-semibold transition-colors ${activeSection === 'profile' ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'}`}
                >
                    Profile
                </button>
                <button
                    onClick={handleLogout}
                    className="ml-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 text-white text-sm font-bold shadow-md hover:shadow-lg hover:from-emerald-700 hover:to-green-700 transition-all duration-300 hover:scale-105 transform"
                >
                    Logout
                </button>
            </div>
            {menuOpen && (
                <div className="absolute left-0 right-0 top-full z-50 border-t border-slate-200 bg-white p-3 shadow-lg lg:hidden">
                    {[
                        ["dashboard", "Dashboard"],
                        ["degree-request", "Degree Request"],
                        ["jobs", "Job Recommendations"],
                        ["documents", "My Documents"],
                        ["profile", "Profile"],
                    ].map(([section, label]) => (
                        <button
                            key={section}
                            type="button"
                            onClick={() => navigateTo(section)}
                            className={`block w-full rounded-lg px-4 py-3 text-left text-sm font-semibold ${activeSection === section ? "bg-emerald-50 text-emerald-800" : "text-slate-700 hover:bg-slate-50"}`}
                        >
                            {label}
                        </button>
                    ))}
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="mt-2 w-full rounded-lg px-4 py-3 text-left text-sm font-semibold text-rose-700 hover:bg-rose-50"
                    >
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
};

export default StudentNavbar;
