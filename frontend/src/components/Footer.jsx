import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { COMPANY, NAV_LINKS, SERVICES } from "@/data/content";

const Footer = () => {
    return (
        <footer data-testid="site-footer" className="bg-onyx text-zinc-300">
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                    {/* Brand */}
                    <div className="md:col-span-5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-rust">
                            Aakanksha Enterprises
                        </p>
                        <h3 className="font-display text-3xl md:text-4xl font-bold text-white mt-3 tracking-tighter">
                            JAD<span className="text-rust">.</span> Ferrocements
                        </h3>
                        <p className="text-zinc-400 text-sm mt-4 max-w-md leading-relaxed">
                            {COMPANY.tagline} Reliable, responsible and credit-worthy
                            organisation carrying out turnkey projects — planning, design and
                            construction.
                        </p>

                        <div className="mt-8 space-y-3 text-sm">
                            <div className="flex items-start gap-3">
                                <MapPin size={16} className="text-rust mt-0.5 shrink-0" />
                                <span className="text-zinc-400">{COMPANY.address}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone size={16} className="text-rust shrink-0" />
                                <a
                                    href={`tel:${COMPANY.phoneRaw}`}
                                    data-testid="footer-phone"
                                    className="text-zinc-300 hover:text-rust"
                                >
                                    {COMPANY.phone}
                                </a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail size={16} className="text-rust shrink-0" />
                                <a
                                    href={`mailto:${COMPANY.email}`}
                                    data-testid="footer-email"
                                    className="text-zinc-300 hover:text-rust"
                                >
                                    {COMPANY.email}
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Navigate */}
                    <div className="md:col-span-3">
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                            Navigate
                        </p>
                        <ul className="mt-4 space-y-2 text-sm">
                            {NAV_LINKS.map((l) => (
                                <li key={l.to}>
                                    <Link
                                        to={l.to}
                                        data-testid={`footer-link-${l.label.toLowerCase()}`}
                                        className="text-zinc-400 hover:text-rust transition-colors"
                                    >
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="md:col-span-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                            Selected Services
                        </p>
                        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                            {SERVICES.slice(0, 12).map((s) => (
                                <li key={s.id}>
                                    <Link
                                        to="/services"
                                        className="text-zinc-400 hover:text-rust transition-colors"
                                    >
                                        {s.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-zinc-800 mt-16 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                        © {new Date().getFullYear()} JAD Ferrocements · {COMPANY.legal}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                        Original photography from JAD Ferrocements · Mumbai · India
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
