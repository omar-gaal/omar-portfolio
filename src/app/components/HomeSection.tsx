import Image from "next/image";

export default function HomeSection() {
  return (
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
            I build fast, scalable websites and web applications using React,
            Next.js, Vue, and headless CMS solutions such as Umbraco.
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
  );
}
