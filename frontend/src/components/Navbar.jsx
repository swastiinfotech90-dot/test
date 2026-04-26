import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, COMPANY } from "@/data/content";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            data-testid="site-navbar"
            className={`sticky top-0 z-50 bg-white border-b border-onyx/10 ${scrolled ? "shadow-[0_1px_0_0_rgba(0,0,0,0.06)]" : ""}`}
        >
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12">
                <div className="flex items-center justify-between h-16 md:h-20">
                    <Link to="/" data-testid="logo-link" className="flex items-baseline gap-2 group">
                        <span className="font-display text-xl md:text-2xl font-bold tracking-tighter text-onyx">
                            JAD<span className="text-rust">.</span>
                        </span>
                        <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-zinc-500 hidden sm:inline">
                            Ferrocements
                        </span>
                    </Link>

                    <nav className="hidden lg:flex items-center gap-1">
                        {NAV_LINKS.map((l) => (
                            <NavLink
                                key={l.to}
                                to={l.to}
                                end={l.to === "/"}
                                data-testid={`nav-link-${l.label.toLowerCase()}`}
                                className={({ isActive }) =>
                                    `font-mono text-xs uppercase tracking-[0.18em] px-4 py-2 transition-colors ${
                                        isActive
                                            ? "text-rust"
                                            : "text-zinc-700 hover:text-onyx"
                                    }`
                                }
                            >
                                {l.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="hidden md:flex items-center gap-3">
                        <a
                            href={`tel:${COMPANY.phoneRaw}`}
                            data-testid="navbar-phone"
                            className="font-mono text-xs uppercase tracking-[0.15em] text-zinc-700 hover:text-rust"
                        >
                            {COMPANY.phone}
                        </a>
                        <Link
                            to="/enquiry"
                            data-testid="navbar-cta"
                            className="bg-rust hover:bg-rust/90 text-white font-mono text-xs uppercase tracking-[0.18em] px-5 py-3 transition-colors"
                        >
                            Get Quote →
                        </Link>
                    </div>

                    <button
                        onClick={() => setOpen(!open)}
                        data-testid="mobile-menu-toggle"
                        className="lg:hidden p-2 text-onyx"
                        aria-label="Toggle menu"
                    >
                        {open ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {open && (
                <div className="lg:hidden border-t border-onyx/10 bg-white" data-testid="mobile-menu">
                    <div className="max-w-[1400px] mx-auto px-4 py-6 flex flex-col">
                        {NAV_LINKS.map((l) => (
                            <NavLink
                                key={l.to}
                                to={l.to}
                                end={l.to === "/"}
                                onClick={() => setOpen(false)}
                                data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                                className={({ isActive }) =>
                                    `font-mono text-sm uppercase tracking-[0.18em] py-3 border-b border-zinc-100 ${
                                        isActive ? "text-rust" : "text-zinc-800"
                                    }`
                                }
                            >
                                {l.label}
                            </NavLink>
                        ))}
                        <Link
                            to="/enquiry"
                            onClick={() => setOpen(false)}
                            data-testid="mobile-cta"
                            className="bg-rust text-white font-mono text-xs uppercase tracking-[0.18em] px-5 py-3 mt-6 text-center"
                        >
                            Get Quote →
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
