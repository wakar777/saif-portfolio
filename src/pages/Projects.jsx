import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 py-24">
      <div className="mb-14">
        <p className="text-gray-400 text-sm mb-4">MY PORTFOLIO</p>

        <h2 className="text-4xl md:text-6xl font-bold">
          Selected Projects<span className="text-gray-400">.</span>
        </h2>

        <p className="text-gray-500 mt-5">
          Some of my recent work and personal projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProjectCard
          number="01"
          title="Pharmacy Management System"
          category="Web Development"
          description="A complete pharmacy management system for managing medicines, customers, sales and inventory."
        />

        <ProjectCard
          number="02"
          title="Tailoring Management System"
          category="Web Development"
          description="A modern tailoring system for managing customer information, orders and delivery dates."
        />

        <ProjectCard
          number="03"
          title="Restaurant Website"
          category="Frontend Development"
          description="A modern and responsive restaurant website with an attractive user interface."
        />

        <ProjectCard
          number="04"
          title="Personal Portfolio"
          category="React Development"
          description="My personal portfolio website built with React and Tailwind CSS."
        />
      </div>
    </section>
  );
}

export default Projects;
