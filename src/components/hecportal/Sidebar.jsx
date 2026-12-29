import React from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { BrandWordmark } from "../BrandLogo";

const menus = [
    { id: "dashboard", icon: "🏠", label: "Dashboard" },
    { id: "pending", icon: "🕒", label: "Request Status" },
    { id: "verified", icon: "✅", label: "Verified Requests" },
    { id: "logs", icon: "🗒️", label: "Audit Logs" },
    { id: "charts", icon: "📊", label: "Analytics" },
    { id: "register", icon: "🏫", label: "Register University" },
];

const Sidebar = ({ activeTab, setActiveTab, isOpen, onClose }) => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <aside className={`fixed inset-y-0 left-0 z-[70] flex h-screen w-72 flex-col bg-slate-950 text-white shadow-2xl transition-transform lg:sticky lg:top-0 lg:z-20 lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
            <div className="flex items-center gap-3 bg-[#0c1429] p-6 pb-3">
                <div className="min-w-0">
                    <BrandWordmark variant="dark" className="h-12 w-48" />
                    <p className="text-xs text-emerald-300">HEC Portal</p>
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    className="ml-auto rounded-lg p-2 text-white/80 hover:bg-white/10 lg:hidden"
                    aria-label="Close HEC menu"
                >
                    <X size={20} />
                </button>
            </div>
            <nav className="px-4 py-6 space-y-2 flex-1">
                {menus.map(menu => (
                    <button
                        key={menu.id}
                        onClick={() => { setActiveTab(menu.id); onClose(); }}
                        className={`w-full flex items-center gap-3 px-5 py-3 rounded-xl transition ${activeTab === menu.id ? "bg-white text-emerald-900 font-bold shadow-xl scale-105" : "text-emerald-100 hover:bg-emerald-700 hover:shadow"
                            }`}
                    >
                        <span className="text-2xl">{menu.icon}</span>
                        <span className="text-lg">{menu.label}</span>
                    </button>
                ))}
            </nav>
            <div className="p-4 border-t border-emerald-700">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-5 py-3 rounded-xl text-red-200 hover:bg-red-500/20 transition-all font-bold shadow-sm"
                >
                    <span className="text-2xl">🚪</span>
                    <span className="text-lg">Logout</span>
                </button>
            </div>
            <div className="text-xs text-emerald-300 px-8 py-4">
                &copy; 2025 CareerKey Blockchain Verified
            </div>
        </aside>
    );
};

export default Sidebar;
