import { useState } from "react";
import { toast } from "sonner";
import { COMPANY } from "@/data/content";

const subjects = [
    "Ferrocement structures",
    "High-rise / Inbuilt formwork",
    "Water storage tanks",
    "Repairs & rehabilitation",
    "Waterproofing",
    "Marine / bridges / pools",
    "Other",
];

const Enquiry = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        subject: subjects[0],
        message: "",
    });
    const [submitting, setSubmitting] = useState(false);

    const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

    const submit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
            toast.error("Please fill in name, email and message.");
            return;
        }
        setSubmitting(true);
        // Static form — simulate submission
        setTimeout(() => {
            setSubmitting(false);
            toast.success("Enquiry received. We'll respond within one business day.");
            setForm({ name: "", email: "", phone: "", subject: subjects[0], message: "" });
        }, 700);
    };

    return (
        <div data-testid="page-enquiry">
            <section className="bg-onyx text-white">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 pt-20 md:pt-28 pb-16 md:pb-20">
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rust">
                        ⟶ Enquiry
                    </p>
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mt-5 leading-[0.95]">
                        Send us a brief.
                    </h1>
                    <p className="text-zinc-300 text-base md:text-lg mt-6 max-w-2xl leading-relaxed">
                        Tell us about your project — site, scope and timelines. We respond
                        within one business day.
                    </p>
                </div>
            </section>

            <section className="bg-white py-16 md:py-24 border-b border-onyx/10">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <aside className="lg:col-span-4">
                        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-rust">
                            Direct contact
                        </p>
                        <h2 className="font-display text-3xl font-bold mt-3 tracking-tighter">
                            Or reach us directly.
                        </h2>

                        <dl className="mt-8 space-y-5 text-sm border-t border-onyx/15">
                            <div className="border-b border-onyx/15 py-4">
                                <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                                    Address
                                </dt>
                                <dd className="text-onyx mt-2 leading-relaxed">{COMPANY.address}</dd>
                            </div>
                            <div className="border-b border-onyx/15 py-4">
                                <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                                    Telephone
                                </dt>
                                <dd className="mt-2">
                                    <a
                                        href={`tel:${COMPANY.phoneRaw}`}
                                        className="font-display text-xl font-bold text-onyx hover:text-rust"
                                    >
                                        {COMPANY.phone}
                                    </a>
                                </dd>
                            </div>
                            <div className="border-b border-onyx/15 py-4">
                                <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                                    Email
                                </dt>
                                <dd className="mt-2">
                                    <a
                                        href={`mailto:${COMPANY.email}`}
                                        className="text-onyx hover:text-rust"
                                    >
                                        {COMPANY.email}
                                    </a>
                                </dd>
                            </div>
                            <div className="py-4">
                                <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                                    Hours
                                </dt>
                                <dd className="text-onyx mt-2">Mon — Sat · 10:00 — 19:00 IST</dd>
                            </div>
                        </dl>
                    </aside>

                    <form
                        onSubmit={submit}
                        data-testid="enquiry-form"
                        className="lg:col-span-8 lg:border-l lg:border-onyx/15 lg:pl-12 space-y-6"
                        noValidate
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Field label="Name" required>
                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={update("name")}
                                    data-testid="enquiry-name"
                                    className="input"
                                    placeholder="Your full name"
                                />
                            </Field>
                            <Field label="Email" required>
                                <input
                                    type="email"
                                    value={form.email}
                                    onChange={update("email")}
                                    data-testid="enquiry-email"
                                    className="input"
                                    placeholder="you@example.com"
                                />
                            </Field>
                            <Field label="Phone">
                                <input
                                    type="tel"
                                    value={form.phone}
                                    onChange={update("phone")}
                                    data-testid="enquiry-phone"
                                    className="input"
                                    placeholder="+91 ..."
                                />
                            </Field>
                            <Field label="Subject">
                                <select
                                    value={form.subject}
                                    onChange={update("subject")}
                                    data-testid="enquiry-subject"
                                    className="input bg-white"
                                >
                                    {subjects.map((s) => (
                                        <option key={s} value={s}>
                                            {s}
                                        </option>
                                    ))}
                                </select>
                            </Field>
                        </div>

                        <Field label="Project brief" required>
                            <textarea
                                value={form.message}
                                onChange={update("message")}
                                data-testid="enquiry-message"
                                rows={6}
                                className="input resize-none"
                                placeholder="Site location, scope, timelines, any drawings or references..."
                            />
                        </Field>

                        <div className="flex items-center justify-between gap-4 flex-col sm:flex-row pt-4">
                            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                                * required fields
                            </p>
                            <button
                                type="submit"
                                disabled={submitting}
                                data-testid="enquiry-submit"
                                className="bg-rust hover:bg-rust/90 disabled:opacity-50 text-white font-mono text-xs uppercase tracking-[0.2em] px-8 py-4 transition-colors w-full sm:w-auto"
                            >
                                {submitting ? "Sending..." : "Send Enquiry →"}
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            {/* utility class */}
            <style>{`
                .input {
                    width: 100%;
                    background: white;
                    border: 1px solid hsl(240 6% 80%);
                    padding: 14px 16px;
                    font-family: 'IBM Plex Sans', sans-serif;
                    font-size: 15px;
                    color: #09090b;
                    outline: none;
                    border-radius: 0;
                    transition: border-color 120ms ease;
                }
                .input:focus { border-color: #C2410C; box-shadow: 0 0 0 1px #C2410C; }
                .input::placeholder { color: #a1a1aa; }
            `}</style>
        </div>
    );
};

const Field = ({ label, required, children }) => (
    <label className="block">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-600">
            {label} {required && <span className="text-rust">*</span>}
        </span>
        <div className="mt-2">{children}</div>
    </label>
);

export default Enquiry;
