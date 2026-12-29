import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BrandWordmark } from "./BrandLogo";
import { useAuth } from "../contexts/AuthContext";
import { LogOut, LayoutDashboard } from "lucide-react";

const publicLinks = [
    { label: "Home", to: "/" },
    { label: "Docs", to: "/docs" },
    { label: "Live Demo", to: "/#live-demo", featured: true },
    { label: "Features", to: "/#features" },
    { label: "Verify Degree", to: "/verifier-portal" },
];

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const { user, isAuthenticated, logout } = useAuth();

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    const handleLogout = async () => {
        await logout();
        closeMobileMenu();
        navigate("/");
    };

    const getPortalLink = () => {
        if (!user || !user.roles) return "/login";
        const roles = user.roles;

        if (roles.includes("ROLE_HEC") || roles.includes("HEC")) return "/hec-portal";
        if (roles.includes("ROLE_UNIVERSITY") || roles.includes("UNIVERSITY")) return "/university-portal";
        if (roles.includes("ROLE_STUDENT") || roles.includes("STUDENT")) return "/student-portal";
        if (roles.includes("ROLE_VERIFIER") || roles.includes("VERIFIER")) return "/verifier-portal";

        return "/login";
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95 dark:shadow-black/20">
            <nav
                aria-label="Main navigation"
                className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4 lg:px-8"
            >
                <Link
                    to="/"
                    className="flex shrink-0 items-center"
                    onClick={closeMobileMenu}
                    aria-label="CareerKey home"
                >
                    <BrandWordmark variant="adaptive" className="h-10 w-32 sm:h-12 sm:w-40" />
                </Link>

                <div className="hidden min-w-0 items-center gap-3 lg:flex xl:gap-4">
                    <div className="flex items-center gap-1 rounded-2xl border border-slate-200 bg-slate-50/80 p-1 dark:border-slate-700 dark:bg-slate-900/80">
                        {publicLinks.map(({ label, to, featured }) => (
                            <Link
                                key={label}
                                to={to}
                                className={`whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                                    featured
                                        ? "bg-white text-emerald-700 shadow-sm hover:text-emerald-800 dark:bg-slate-800 dark:text-emerald-300 dark:hover:text-emerald-200"
                                        : "text-slate-700 hover:bg-white hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-emerald-300"
                                }`}
                            >
                                {label}
                            </Link>
                        ))}
                    </div>

                    {isAuthenticated ? (
                        <div className="flex shrink-0 items-center gap-2">
                            <Link
                                to={getPortalLink()}
                                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm font-bold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200 dark:hover:bg-emerald-900/70"
                            >
                                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                                My Portal
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm font-bold text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/70 dark:text-rose-200 dark:hover:bg-rose-900/70"
                            >
                                <LogOut className="h-4 w-4" aria-hidden="true" />
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-emerald-900/15 transition-all hover:-translate-y-0.5 hover:from-emerald-700 hover:to-green-700 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                        >
                            LOGIN / PORTALS
                        </Link>
                    )}
                </div>

                <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen((open) => !open)}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                    aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isMobileMenuOpen}
                >
                    <svg
                        className={`h-5 w-5 transition-transform duration-300 ${isMobileMenuOpen ? "rotate-90" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        {isMobileMenuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </nav>

            <div
                aria-hidden={!isMobileMenuOpen}
                inert={!isMobileMenuOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 lg:hidden ${isMobileMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
                <nav aria-label="Mobile navigation" className="mx-auto w-full max-w-7xl overflow-hidden border-t border-slate-200/80 px-4 sm:px-6 lg:px-8 dark:border-slate-800">
                    <div className="space-y-1 py-3">
                        {publicLinks.map(({ label, to, featured }) => (
                            <Link
                                key={label}
                                to={to}
                                onClick={closeMobileMenu}
                                className={`block whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                                    featured
                                        ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200"
                                        : "text-slate-700 hover:bg-slate-50 hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-emerald-300"
                                }`}
                            >
                                {label}
                            </Link>
                        ))}
                        {isAuthenticated ? (
                            <>
                                <Link
                                    to={getPortalLink()}
                                    onClick={closeMobileMenu}
                                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-50 dark:text-emerald-200 dark:hover:bg-slate-900"
                                >
                                    <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                                    My Portal
                                </Link>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-rose-700 hover:bg-rose-50 dark:text-rose-200 dark:hover:bg-slate-900"
                                >
                                    <LogOut className="h-4 w-4" aria-hidden="true" />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/login"
                                onClick={closeMobileMenu}
                                className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:from-emerald-700 hover:to-green-700"
                            >
                                LOGIN / PORTALS
                            </Link>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
