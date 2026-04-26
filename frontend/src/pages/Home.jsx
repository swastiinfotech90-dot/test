import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Phone, Mail } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { COMPANY, SERVICES, COMPARISON, STATS, APPLICATIONS } from "@/data/content";

const Home = () => {
    return (
        <div data-testid="page-home">
            {/* HERO */}
            <section
                data-testid="hero-section"
                className="relative bg-onyx text-white overflow-hidden"
            >
                <div
                    className="absolute inset-0 opacity-30"
                    style={{
                        backgroundImage:
                            "url(https://images.pexels.com/photos/8773899/pexels-photo-8773899.jpeg)",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-onyx via-onyx/85 to-onyx/40" />
                <div className="relative max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 pt-24 md:pt-36 pb-24 md:pb-36">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
                        <div className="lg:col-span-8">
                            <p className="font-mono text-[11px] md:text-xs uppercase tracking-[0.3em] text-rust">
                                Aakanksha Enterprises · Mumbai · Est. 1984
                            </p>
                            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mt-6 leading-[0.95]">
                                Engineering<br />in <span className="text-rust">Ferrocement</span>,<br />since 1984.
                            </h1>
                            <p className="text-zinc-300 text-base md:text-lg mt-8 max-w-2xl leading-relaxed">
                                We are civil engineers practising Ferrocement technology for
                                over 30 years with international exposure. Innovative,
                                research-driven, and reliable — turnkey planning, design and
                                construction.
                            </p>
                            <div className="mt-10 flex flex-col sm:flex-row gap-3">
                                <Link
                                    to="/enquiry"
                                    data-testid="hero-cta-enquire"
                                    className="bg-rust hover:bg-rust/90 text-white font-mono text-xs uppercase tracking-[0.2em] px-7 py-4 inline-flex items-center gap-3"
                                >
                                    Start an Enquiry <ArrowRight size={16} />
                                </Link>
                                <Link
                                    to="/services"
                                    data-testid="hero-cta-services"
                                    className="border border-white/30 hover:border-white text-white font-mono text-xs uppercase tracking-[0.2em] px-7 py-4 inline-flex items-center gap-3"
                                >
                                    Explore Services <ArrowUpRight size={16} />
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-8">
                            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400">
                                Direct line
                            </p>
                            <a
                                href={`tel:${COMPANY.phoneRaw}`}
                                className="font-display text-3xl md:text-4xl font-bold text-white mt-2 block hover:text-rust transition-colors"
                            >
                                {COMPANY.phone}
                            </a>
                            <a
                                href={`mailto:${COMPANY.email}`}
                                className="text-zinc-400 hover:text-rust mt-2 block text-sm font-mono"
                            >
                                {COMPANY.email}
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* STATS */}
            <section data-testid="stats-section" className="border-b border-onyx/10 bg-white">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-2 md:grid-cols-4">
                    {STATS.map((s, i) => (
                        <div
                            key={s.k}
                            className={`py-10 md:py-14 ${i !== 0 ? "md:border-l border-onyx/10" : ""} ${i % 2 === 1 ? "border-l border-onyx/10 md:border-l" : ""}`}
                        >
                            <p className="num-tag text-4xl md:text-6xl font-bold text-onyx tracking-tighter">
                                {s.k}
                            </p>
                            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mt-3">
                                {s.v}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* INTRO */}
            <section className="py-24 md:py-32 bg-white">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-rust">
                            ⟶ The Material
                        </p>
                        <h2 className="font-display text-4xl md:text-6xl font-bold text-onyx tracking-tighter mt-4 leading-[0.95]">
                            A modern, thin-section material —
                            <span className="text-rust"> strong, durable, almost maintenance-free.</span>
                        </h2>
                    </div>
                    <div className="lg:col-span-7 lg:border-l lg:border-onyx/10 lg:pl-12">
                        <p className="text-zinc-700 text-base md:text-lg leading-relaxed">
                            Ferrocement is a thin-section composite of high-quality cement
                            matrix, admixtures, layers of wire mesh, light structural steel
                            and fibres — manufactured on a controlled machinery set-up. It is
                            crack-resistant, water-proof, fire-resistant, energy-absorbing
                            and disaster-resistant. It works as a primary material with R.C.C.,
                            with shuttering elimination, cost reduction and provision of
                            pre-stressing.
                        </p>
                        <p className="text-zinc-700 text-base md:text-lg leading-relaxed mt-5">
                            Our latest innovations include Ferrocement structural joists and
                            channels as alternatives to steel structurals, and inbuilt
                            Ferrocement plate shuttering — reducing both construction cost
                            and time.
                        </p>
                        <Link
                            to="/profile"
                            className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-onyx hover:text-rust border-b border-onyx/30 hover:border-rust pb-1"
                        >
                            Read founder's profile <ArrowUpRight size={14} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* SERVICES PREVIEW */}
            <section
                data-testid="services-preview"
                className="bg-concrete border-y border-onyx/10"
            >
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 py-24 md:py-32">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                        <SectionHeader
                            overline="⟶ Services"
                            title="What we engineer."
                            description="From high-rise inbuilt formwork to underground tanks, marine vessels and rural rainwater harvesting — Ferrocement applied across 21 service categories."
                        />
                        <Link
                            to="/services"
                            className="font-mono text-xs uppercase tracking-[0.22em] text-onyx hover:text-rust inline-flex items-center gap-2 shrink-0"
                        >
                            All services <ArrowRight size={14} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-onyx/15">
                        {SERVICES.slice(0, 9).map((s) => (
                            <Link
                                key={s.id}
                                to="/services"
                                data-testid={`service-card-${s.id}`}
                                className="group relative border-r border-b border-onyx/15 p-8 bg-white hover:bg-onyx hover:text-white transition-colors duration-300"
                            >
                                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-rust">
                                    {s.id} / Service
                                </p>
                                <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight mt-4">
                                    {s.title}
                                </h3>
                                <p className="text-sm text-zinc-600 group-hover:text-zinc-300 mt-3 leading-relaxed">
                                    {s.desc}
                                </p>
                                <ArrowUpRight
                                    size={18}
                                    className="absolute top-6 right-6 text-zinc-400 group-hover:text-rust transition-colors"
                                />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* COMPARISON */}
            <section data-testid="comparison-section" className="bg-white py-24 md:py-32">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12">
                    <SectionHeader
                        overline="⟶ Why Ferrocement"
                        title="Ferrocement scores over R.C.C. and Steel."
                        description="A side-by-side, structural-engineering view of why thin-section Ferrocement outperforms conventional construction across the metrics that matter."
                    />

                    <div className="mt-14 border border-onyx/15 overflow-x-auto">
                        <table className="w-full text-sm md:text-base border-collapse">
                            <thead className="bg-onyx text-white">
                                <tr>
                                    <th className="text-left font-mono text-[11px] uppercase tracking-[0.2em] p-4 border-r border-white/10">
                                        Parameter
                                    </th>
                                    <th className="text-left font-mono text-[11px] uppercase tracking-[0.2em] p-4 border-r border-white/10 text-rust">
                                        Ferrocement
                                    </th>
                                    <th className="text-left font-mono text-[11px] uppercase tracking-[0.2em] p-4 border-r border-white/10">
                                        R.C.C.
                                    </th>
                                    <th className="text-left font-mono text-[11px] uppercase tracking-[0.2em] p-4">
                                        Steel
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {COMPARISON.map((c, i) => (
                                    <tr
                                        key={c.feature}
                                        className={i % 2 === 0 ? "bg-white" : "bg-concrete/60"}
                                    >
                                        <td className="p-4 border-t border-onyx/10 border-r font-medium text-onyx">
                                            {c.feature}
                                        </td>
                                        <td className="p-4 border-t border-onyx/10 border-r text-rust font-semibold">
                                            {c.ferro}
                                        </td>
                                        <td className="p-4 border-t border-onyx/10 border-r text-zinc-700">
                                            {c.rcc}
                                        </td>
                                        <td className="p-4 border-t border-onyx/10 text-zinc-700">
                                            {c.steel}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* APPLICATION TICKER */}
            <section className="bg-onyx text-white py-6 overflow-hidden border-y border-onyx">
                <div className="flex marquee-track whitespace-nowrap gap-12">
                    {[...APPLICATIONS, ...APPLICATIONS].map((a, i) => (
                        <span
                            key={i}
                            className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-zinc-400"
                        >
                            <span className="text-rust mr-3">{a.n}</span>
                            {a.t}
                            <span className="mx-6 text-zinc-700">/</span>
                        </span>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="bg-concrete py-24 md:py-32 border-b border-onyx/10">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                    <div className="md:col-span-7">
                        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-rust">
                            ⟶ Begin a project
                        </p>
                        <h2 className="font-display text-4xl md:text-6xl font-bold text-onyx tracking-tighter mt-4 leading-[0.95]">
                            Tell us what you're building.<br />
                            We'll engineer the rest.
                        </h2>
                    </div>
                    <div className="md:col-span-5 md:border-l md:border-onyx/15 md:pl-10">
                        <div className="space-y-4">
                            <a
                                href={`tel:${COMPANY.phoneRaw}`}
                                className="flex items-center justify-between border border-onyx/20 p-5 hover:border-rust hover:bg-white transition-colors"
                                data-testid="cta-phone"
                            >
                                <div className="flex items-center gap-4">
                                    <Phone size={18} className="text-rust" />
                                    <div>
                                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                                            Call us
                                        </p>
                                        <p className="font-display text-lg font-bold text-onyx">
                                            {COMPANY.phone}
                                        </p>
                                    </div>
                                </div>
                                <ArrowUpRight size={18} className="text-zinc-400" />
                            </a>
                            <Link
                                to="/enquiry"
                                data-testid="cta-enquiry"
                                className="flex items-center justify-between bg-onyx hover:bg-rust text-white p-5 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <Mail size={18} className="text-white" />
                                    <div>
                                        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400">
                                            Send an enquiry
                                        </p>
                                        <p className="font-display text-lg font-bold text-white">
                                            Open the form →
                                        </p>
                                    </div>
                                </div>
                                <ArrowUpRight size={18} className="text-white" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
