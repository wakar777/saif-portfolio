import { motion } from "framer-motion";

function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="text-gray-500 mb-4">GET IN TOUCH</p>

        <h2 className="text-5xl md:text-7xl font-bold mb-8">
          Let's Work Together.
        </h2>

        <p className="text-gray-500 text-lg max-w-xl mb-10">
          Have a project in mind? Let's discuss how we can work together and
          create something amazing.
        </p>

        <a
          href="mailto:your-email@example.com"
          className="inline-block bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition"
        >
          Send Me an Email ↗
        </a>
      </motion.div>
    </section>
  );
}

export default Contact;
