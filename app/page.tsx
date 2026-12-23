import Image from "next/image";

import {
  FaLinkedin as Linkedin,
  FaGithub as Github,
  FaInstagram as Instagram
} from "react-icons/fa";

import {
  Mail,
  ArrowUpRight
} from "lucide-react";

import Typewriter from "./components/Typewriter";

export default function Home() {
  return (
    <main
      id="home"
      className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8"
    >
      {/* Introduction */}
      <section className="grid gap-4 md:grid-cols-3">

        <div className="bento-card hero-card reveal flex flex-col justify-center p-8 md:col-span-2 md:p-12">

          <p className="mb-6 text-sm font-medium text-antique-gold">
            Business Analytics
          </p>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I'm
            <span className="block text-antique-gold">
              Neo Fu Jie.
            </span>
          </h1>

          <div className="mt-4 min-h-[64px]">
            <Typewriter />
          </div>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-silk-muted">
            I'm passionate about leveraging data and technology
            to solve real-world problems and create meaningful impact.
          </p>

          <div className="mt-8">
            <a
              href="#projects"
              className="inline-flex rounded-xl bg-silk-beige px-6 py-3 font-semibold text-emerald-night transition hover:bg-silk-hover"
            >
              Explore my work
            </a>
          </div>

        </div>

        {/* Profile Photograph */}
        <div className="bento-card reveal delay-1 relative min-h-[320px] overflow-hidden">

          <Image
            src="/profile.jpg"
            alt="Portrait of Neo Fu Jie"
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover"
          />

        </div>

      </section>

      {/* About Me */}
      <section
        id="about"
        className="mt-4 grid scroll-mt-28 gap-4 md:grid-cols-3"
      >

        {/* Education Card */}
        <div className="bento-card reveal delay-1 bg-silk-beige p-8 text-emerald-night">

          <p className="text-sm font-medium">
            Currently studying
          </p>

          <h2 className="mt-6 text-4xl font-bold">
            Year 2
          </h2>

          <p className="mt-2 text-xl">
            Business Analytics
          </p>

        </div>

        {/* About Card */}
        <div className="bento-card reveal delay-2 p-8 md:col-span-2">

          <h2 className="text-2xl font-semibold">
            About me
          </h2>

          <p className="mt-4 leading-relaxed text-silk-muted">
            As a Business Analytics undergraduate, I'm interested
            in understanding how data, business and technology
            come together to solve complex challenges.
          </p>

          <p className="mt-4 leading-relaxed text-silk-muted">
            My goal is to develop practical, data-driven solutions
            that translate information into meaningful decisions.
          </p>

        </div>

        {/* Interests */}
        <div className="bento-card reveal p-8">

          <h3 className="text-xl font-semibold text-antique-gold">
            Data
          </h3>

          <p className="mt-3 leading-relaxed text-silk-muted">
            Exploring patterns and turning information into
            meaningful insights.
          </p>

        </div>

        <div className="bento-card reveal delay-1 p-8">

          <h3 className="text-xl font-semibold text-antique-gold">
            Technology
          </h3>

          <p className="mt-3 leading-relaxed text-silk-muted">
            Exploring digital tools and building practical
            solutions to real-world challenges.
          </p>

        </div>

        <div className="bento-card reveal delay-2 p-8">

          <h3 className="text-xl font-semibold text-antique-gold">
            Business
          </h3>

          <p className="mt-3 leading-relaxed text-silk-muted">
            Connecting analytical insights with better
            business decisions.
          </p>

        </div>

      </section>

      {/* Projects */}
      <section id="projects" className="mt-4 scroll-mt-28">

        <div className="bento-card reveal p-8 md:p-10">

          <h2 className="text-3xl font-bold">
            Selected Projects
          </h2>

          <p className="mt-3 text-silk-muted">
            My work exploring data analytics, technology
            and business problems.
          </p>

          <div className="mt-8 rounded-xl border border-dashed border-white/10 p-8 text-silk-muted">
            Project showcases coming soon.
          </div>

        </div>

      </section>
      {/* Contact Section */}
      <section id="contact" className="mt-4 scroll-mt-28">

        <div className="bento-card p-8 md:p-10">

          <h2 className="text-4xl font-bold tracking-tight">
            Let's connect.
          </h2>

          <p className="mt-3 text-silk-muted">
            Feel free to reach out about opportunities,
            projects or just to say hello!
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/neofujie/"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition hover:-translate-y-1 hover:border-blue-400/50"
            >
              <div className="flex items-center justify-between">
                <Linkedin size={40} className="text-blue-400" />
                <ArrowUpRight size={24} className="text-silk-muted group-hover:text-antique-gold" />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                LinkedIn
              </h3>

              <p className="mt-2 text-silk-muted">
                Neo Fu Jie
              </p>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/neofujie/"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition hover:-translate-y-1 hover:border-white/40"
            >
              <div className="flex items-center justify-between">
                <Github size={40} />
                <ArrowUpRight size={24} className="text-silk-muted group-hover:text-antique-gold" />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                GitHub
              </h3>

              <p className="mt-2 text-silk-muted">
                @neofujie
              </p>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/neofujie/"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition hover:-translate-y-1 hover:border-pink-400/50"
            >
              <div className="flex items-center justify-between">
                <Instagram size={40} className="text-pink-400" />
                <ArrowUpRight size={24} className="text-silk-muted group-hover:text-antique-gold" />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Instagram
              </h3>

              <p className="mt-2 text-silk-muted">
                @neofujie
              </p>
            </a>

            {/* Email */}
            <a
              href="mailto:neofjfj@gmail.com"
              className="group rounded-2xl bg-silk-beige p-8 text-emerald-night transition hover:-translate-y-1 hover:bg-silk-hover"
            >
              <div className="flex items-center justify-between">
                <Mail size={40} />
                <ArrowUpRight size={24} />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Email
              </h3>

              <p className="mt-2 break-all text-emerald-night">
                neofjfj@gmail.com
              </p>
            </a>

          </div>

        </div>

      </section>
      {/* Footer */}
      <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 px-2 py-6 text-sm text-silk-muted">

        <p>© 2026 Neo Fu Jie</p>

        <a href="#home" className="transition hover:text-antique-gold">
          Back to Top
        </a>

      </footer>

    </main>
  );
}