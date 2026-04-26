import { Phone, Mail, MapPin, Printer } from "lucide-react";
import { COMPANY } from "@/data/content";

const Contact = () => {
    return (
        <div data-testid="page-contact">
            <section className="bg-onyx text-white">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 pt-20 md:pt-28 pb-16 md:pb-24">
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rust">
                        ⟶ Contact
                    </p>
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mt-5 leading-[0.95]">
                        Visit, call or write.
                    </h1>
                    <p className="text-zinc-300 text-base md:text-lg mt-7 max-w-2xl leading-relaxed">
                        Our office and works are based in Chembur, Mumbai. We respond to
                        every enquiry personally.
                    </p>
                </div>
            </section>

            <section className="bg-white py-16 md:py-24 border-b border-onyx/10">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-5 space-y-1">
                        <ContactCard
                            icon={<MapPin size={18} className="text-rust" />}
                            label="Address"
                            primary={COMPANY.address}
                            testId="contact-address"
                        />
                        <ContactCard
                            icon={<Phone size={18} className="text-rust" />}
                            label="Telephone"
                            primary={
                                <a
                                    href={`tel:${COMPANY.phoneRaw}`}
                                    className="hover:text-rust"
                                    data-testid="contact-phone-link"
                                >
                                    {COMPANY.phone}
                                </a>
                            }
                            testId="contact-phone"
                        />
                        <ContactCard
                            icon={<Printer size={18} className="text-rust" />}
                            label="Fax"
                            primary={COMPANY.fax}
                            testId="contact-fax"
                        />
                        <ContactCard
                            icon={<Mail size={18} className="text-rust" />}
                            label="Email"
                            primary={
                                <a
                                    href={`mailto:${COMPANY.email}`}
                                    className="hover:text-rust"
                                    data-testid="contact-email-link"
                                >
                                    {COMPANY.email}
                                </a>
                            }
                            testId="contact-email"
                        />
                    </div>

                    <div className="lg:col-span-7">
                        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-rust">
                            ⟶ Locate
                        </p>
                        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tighter mt-3">
                            Chembur Naka, Mumbai.
                        </h2>
                        <div className="mt-6 border border-onyx/15 aspect-[4/3] overflow-hidden">
                            <iframe
                                title="JAD Ferrocements office location"
                                data-testid="contact-map"
                                src="https://www.google.com/maps?q=Chembur+Naka+R.C.+Marg+Mumbai+400071&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: "grayscale(0.3)" }}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

const ContactCard = ({ icon, label, primary, testId }) => (
    <div
        data-testid={testId}
        className="border border-onyx/15 p-6 flex items-start gap-5 bg-white hover:border-rust transition-colors"
    >
        <div className="shrink-0 w-10 h-10 border border-onyx/15 flex items-center justify-center">
            {icon}
        </div>
        <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                {label}
            </p>
            <div className="text-onyx mt-2 leading-relaxed">{primary}</div>
        </div>
    </div>
);

export default Contact;
