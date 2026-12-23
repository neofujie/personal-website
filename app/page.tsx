export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-10">

        {/* Navigation */}
        <nav className="flex items-center justify-between">
          <a href="#" className="text-xl font-bold">
            NFJ.
          </a>

          <div className="flex gap-6 text-sm text-zinc-400">
            <a href="#about" className="hover:text-white">
              About
            </a>
            <a href="#projects" className="hover:text-white">
              Projects
            </a>
          </div>
        </nav>

        {/* Introduction */}
        <section className="py-24">
          <p className="mb-4 text-emerald-400">
            Year 2 Business Analytics Student
          </p>

          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            Hi, I'm Neo Fu Jie.
          </h1>

          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-zinc-400">
            I'm passionate about leveraging data and technology
            to solve real-world problems and create meaningful impact.
          </p>

          <a
            href="#projects"
            className="mt-8 inline-block rounded-xl bg-emerald-400 px-6 py-3 font-medium text-black transition hover:bg-emerald-300"
          >
            Explore my work
          </a>
        </section>

        {/* About Me */}
        <section id="about" className="mb-16">
          <div className="grid gap-4 md:grid-cols-3">

            <div className="rounded-2xl bg-zinc-900 p-8 md:col-span-2">
              <h2 className="mb-4 text-2xl font-bold">
                About Me
              </h2>

              <p className="leading-relaxed text-zinc-400">
                I'm a Year 2 Business Analytics student
                interested in the intersection of data, business
                and technology. I enjoy exploring how data-driven
                insights can address real-world challenges.
              </p>
            </div>

            <div className="rounded-2xl bg-emerald-400 p-8 text-zinc-950">
              <p className="text-sm font-medium">Currently studying</p>

              <h2 className="mt-3 text-3xl font-bold">
                Business Analytics
              </h2>

              <p className="mt-2">Year 2 Undergraduate</p>
            </div>

            <div className="rounded-2xl bg-zinc-900 p-8">
              <h3 className="text-xl font-bold">Data</h3>
              <p className="mt-3 text-zinc-400">
                Turning information into meaningful insights.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-900 p-8">
              <h3 className="text-xl font-bold">Technology</h3>
              <p className="mt-3 text-zinc-400">
                Exploring tools and solutions to complex problems.
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-900 p-8">
              <h3 className="text-xl font-bold">Business</h3>
              <p className="mt-3 text-zinc-400">
                Connecting analytical insights with practical decisions.
              </p>
            </div>

          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mb-16">
          <h2 className="mb-6 text-3xl font-bold">
            Selected Projects
          </h2>

          <div className="rounded-2xl border border-dashed border-zinc-700 p-10">
            <p className="text-zinc-400">
              Project showcases coming soon.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-zinc-800 py-8 text-sm text-zinc-500">
          © 2026 Neo Fu Jie
        </footer>

      </div>
    </main>
  );
}