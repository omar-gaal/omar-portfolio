import { skills } from "@/data/site";
export default function Skills() {
  return (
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
  );
}
