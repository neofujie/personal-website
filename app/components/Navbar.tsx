import Link from "next/link";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-white/5 bg-emerald-night/85 backdrop-blur-xl">

            <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">

                <Link
                    href="/#home"
                    className="text-xl font-bold tracking-tight text-silk-beige"
                >
                    Neo Fu Jie<span className="text-antique-gold"></span>
                </Link>

                <div className="flex flex-wrap items-center gap-4 text-sm text-silk-muted sm:gap-8">

                    <Link href="/#about" className="transition hover:text-antique-gold">
                        About
                    </Link>

                    <Link href="/#experience" className="transition hover:text-antique-gold">
                        Experience
                    </Link>

                    <Link href="/#projects" className="transition hover:text-antique-gold">
                        Projects
                    </Link>

                    <Link
                        href="/#global-learning"
                        className="transition hover:text-antique-gold"
                    >
                        Global Education
                    </Link>

                    <Link href="/#contact" className="transition hover:text-antique-gold">
                        Contact
                    </Link>

                </div>

            </nav>

        </header>
    );
}