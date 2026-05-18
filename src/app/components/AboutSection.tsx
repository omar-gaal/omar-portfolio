export default function AboutSection() {
  return (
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
            I’m a frontend developer based in Aarhus and currently studying for
            a Professional Bachelor’s degree in Web Development at
            Erhvervsakademi Aarhus. Alongside my studies, I work as a Frontend
            Developer at Novicell, where I build CMS-driven websites and web
            applications using React, Next.js, Vue, Tailwind CSS, and headless
            Umbraco. I enjoy turning complex requirements into clean,
            maintainable solutions with a strong focus on performance,
            usability, and component-based architecture. Long term, I aim to
            grow into a highly skilled frontend engineer with strong expertise
            in modern JavaScript frameworks, headless CMS solutions, and
            scalable web architecture.
          </p>
        </div>
      </div>
    </section>
  );
}
