import { motion } from "framer-motion";
import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaAws,
  FaJava
} from "react-icons/fa";

import {
  SiCplusplus,
  SiMysql,
  SiPostman,
  SiDotnet
} from "react-icons/si";

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      ["React.js", <FaReact />],
      ["JavaScript", <FaJs />],
      ["HTML5", <FaHtml5 />],
      ["CSS3", <FaCss3Alt />]
    ]
  },
  {
    title: "Backend",
    skills: [
      ["Node.js", <FaNodeJs />],
      ["ASP.NET Core", <SiDotnet />],
      ["REST APIs", <FaNodeJs />],
      ["JWT", <FaNodeJs />]
    ]
  },
  {
    title: "Programming",
    skills: [
      ["C", "</>"],
      ["C++", <SiCplusplus />],
      ["JavaScript", <FaJs />],
      ["Java", <FaJava />]
    ]
  },
  {
    title: "Database & Tools",
    skills: [
      ["MySQL", <SiMysql />],
      ["Git", <FaGitAlt />],
      ["GitHub", <FaGithub />],
      ["Postman", <SiPostman />],
      ["AWS", <FaAws />]
    ]
  }
];

function Skills() {
  return (
    <section id="skills" className="section dark-section">
      <div className="container">

        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>04 / TOOLKIT</span>
          <h2>What I work with.</h2>
        </motion.div>

        <div className="skills-modern">

          {skillGroups.map((group, index) => (
            <motion.div
              className="skill-group"
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >

              <h3>{group.title}</h3>

              <div className="skill-items">

                {group.skills.map(([name, icon]) => (
                  <div className="skill-item" key={name}>
                    <span>{icon}</span>
                    {name}
                  </div>
                ))}

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;