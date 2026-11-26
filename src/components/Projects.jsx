const projects = [
  {
    number: "01",
    title: "Pharmacy Management System",
    category: "Web Application",
    description:
      "A complete pharmacy management system with database integration.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000",
  },
  {
    number: "02",
    title: "Tailoring Management System",
    category: "Business Application",
    description: "A modern system for managing tailoring orders and customers.",
    image:
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=1000",
  },
  {
    number: "03",
    title: "Restaurant Website",
    category: "Web Design",
    description: "A modern restaurant website with an elegant user interface.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000",
  },
  {
    number: "04",
    title: "Portfolio Website",
    category: "Personal Website",
    description: "A creative and modern personal portfolio website.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000",
  },
];

function Projects() {
  return (
    <section id="works" className="max-w-6xl mx-auto px-6 py-28">
      <div className="flex justify-between items-end mb-16">
        <div>
          <p className="text-gray-400 text-sm mb-4 tracking-widest uppercase">
            Portfolio / Selected Work
          </p>

          <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
            Selected <span className="text-gray-400">Works.</span>
          </h2>
        </div>

        <p className="hidden md:block text-gray-500">2024 — 2026</p>
      </div>

      <div className="grid md:grid-cols-2 gap-x-8 gap-y-16">
        {projects.map((project) => (
          <div key={project.number} className="group cursor-pointer">
            <div className="overflow-hidden rounded-2xl bg-gray-200">
              <img
                src={project.image}
                alt={project.title}
                className="w-full  object-cover group-hover:scale-105 transition duration-700"
              />
            </div>

            <div className="flex justify-between items-start mt-6">
              <div>
                <p className="text-gray-400 text-sm mb-3">
                  {project.number} / {project.category}
                </p>

                <h3 className="text-2xl md:text-3xl font-semibold group-hover:text-gray-500 transition">
                  {project.title}
                </h3>

                <p className="text-gray-500 mt-3 max-w-md leading-7">
                  {project.description}
                </p>
              </div>

              <span className="text-3xl group-hover:rotate-45 transition duration-300">
                ↗
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-200 mt-24 pt-10 flex justify-between">
        <p className="text-gray-500">More projects coming soon.</p>
        <span className="text-gray-400">04 Projects</span>
      </div>
    </section>
  );
}

export default Projects;
