function Footer() {
  return (
    <footer className="border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-5">
        <h2 className="text-2xl font-bold">
          SAIF<span className="text-gray-400">.</span>
        </h2>

        <p className="text-gray-500 text-sm">
          © 2026 Saif Katawazai. All Rights Reserved.
        </p>

        <a href="#home" className="text-sm hover:text-gray-400">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;
