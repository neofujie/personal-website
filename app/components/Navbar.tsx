import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-emerald-night/85 backdrop-blur-xl">

      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 sm:px-8">

        <Link
          href="/#home"
          className="text-xl font-bold tracking-tight text-silk-beige"
        >
          NFJ<span className="text-antique-gold">.</span>
        </Link>

        <div className="flex items-center gap-5 text-sm text-silk-muted sm:gap-8">

          <Link
            href="/#home"
            className="transition hover:text-antique-gold"
          >
            Home
          </Link>

          <Link
            href="/#about"
            className="transition hover:text-antique-gold"
          >
            About
          </Link>

          <Link
            href="/#projects"
            className="transition hover:text-antique-gold"
          >
            Projects
          </Link>
          <Link
            href="/#contact"
            className="transition hover:text-antique-gold"
            >
            Contact
          </Link>
        </div>

      </nav>

    </header>
  );
}