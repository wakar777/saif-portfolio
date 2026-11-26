import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["Works", "#works"],
    ["About", "#about"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#f8f8f6]/90 backdrop-blur-lg border-b">
      <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold">
          SAIF<span className="text-gray-400">.</span>
        </a>

        <div className="hidden md:flex gap-10 text-sm">
          {links.map(([name, href]) => (
            <a key={name} href={href} className="hover:text-gray-400">
              {name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:block bg-black text-white px-6 py-3 rounded-full"
        >
          Let's Talk ↗
        </a>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden p-6 flex flex-col gap-6 bg-white">
          {links.map(([name, href]) => (
            <a key={name} href={href} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
