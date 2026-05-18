import Header from "@/app/components/Header";
import MainContent from "@/app/components/MainContent";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f8fb] text-[#171923]">
      <Header />
      <MainContent />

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
