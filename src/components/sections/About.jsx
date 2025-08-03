import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  const skills1 = [
    "Python",
    "JavaScript",
    "Java",
    "HTML",
    "CSS",
    "MySQL",
    "MongoDB"
    ,
  ];

  const skills2 = ["NodeJS", "ReactJS", "AWS", "Git", "Postman", "NumPy", "Pandas", "Flask", "Tailwind CSS"
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            {" "}
            About Me
          </h2>

          {/* About Me description */}
          <p className="text-gray-300 mb-8 text-center max-w-2xl mx-auto">
            Aspiring Sofware Engineer with expertise in building full-stack web applications.
            Learning more about AI, machine learning, and cloud computing.
          </p>

          {/* Education Section */}
          <div className="mb-4">
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all col-span-full mx-auto max-w-lg">
              <h3 className="text-xl font-bold mb-4 text-center -ml-4"> 🏫 Education </h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  <strong> B.S. in Computer Science </strong> - Singapore University of Technology & Design   (2023-2027)
                </li>
                <li>
                  Relevant Coursework: Database Systems, Algorithms, Web
                  Development....
                </li>
              </ul>
            </div>
          </div>

          {/* Skills Section */}
          <div className="rounded-xl p-6 border-white/10 border hover:-translate-y-1 transition-all">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4"> Languages & Databases</h3>
                <div className="flex flex-wrap gap-2">
                  {skills1.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                    "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4"> Frameworks & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {skills2.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 
                                    hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition
                    "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
