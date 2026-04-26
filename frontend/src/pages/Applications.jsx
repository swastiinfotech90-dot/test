import { Link } from "react-router-dom";
import SectionHeader from "@/components/SectionHeader";
import { APPLICATIONS } from "@/data/content";

const Applications = () => {
    return (
        <div data-testid="page-applications">
            <section className="bg-onyx text-white">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 pt-20 md:pt-28 pb-16 md:pb-24">
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rust">
                        ⟶ Applications
                    </p>
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mt-5 leading-[0.95] max-w-4xl">
                        24 applications<br />
                        <span className="text-rust">across every site condition.</span>
                    </h1>
                    <p className="text-zinc-300 text-base md:text-lg mt-7 max-w-3xl leading-relaxed">
                        Ferrocement structures have an advantage over conventional materials
                        like R.C.C., steel, wood and plastic — durable, strong, water-proof
                        and cost-competitive. Components are manufactured on a machinery
                        set-up so quality is better assured and execution time at site is
                        reduced. Maintenance cost is almost negligible.
                    </p>
                </div>
            </section>

            {/* Applications grid */}
            <section className="bg-white py-16 md:py-24">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12">
                    <SectionHeader
                        overline="⟶ Use cases"
                        title="The full Ferrocement application stack."
                        description="Each domain represents a proven, in-service Ferrocement implementation we deliver under turnkey contracts."
                    />

                    <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-t border-onyx/15">
                        {APPLICATIONS.map((a) => (
                            <article
                                key={a.n}
                                data-testid={`application-${a.n}`}
                                className="group border-r border-b border-onyx/15 p-8 bg-white hover:bg-concrete transition-colors"
                            >
                                <div className="flex items-baseline gap-4">
                                    <span className="num-tag text-3xl md:text-4xl font-bold text-rust tracking-tighter">
                                        {a.n}
                                    </span>
                                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                                        Application
                                    </span>
                                </div>
                                <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight mt-4 text-onyx">
                                    {a.t}
                                </h3>
                                <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
                                    {a.d}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Forthcoming */}
            <section className="bg-onyx text-white py-24 md:py-32">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rust">
                            ⟶ Forthcoming
                        </p>
                        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tighter mt-5 leading-[0.95]">
                            Domains under preparation.
                        </h2>
                        <p className="text-zinc-400 mt-6 leading-relaxed">
                            Detailed write-ups are in preparation for the following Ferrocement
                            domains. Reach out for project-specific briefs.
                        </p>
                    </div>
                    <div className="lg:col-span-7 lg:border-l border-white/15 lg:pl-10">
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                            {[
                                "Marine",
                                "Irrigation",
                                "Transmission line towers",
                                "Mobile towers, watch towers",
                                "Bridges & jetty",
                                "Walkways",
                                "DG-set sound insulation enclosures",
                                "Effluent-treatment plant structures",
                                "Pile casings",
                                "Cold-room temperature insulation",
                                "Fire resistance",
                            ].map((t) => (
                                <li
                                    key={t}
                                    className="text-zinc-300 border-b border-white/10 py-3 font-mono text-sm uppercase tracking-[0.15em]"
                                >
                                    <span className="text-rust mr-3">+</span>
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="py-24 md:py-32 bg-concrete border-t border-onyx/10 text-center">
                <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter text-onyx leading-[0.95]">
                    Need a custom application?
                </h2>
                <Link
                    to="/enquiry"
                    data-testid="applications-cta"
                    className="mt-10 bg-onyx hover:bg-rust text-white font-mono text-xs uppercase tracking-[0.2em] px-8 py-4 inline-flex items-center gap-3 transition-colors"
                >
                    Submit your brief →
                </Link>
            </section>
        </div>
    );
};

export default Applications;
