import React from "react";
import { useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

const Navbar = ({ admin, onMenuClick }) => {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <nav className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-slate-900 px-4 py-4 text-white shadow-lg sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
                <button type="button" onClick={onMenuClick} className="rounded-lg bg-white/10 p-2 lg:hidden" aria-label="Open HEC menu">
                    <Menu size={20} />
                </button>
                <div className="hidden w-10 h-10 bg-white/20 rounded-lg items-center justify-center text-white font-extrabold text-2xl sm:flex">
                    HEC
                </div>
                <h1 className="font-bold text-base tracking-tight sm:text-2xl">HEC Admin<span className="hidden sm:inline"> Panel</span></h1>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
                <span className="hidden font-semibold sm:inline">{admin?.name || "Admin"}</span>
                <button
                    onClick={handleLogout}
                    className="bg-white hover:bg-gray-100 px-4 py-1 text-emerald-900 font-bold rounded-xl shadow-md transition"
                >
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
