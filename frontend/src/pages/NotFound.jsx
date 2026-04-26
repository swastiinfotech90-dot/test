import { Link } from "react-router-dom";

const NotFound = () => (
    <section
        data-testid="page-not-found"
        className="min-h-[60vh] flex items-center justify-center bg-white py-24"
    >
        <div className="text-center px-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rust">
                ⟶ 404
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-onyx tracking-tighter mt-4">
                Page not found.
            </h1>
            <p className="text-zinc-600 mt-5 max-w-md mx-auto">
                The page you were looking for has either moved or never existed.
            </p>
            <Link
                to="/"
                className="mt-8 inline-flex items-center gap-3 bg-onyx hover:bg-rust text-white font-mono text-xs uppercase tracking-[0.2em] px-7 py-4 transition-colors"
            >
                Back to home →
            </Link>
        </div>
    </section>
);

export default NotFound;
