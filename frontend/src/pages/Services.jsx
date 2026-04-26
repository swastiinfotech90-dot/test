import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { SERVICES } from "@/data/content";

const Services = () => {
    return (
        <div data-testid="page-services">
            <section className="bg-onyx text-white">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 pt-20 md:pt-28 pb-16 md:pb-24">
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rust">
                        ⟶ Services / Products
                    </p>
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mt-5 leading-[0.95] max-w-4xl">
                        21 services. One material:<br />
                        <span className="text-rust">Ferrocement.</span>
                    </h1>
                    <p className="text-zinc-300 text-base md:text-lg mt-7 max-w-2xl leading-relaxed">
                        From inbuilt formwork for high-rise towers to disaster-resistant
                        rural housing — explore the full spectrum of services we deliver
                        as turnkey civil-engineering projects.
                    </p>
                </div>
            </section>

            {/* Services Bento */}
            <section className="bg-white">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-onyx/15">
                        {SERVICES.map((s) => (
                            <article
                                key={s.id}
                                data-testid={`service-${s.id}`}
                                className="group border-r border-b border-onyx/15 bg-white hover:bg-onyx hover:text-white transition-colors duration-300"
                            >
                                <div className="aspect-[16/10] overflow-hidden bg-concrete">
                                    <img
                                        src={s.image}
                                        alt={s.title}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="p-6 md:p-8 relative">
                                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-rust">
                                        {s.id} / Service
                                    </p>
                                    <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight mt-3">
                                        {s.title}
                                    </h3>
                                    <p className="text-sm text-zinc-600 group-hover:text-zinc-300 mt-3 leading-relaxed">
                                        {s.desc}
                                    </p>
                                    <ArrowUpRight
                                        size={18}
                                        className="absolute top-6 right-6 text-zinc-400 group-hover:text-rust transition-colors"
                                    />
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Highrise Inbuilt formwork callout */}
            <section className="bg-concrete border-y border-onyx/10 py-24 md:py-32">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-5">
                        <SectionHeader
                            overline="⟶ Highlight"
                            title="Inbuilt Ferrocement Structural Formwork."
                            description="A signature innovation: thin-section formwork for slabs, beams and columns — manufactured on a controlled machinery set-up and left permanently in the structure."
                        />
                    </div>
                    <div className="lg:col-span-7 lg:border-l lg:border-onyx/15 lg:pl-12">
                        <ul className="space-y-4 text-zinc-700">
                            {[
                                "Reinforcement of slabs, beams and columns incorporated within the formwork body.",
                                "Additional reinforcement provided where required.",
                                "Time saving of about 10–15%; cost saving of about 10%.",
                                "All inbuilt formwork is well-connected and monolithic — best earthquake and cyclone resistance with least damage.",
                                "Wire-mesh in formwork results in negligible repair requirement over the structure's life.",
                                "Resists fire up to 750 °C for 48 hours; temperature and duration can be increased.",
                            ].map((p, i) => (
                                <li key={i} className="flex gap-4 border-t border-onyx/15 pt-4">
                                    <span className="font-mono text-xs text-rust uppercase tracking-[0.2em] shrink-0">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="leading-relaxed">{p}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="py-24 md:py-32 bg-white">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 text-center">
                    <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter text-onyx leading-[0.95]">
                        Have a project in mind?
                    </h2>
                    <p className="text-zinc-600 max-w-2xl mx-auto mt-5 text-base md:text-lg">
                        Whether it's a 50-storey tower or a rural rainwater-harvesting tank,
                        send us the brief — we'll come back with a Ferrocement-engineered approach.
                    </p>
                    <Link
                        to="/enquiry"
                        data-testid="services-cta"
                        className="mt-10 bg-rust hover:bg-rust/90 text-white font-mono text-xs uppercase tracking-[0.2em] px-8 py-4 inline-flex items-center gap-3"
                    >
                        Open Enquiry Form →
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Services;
