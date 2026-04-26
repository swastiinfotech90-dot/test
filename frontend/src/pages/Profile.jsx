import SectionHeader from "@/components/SectionHeader";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/content";

const milestones = [
    { y: "1984", t: "First Ferrocement plates", d: "Shri J. A. Desai develops Ferrocement plates as alternatives to steel plates, primarily for water storage tanks." },
    { y: "1990s", t: "Ferrocement slabs, beams & columns", d: "Thin-section components for elevations, roofs, repairs, rehabilitation, retrofitting and waterproofing." },
    { y: "2000s", t: "Inbuilt Formwork system", d: "Ferrocement-plated R.C.C. with reinforcement built into permanent formwork." },
    { y: "Today", t: "Disaster-resilient applications", d: "Earthquake, fire, cyclone and flood-resistant systems plus rainwater harvesting." },
];

const Profile = () => {
    return (
        <div data-testid="page-profile">
            {/* Hero */}
            <section className="bg-onyx text-white">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 pt-20 md:pt-28 pb-16 md:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-7">
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rust">
                            ⟶ Profile
                        </p>
                        <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mt-5 leading-[0.95]">
                            Three decades<br />
                            of <span className="text-rust">Ferrocement</span> practice.
                        </h1>
                        <p className="text-zinc-300 text-base md:text-lg mt-7 max-w-2xl leading-relaxed">
                            JAD Ferrocements — operating as Aakanksha Enterprises — is led by
                            {" "}{COMPANY.founder}, a civil engineer who has been advancing
                            Ferrocement technology since 1984.
                        </p>
                    </div>
                    <div className="lg:col-span-5 lg:border-l border-white/15 lg:pl-10">
                        <div className="aspect-[4/5] bg-zinc-800 overflow-hidden">
                            <img
                                src="https://images.pexels.com/photos/7580763/pexels-photo-7580763.jpeg"
                                alt="Founder portrait"
                                className="w-full h-full object-cover grayscale"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Founder bio */}
            <section className="py-24 md:py-32 bg-white">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-5">
                        <SectionHeader
                            overline="⟶ Founder"
                            title="Shri J. A. Desai"
                            description="Civil engineer · Ferrocement researcher · International speaker."
                        />
                    </div>
                    <div className="lg:col-span-7 lg:border-l lg:border-onyx/10 lg:pl-12 space-y-6 text-zinc-700 leading-relaxed">
                        <p>
                            Shri J. A. Desai has been practising Ferrocement technology for
                            about 30 years. He developed Ferrocement plates in lieu of steel
                            plates around 1984, and has used these plates extensively for
                            water storage tank construction.
                        </p>
                        <p>
                            He went on to develop Ferrocement slabs, beams and columns —
                            thin-section products applied to elevations, roofs, repairs,
                            rehabilitation, retrofitting and in-situ waterproofing. He later
                            pioneered horizontal extension of buildings and Ferrocement-plated
                            R.C.C. structures with inbuilt formwork — where steel
                            reinforcement is incorporated mostly within the formwork itself,
                            and the formwork remains permanently within the structure.
                        </p>
                        <p>
                            He has read papers in national and international seminars,
                            workshops and symposia on Ferrocement works carried out by his
                            practice. He has developed numerous applications of Ferrocement
                            technology for earthquake resistance, disaster resistance, fire
                            resistance and rainwater harvesting.
                        </p>
                    </div>
                </div>
            </section>

            {/* Milestones */}
            <section className="bg-concrete border-y border-onyx/10 py-24 md:py-32">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12">
                    <SectionHeader
                        overline="⟶ Practice timeline"
                        title="A research-driven practice."
                    />

                    <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-l border-t border-onyx/15">
                        {milestones.map((m) => (
                            <div
                                key={m.y}
                                className="border-r border-b border-onyx/15 p-8 bg-white"
                            >
                                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-rust">
                                    {m.y}
                                </p>
                                <h3 className="font-display text-xl font-bold mt-3 tracking-tight">
                                    {m.t}
                                </h3>
                                <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
                                    {m.d}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Impact */}
            <section className="py-24 md:py-32 bg-white">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-10">
                    <div className="md:col-span-5">
                        <SectionHeader
                            overline="⟶ Impact"
                            title="Why this technology matters."
                        />
                    </div>
                    <div className="md:col-span-7 md:border-l md:border-onyx/10 md:pl-10">
                        <ul className="space-y-5 text-zinc-700">
                            {[
                                "Saves iron ore, minerals, water and power versus conventional structurals.",
                                "Saves human life and billions of dollars in property loss after earthquakes, cyclones, floods and fires.",
                                "Reduces corrosion costs and the frequency of mitigation works.",
                                "Reduces — and in many cases nullifies — long-term maintenance costs of structures.",
                            ].map((p, i) => (
                                <li key={i} className="flex gap-4 border-t border-onyx/10 pt-5">
                                    <span className="font-mono text-xs text-rust uppercase tracking-[0.2em]">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="leading-relaxed">{p}</span>
                                </li>
                            ))}
                        </ul>

                        <Link
                            to="/services"
                            className="mt-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-onyx hover:text-rust border-b border-onyx/30 hover:border-rust pb-1"
                        >
                            See all services <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Profile;
