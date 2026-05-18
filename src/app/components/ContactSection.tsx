import { contactItems } from "@/data/site";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-white px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-4xl rounded-lg border border-slate-200 p-8 text-center shadow-sm">
        <p className="text-sm font-black uppercase text-[#5b7cff]">Contact</p>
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
  );
}
