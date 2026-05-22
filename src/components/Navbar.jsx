import { useState } from "react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = ["Our mission", "Empower", "The team", "Our impact"];

  return (
    <>
      <nav className="fixed top-0 left-0 z-50 flex w-full items-center justify-between bg-white/95 px-8 py-3 backdrop-blur-sm shadow-sm md:px-12 md:py-5">
        <div className="text-2xl font-extrabold text-[#17313b] md:text-2xl">
          GiveWell
        </div>

        <ul className="hidden gap-10 text-base font-medium text-slate-700 md:flex">
          {links.map((link) => (
            <li key={link} className="cursor-pointer transition hover:text-slate-900">
              {link}
            </li>
          ))}
        </ul>

        <button className="hidden cursor-pointer rounded-full bg-[#FF7C4D] px-6 py-2.5 font-semibold text-white transition hover:scale-105 hover:bg-[#f36f40] md:block">
          Donate
        </button>

        <button
          type="button"
          aria-label="Open navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(true)}
          className="flex h-9 w-9 flex-col justify-center gap-1.5 md:hidden"
        >
          <span className="h-0.5 w-6 bg-[#17313b]" />
          <span className="h-0.5 w-6 bg-[#17313b]" />
          <span className="h-0.5 w-6 bg-[#17313b]" />
        </button>
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-white px-9 pt-3 md:hidden">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-extrabold text-[#17313b]">GiveWell</div>

            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setIsMenuOpen(false)}
              className="relative h-9 w-9"
            >
              <span className="absolute left-1/2 top-1/2 h-0.5 w-7 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#17313b]" />
              <span className="absolute left-1/2 top-1/2 h-0.5 w-7 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-[#17313b]" />
            </button>
          </div>

          <div className="mt-10 flex flex-col items-center gap-8 text-[18px] font-bold text-[#222]">
            {links.map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="transition hover:text-[#17313b]"
              >
                {link}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            className="mt-10 w-full rounded-full bg-[#FF7C4D] py-3 text-base font-medium text-[#111] transition hover:bg-[#f36f40]"
          >
            Donate
          </button>
        </div>
      )}
    </>
  );
}

export default Navbar;
