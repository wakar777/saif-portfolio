function About() {
  return (
    <section id="about" className="bg-[#eeeeeb] py-32">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-gray-500 uppercase tracking-widest mb-5">About Me</p>

        <h2 className="text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
          Building digital products with
          <span className="text-gray-400"> creativity and technology.</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-16 mt-16">
          <p className="text-gray-600 text-lg leading-9">
            My name is Saif Katawazai. I am a developer interested in building
            modern websites, business systems and database applications.
          </p>

          <div>
            <h3 className="text-2xl font-bold mb-6">My Skills</h3>

            <div className="flex flex-wrap gap-3">
              {[
                "HTML",
                "CSS",
                "JavaScript",
                "React",
                "PHP",
                "MySQL",
                "Java",
                "Spring Boot",
                "Tailwind CSS",
              ].map((skill) => (
                <span
                  key={skill}
                  className="border border-gray-400 px-5 py-3 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
