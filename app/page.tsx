import Image from "next/image";

import {
  FaLinkedin as Linkedin,
  FaGithub as Github,
  FaInstagram as Instagram,
} from "react-icons/fa";

import { Mail, ArrowUpRight } from "lucide-react";

import Typewriter from "./components/Typewriter";

import AnimatedLearning from "./components/AnimatedLearning";

export default function Home() {
  return (
    <main
      id="home"
      className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8"
    >
      {/* Introduction and About */}
      <section
        id="about"
        className="grid scroll-mt-28 gap-4 md:grid-cols-3"
      >
        <div className="bento-card hero-card reveal flex flex-col justify-center p-8 md:col-span-2 md:p-12">
          <p className="mb-6 text-sm font-medium text-antique-gold">
            Business Analytics Undergraduate
          </p>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I&apos;m
            <span className="block text-silk-beige">
              Fu Jie
            </span>
          </h1>

          <div className="mt-5 min-h-[64px]">
            <Typewriter />
          </div>

          <p className="mt-2 max-w-xl text-lg leading-relaxed text-silk-muted">
            I&apos;m a Year 2 Business Analytics undergraduate at
            the National University of Singapore, passionate about
            leveraging data and technology to solve real-world problems.
          </p>

        </div>

        {/* Profile photograph */}
        <div className="bento-card reveal delay-1 relative min-h-[340px] overflow-hidden">
          <Image
            src="/profile.jpg"
            alt="Portrait of Neo Fu Jie"
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover"
          />
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mt-12 scroll-mt-28">
        <h2 className="mb-6 text-3xl font-bold tracking-tight text-silk-beige">
          Experience
        </h2>

        <div className="grid gap-4">
          {/* NEC Internship */}
          <article className="bento-card reveal p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-semibold text-silk-beige">
                  AI &amp; Cybersecurity Engineer Intern
                </h3>

                <p className="mt-2 text-lg text-antique-gold">
                  NEC Asia Pacific Pte Ltd
                </p>
              </div>

              <p className="text-sm text-silk-muted">
                May 2026 – Jul 2026
              </p>
            </div>

            <ul className="mt-6 list-disc space-y-3 pl-5 leading-relaxed text-silk-muted">
              <li>
                Deployed an on-premises AI chatbot using Open WebUI,
                Docker and Ollama, building knowledge bases to automate
                internal document search.
              </li>

              <li>
                Developed and refined system prompts and custom skills
                to improve retrieval-augmented generation (RAG).
              </li>

              <li>
                Built a proof-of-concept AI agent to automate multi-step
                organisational workflows.
              </li>

              <li>
                Investigated SIEM and EDR security alerts through log
                correlation, IOC analysis and MITRE ATT&amp;CK mapping.
              </li>
            </ul>

            {/* Technology tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "OpenWebUI",
                "RAG",
                "Docker",
                "Ollama",
                "Cybersecurity",
                "MITRE ATT&CK",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-antique-gold/20 bg-antique-gold/10 px-3 py-1 text-sm text-antique-gold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>

          {/* National Service */}
          <article className="bento-card reveal p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-semibold text-silk-beige">
                  Deputy Manpower Officer
                </h3>

                <p className="mt-2 text-lg text-antique-gold">
                  Singapore Armed Forces
                </p>
              </div>

              <p className="text-sm text-silk-muted">
                Jan 2023 – Feb 2025
              </p>
            </div>

            <ul className="mt-6 list-disc space-y-3 pl-5 leading-relaxed text-silk-muted">
              <li>
                Used Microsoft Excel VBA to process and prepare
                quarterly personnel data in accordance with SAF
                HR audit standards.
              </li>

              <li>
                Managed HR administration, disciplinary matters
                and personnel welfare for a battalion of 320
                service personnel.
              </li>

              <li>
                Awarded the Commanding Officer&apos;s Coin
                for outstanding performance.
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Excel VBA",
                "Data Management",
                "Leadership",
                "HR Operations",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-antique-gold/20 bg-antique-gold/10 px-3 py-1 text-sm text-antique-gold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mt-12 scroll-mt-28">
        <h2 className="mb-6 text-3xl font-bold tracking-tight text-silk-beige">
          Projects
        </h2>

        <article className="bento-card reveal p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-2xl font-semibold text-silk-beige">
                Bejing Housing Market Analysis
              </h3>

              <p className="mt-2 text-lg text-antique-gold">
                Academic Project
              </p>
            </div>

            <p className="text-sm text-silk-muted">
              Jan 2026 – Apr 2026
            </p>
          </div>

          <p className="mt-5 leading-relaxed text-silk-muted">
            A collaborative data analytics project investigating
            Beijing&apos;s housing market to develop data-driven
            property investment and redevelopment recommendations.
          </p>

          <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-silk-muted">
            <li>
              Collaborated in a six-person team to clean, analyse
              and visualise housing transaction data across two
              Beijing districts using R and Tableau.
            </li>

            <li>
              Evaluated investment opportunities using Welch&apos;s
              t-tests, price forecasting and a custom opportunity index.
            </li>

            <li>
              Identified unexpected negative elevator price premiums
              in central districts and investigated potential confounding
              factors to distinguish statistical associations from
              causal relationships.
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {[
              "R",
              "Tableau",
              "Data Visualisation",
              "Statistical Analysis",
              "Forecasting",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-antique-gold/20 bg-antique-gold/10 px-3 py-1 text-sm text-antique-gold"
              >
                {skill}
              </span>
            ))}
          </div>
        </article>
      </section>

      {/* Global Learning */}
      <section id="global-learning" className="mt-12 scroll-mt-28">

        <h2 className="mb-3 text-3xl font-bold text-silk-beige">
          Global Education
        </h2>

        <p className="mb-6 text-silk-muted">
          I seize every opportunity I get to explore new perspectives through international
          academic experiences and cultural immersion.
        </p>

        <AnimatedLearning
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          distance={40}
          direction="vertical"
          duration={3.0}
          ease="power3.out"
          initialOpacity={0}
          animateOpacity={true}
          scale={0.98}
          threshold={0.1}
          stagger={0.2}
          once={false}
        >

          {/* Laos */}
          <article className="bento-card flex flex-col p-6">
            <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl">
              <Image
                src="/global-learning/laos.jpg"
                alt="National University of Laos campus"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 350px"
                className="object-cover"
              />
            </div>

            <p className="text-sm font-medium text-antique-gold">
              Laos
            </p>

            <h3 className="mt-3 text-2xl font-semibold text-silk-beige">
              National University of Laos
            </h3>

            <p className="mt-2 font-medium text-antique-gold">
              SFI2084: Introducing Laos
            </p>

            <p className="mt-4 leading-relaxed text-silk-muted">
              Examined real-world challenges alongside local
              communities, exploring sustainability, innovation
              and local development.
            </p>

            <p className="mt-auto pt-6 text-sm text-silk-muted">
              May 2026
            </p>

          </article>

          {/* South Korea */}
          <article className="bento-card flex flex-col p-6">
            <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl">
              <Image
                src="/global-learning/korea.jpg"
                alt="Korea University campus"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 350px"
                className="object-cover"
              />
            </div>

            <p className="text-sm font-medium text-antique-gold">
              South Korea
            </p>

            <h3 className="mt-3 text-2xl font-semibold text-silk-beige">
              Korea University
            </h3>

            <p className="mt-2 font-medium text-antique-gold">
              Winter Exchange Programme
            </p>

            <p className="mt-4 leading-relaxed text-silk-muted">
              Participated in a winter exchange programme,
              experiencing a different academic and cultural
              environment in South Korea.
            </p>

            <p className="mt-auto pt-6 text-sm text-silk-muted">
              Dec 2025 – Jan 2026
            </p>

          </article>

          {/* Canada */}
          <article className="bento-card flex flex-col p-6">
            <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl">
              <Image
                src="/global-learning/ottawa.jpg"
                alt="University of Ottawa campus"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 350px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">

              <p className="text-sm font-medium text-antique-gold">
                Canada
              </p>

              <span className="rounded-full border border-antique-gold/30 bg-antique-gold/10 px-3 py-1 text-xs text-antique-gold">
                Upcoming
              </span>

            </div>

            <h3 className="mt-3 text-2xl font-semibold text-silk-beige">
              University of Ottawa
            </h3>

            <p className="mt-2 font-medium text-antique-gold">
              Student Exchange Programme
            </p>

            <p className="mt-4 leading-relaxed text-silk-muted">
              Upcoming semester-long academic exchange at
              the University of Ottawa in Canada.
            </p>

            <p className="mt-auto pt-6 text-sm text-silk-muted">
              Aug 2027 – Dec 2027
            </p>

          </article>

        </AnimatedLearning>

      </section>

      {/* Contact Section */}
      <section id="contact" className="mt-4 scroll-mt-28">
        <div className="bento-card p-8 md:p-10">
          <h2 className="text-4xl font-bold tracking-tight">
            Let&apos;s connect.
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
