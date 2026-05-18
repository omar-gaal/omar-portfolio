// PortfolioSection.tsx
import { projects } from "@/data/site";

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      {/* Existing portfolio section content */}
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
              <p className="mt-3 leading-7 text-[#55516b]">{project.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
