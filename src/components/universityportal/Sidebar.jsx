import React from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { BrandWordmark } from "../BrandLogo";

const Sidebar = ({ activeTab, setActiveTab, isOpen, onClose }) => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const menuItems = [
        { id: "dashboard", icon: "📊", label: "Dashboard" },
        { id: "students", icon: "👥", label: "Students" },
        { id: "attestations", icon: "📝", label: "Attestations" },
        { id: "degree-requests", icon: "📜", label: "Degree Requests" },
        { id: "degree-issuance", icon: "🎓", label: "Degree Issuance" },
        { id: "verification", icon: "✅", label: "Verification" },
        { id: "reports", icon: "📄", label: "Reports" },
        { id: "settings", icon: "⚙️", label: "Settings" },
    ];

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <aside className={`fixed inset-y-0 left-0 z-[70] flex h-screen w-64 flex-col bg-slate-950 text-white shadow-xl transition-transform lg:sticky lg:top-0 lg:z-20 lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
            <div className="border-b border-emerald-700 bg-[#0c1429] p-6">
                <div className="flex items-center gap-3">
                    <div className="min-w-0">
                        <BrandWordmark variant="dark" className="h-12 w-44" />
                        <p className="text-xs text-emerald-300">University Portal</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="ml-auto rounded-lg p-2 text-white/80 hover:bg-white/10 lg:hidden"
                        aria-label="Close university menu"
                    >
                        <X size={20} />
                    </button>
                </div>
            </div>
            <nav className="p-4 space-y-2 flex-grow">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => { setActiveTab(item.id); onClose(); }}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === item.id
                            ? "bg-white text-emerald-900 font-semibold shadow-lg"
                            : "text-emerald-100 hover:bg-white/10"
                            }`}
                    >
                        <span className="text-xl">{item.icon}</span>
                        <span className="text-sm">{item.label}</span>
                    </button>
                ))}
            </nav>
            <div className="p-4 border-t border-emerald-700">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-200 hover:bg-red-500/20 transition-all font-semibold"
                >
                    <span className="text-xl">🚪</span>
                    <span className="text-sm">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
