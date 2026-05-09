import { contactItems, navItems, projects, skills } from "@/data/site";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f8fb] text-[#171923]">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#202124]/95 text-white backdrop-blur">
        <nav className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#home" className="text-2xl font-black tracking-tight">
            Omar<span className="text-[#5b7cff]">.dev</span>
          </a>

          <div className="hidden items-center gap-10 text-sm font-semibold md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-[#8aa1ff]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="rounded-md bg-[#5b7cff] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#4667f0] md:hidden"
          >
            Contact
          </a>
        </nav>
      </header>

      <main>
        <section
          id="home"
          className="relative overflow-hidden bg-[#07131d] text-white"
        >
          <div className="absolute inset-0 opacity-45 [background-image:linear-gradient(135deg,rgba(91,124,255,.18)_25%,transparent_25%),linear-gradient(225deg,rgba(64,208,255,.12)_25%,transparent_25%)] [background-position:0_0,22px_0] [background-size:44px_44px]" />
          <div className="relative mx-auto grid min-h-[calc(100vh-80px)] w-full max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_420px]">
            <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
              <p className="mb-4 text-lg font-bold text-[#9fb0ff]">
                Frontend Developer based in Aarhus
              </p>
              <h1 className="text-5xl font-black leading-[1.02] tracking-tight sm:text-7xl">
                Hi, I’m Omar Gaal
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-200 lg:mx-0">
                I build fast, scalable websites and web applications using
                React, Next.js, Vue, and headless CMS solutions such as Umbraco.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                <a
                  href="#portfolio"
                  className="rounded-md bg-[#5b7cff] px-6 py-3 text-center font-bold text-white shadow-lg shadow-[#5b7cff]/20 transition hover:bg-[#4667f0]"
                >
                  View Portfolio
                </a>
                <a
                  href="mailto:omargaal123@gmail.com"
                  className="rounded-md border border-white/25 px-6 py-3 text-center font-bold text-white transition hover:border-white/60"
                >
                  Hire Me
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[430px]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[50%_50%_8%_8%] bg-[#dfe5ff] p-4 shadow-2xl shadow-black/35 sm:p-5">
                <div className="relative h-full overflow-hidden rounded-[46%_46%_6%_6%] bg-[#eef1ff]">
                  <Image
                    src="/omar.JPG"
                    alt="Omar Gaal"
                    fill
                    priority
                    sizes="(min-width: 1024px) 430px, (min-width: 640px) 360px, 300px"
                    className="object-cover object-[50%_18%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-sm font-black uppercase text-[#5b7cff]">
                About me
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">
                Frontend developer with a passion for building scalable digital
                experiences
              </h2>
            </div>
            <div className="space-y-6 text-lg leading-8 text-[#55516b]">
              <p>
                I’m a frontend developer based in Aarhus and currently studying
                for a Professional Bachelor’s degree in Web Development at
                Erhvervsakademi Aarhus. Alongside my studies, I work as a
                Frontend Developer at Novicell, where I build CMS-driven
                websites and web applications using React, Next.js, Vue,
                Tailwind CSS, and headless Umbraco. I enjoy turning complex
                requirements into clean, maintainable solutions with a strong
                focus on performance, usability, and component-based
                architecture. Long term, I aim to grow into a highly skilled
                frontend engineer with strong expertise in modern JavaScript
                frameworks, headless CMS solutions, and scalable web
                architecture.
              </p>
              <p>
                Long term, this site can become a small headless CMS playground
                where Umbraco controls the about text, projects, skills, and
                media assets.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#5b7cff] px-5 py-10 sm:px-8">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-white/95 px-4 py-2 text-sm font-black text-[#26315f]"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section
          id="portfolio"
          className="mx-auto max-w-6xl px-5 py-20 sm:px-8"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase text-[#5b7cff]">
                Portfolio
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">
                Selected work
              </h2>
            </div>
            <p className="max-w-md text-[#55516b]">
              A selection of projects I’ve had a lot of fun building.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-5 aspect-[16/10] rounded-md bg-gradient-to-br from-slate-100 to-slate-200" />
                <p className="text-sm font-black text-[#5b7cff]">
                  {project.category}
                </p>
                <h3 className="mt-2 text-xl font-black">{project.title}</h3>
                <p className="mt-3 leading-7 text-[#55516b]">
                  {project.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-white px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-4xl rounded-lg border border-slate-200 p-8 text-center shadow-sm">
            <p className="text-sm font-black uppercase text-[#5b7cff]">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight">
              Feel free to reach out.
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {contactItems.map((item) => (
                <div key={item.label}>
                  <p className="font-black text-[#5b7cff]">{item.label}</p>
                  <p className="mt-2 text-[#171923]">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#202124] px-5 py-8 text-white sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright (c) 2026 Omar Gaal. All rights reserved.</p>
          <div className="flex gap-5 font-bold">
            <a href="mailto:omargaal123@gmail.com">Email</a>
            <a
              href="https://github.com/omar-gaal"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/omar-gaal-249664257/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
