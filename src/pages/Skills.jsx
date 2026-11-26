const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Tailwind CSS",
  "Bootstrap",
  "PHP",
  "MySQL",
  "Java",
  "Spring Boot",
  "Git & GitHub",
  "Responsive Design",
];

function Skills() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <p className="text-sm text-gray-400 mb-5">MY EXPERTISE</p>

      <h2 className="text-5xl font-bold mb-6">
        Skills & Technologies<span className="text-gray-400">.</span>
      </h2>

      <p className="text-gray-500 text-lg mb-12 max-w-xl">
        Technologies and tools I use to build modern web applications.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-xl p-6 hover:bg-black hover:text-white transition duration-300"
          >
            <span className="text-lg font-semibold">{skill}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
