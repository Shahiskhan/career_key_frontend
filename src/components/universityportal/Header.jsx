import React from "react";
import { Menu } from "lucide-react";

const Header = ({ title, universityName, onMenuClick }) => (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b bg-white px-4 py-4 shadow-sm sm:px-6 lg:px-8">
        <div>
            <div className="flex items-center gap-3">
                <button type="button" onClick={onMenuClick} className="rounded-lg bg-slate-100 p-2 text-slate-800 lg:hidden" aria-label="Open university menu">
                    <Menu size={20} />
                </button>
                <div>
                    <h1 className="text-lg font-bold text-gray-900 sm:text-2xl">{title}</h1>
                    <p className="text-xs text-gray-500 sm:text-sm">{universityName}</p>
                </div>
            </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                🔔
            </button>
            <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center font-semibold">
                    A
                </div>
                <div className="hidden sm:block">
                    <p className="text-sm font-semibold text-gray-800">Admin</p>
                    <p className="text-xs text-gray-500">Registrar</p>
                </div>
            </div>
        </div>
    </header>
);

export default Header;
