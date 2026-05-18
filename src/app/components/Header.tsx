import NavBar from "./NavBar";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#202124]/95 text-white backdrop-blur">
      <NavBar />
    </header>
  );
}
