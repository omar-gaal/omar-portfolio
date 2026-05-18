import { navItems } from "@/data/site";

export default function NavBar() {
  return (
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
  );
}
