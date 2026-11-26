import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen max-w-6xl mx-auto px-6 pt-40 flex flex-col justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
          <p className="text-gray-500">Available for new projects</p>
        </div>

        <p className="text-gray-500 text-lg mb-5">Hello, I'm Saif Katawazai</p>

        <h1 className="text-6xl md:text-8xl font-bold leading-tight tracking-tight">
          Creative
          <br />
          Developer<span className="text-gray-400">.</span>
        </h1>

        <p className="max-w-xl text-gray-500 text-lg leading-8 mt-8">
          I build modern digital experiences, beautiful websites, and powerful
          applications that help businesses grow.
        </p>

        <div className="flex gap-5 mt-10">
          <a
            href="#works"
            className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition"
          >
            View My Work ↗
          </a>

          <a
            href="#contact"
            className="border border-gray-300 px-8 py-4 rounded-full hover:bg-black hover:text-white transition"
          >
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
