import Marquee from "react-fast-marquee";
const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", level: 90, color: "from-cyan-400 to-blue-500" },
        { name: "TypeScript", level: 85, color: "from-blue-500 to-purple-500" },
        { name: "Next.js", level: 80, color: "from-purple-500 to-cyan-400" },
        {
          name: "Tailwind CSS",
          level: 95,
          color: "from-emerald-400 to-blue-500",
        },
        { name: "HTML/CSS", level: 95, color: "from-blue-500 to-emerald-400" },
      ],
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 85, color: "from-emerald-400 to-blue-500" },
        { name: "Express.js", level: 80, color: "from-blue-500 to-purple-500" },
        { name: "MongoDB", level: 75, color: "from-purple-500 to-cyan-400" },
        { name: "PostgreSQL", level: 70, color: "from-cyan-400 to-blue-500" },
        { name: "REST APIs", level: 90, color: "from-blue-500 to-emerald-400" },
      ],
    },
    {
      title: "Tools & Technologies",
      skills: [
        { name: "Git & GitHub", level: 90, color: "from-cyan-400 to-blue-500" },
        { name: "Docker", level: 70, color: "from-blue-500 to-purple-500" },
        { name: "AWS", level: 65, color: "from-purple-500 to-cyan-400" },
        { name: "Figma", level: 85, color: "from-emerald-400 to-blue-500" },
        { name: "VS Code", level: 95, color: "from-blue-500 to-emerald-400" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-base-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-right">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto">
            Technologies I work with to bring ideas to life
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="card bg-base-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="card-body" data-aos="fade-up-left">
                <h3 className="text-xl font-semibold text-center bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                  {category.title}
                </h3>
                <div className="space-y-6 mt-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-800">
                          {skill.name}
                        </span>
                        <span className="text-sm text-gray-500">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="relative w-full bg-gray-300 rounded-full h-2 overflow-hidden">
                        <div
                          className={`absolute top-0 left-0 h-2 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold mb-8 text-gray-800">
            Other Technologies & Tools
          </h3>
          <Marquee play={true} delay={10}>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "JavaScript",
                "Python",
                "GraphQL",
                "Firebase",
                "Vercel",
                "Netlify",
                "Context API",
                "Vite",
                "SASS",
                "Material-UI",
                "Chakra UI",
                "Framer Motion",
              ].map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-base-200 border border-gray-300 rounded-full text-sm text-gray-600 hover:text-blue-500 hover:border-blue-400 transition-all duration-300 hover:scale-105 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default Skills;
