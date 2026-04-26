// Reusable section header
const SectionHeader = ({ overline, title, description, align = "left", testId }) => {
    return (
        <div
            data-testid={testId}
            className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
        >
            {overline && (
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-rust">
                    {overline}
                </p>
            )}
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tighter text-onyx mt-3">
                {title}
            </h2>
            {description && (
                <p className="text-zinc-600 text-base md:text-lg mt-5 leading-relaxed">
                    {description}
                </p>
            )}
        </div>
    );
};

export default SectionHeader;
