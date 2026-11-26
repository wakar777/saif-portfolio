function Home() {
  return (
    <section id="home" className="max-w-7xl mx-auto px-6 pt-24 pb-32">
      <div className="flex items-center gap-3 mb-8">
        <span className="w-3 h-3 bg-green-500 rounded-full"></span>
        <p className="text-gray-500 text-sm">Available for new opportunities</p>
      </div>

      <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-tight">
        Hi, I'm Saif.
        <br />
        <span className="text-gray-400">Full Stack Developer.</span>
      </h1>

      <p className="text-gray-500 text-lg md:text-xl max-w-2xl mt-8 leading-relaxed">
        I create modern websites and powerful web applications with clean
        design, creative ideas and modern technologies.
      </p>

      <div className="flex gap-4 mt-10">
        <a
          href="#projects"
          className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-700 transition"
        >
          View My Work ↗
        </a>

        <a
          href="#about"
          className="border border-gray-300 px-8 py-4 rounded-full hover:bg-gray-100 transition"
        >
          About Me
        </a>
      </div>
    </section>
  );
}

export default Home;
