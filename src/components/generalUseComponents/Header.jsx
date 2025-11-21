import React from "react";

const Header = () => {
  return (
    <nav className="relative z-50 flex items-center justify-between px-6 mb-10 max-w-7xl mx-auto">
      <div className="text-2xl font-bold font-poppins italic tracking-tighter text-white">
        <a href="/">
          RUN<span className="text-orange-500">EVENT</span>
        </a>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
        <a href="/about" className="hover:text-orange-500 transition-colors">
          Tentang
        </a>
        <a href="/schedule" className="hover:text-orange-500 transition-colors">
          Jadwal
        </a>
        <a href="/route" className="hover:text-orange-500 transition-colors">
          Rute
        </a>
        <a href="/faq" className="hover:text-orange-500 transition-colors">
          FAQ
        </a>
      </div>
      <a
        href="/login"
        className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all border border-white/10"
      >
        Login
      </a>
    </nav>
  );
};

export default Header;
