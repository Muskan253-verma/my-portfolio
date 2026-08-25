import { motion } from "framer-motion";
import {
  FaGithub,
  FaArrowUpRightFromSquare
} from "react-icons/fa6";

const projects = [
  {
    number: "01",
    title: "AI Traffic Management System",
    description:
      "Real-time vehicle detection and intelligent traffic signal control based on vehicle density.",
    tech: ["Python", "Flask", "YOLO", "OpenCV", "JavaScript"],
    category: "AI / COMPUTER VISION",
    slug: "ai-traffic-management-system",
    github: "https://github.com/Muskan253-verma/Smart-Traffic-Management-System"
  },

  {
    number: "02",
    title: "Boutique Management System",
    description:
      "Web-based system for managing customers, products, inventory and orders.",
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    category: "FULL STACK",
    slug: "boutique-management-system",
    github: "https://github.com/Muskan253-verma/project"
  },

  {
    number: "03",
    title: "Smart Farming",
    description:
      "IoT-based farm intrusion detection system using sensors and GSM alerts.",
    tech: ["Arduino UNO", "Embedded C", "GSM", "Ultrasonic Sensor"],
    category: "IOT",
    slug: "smart-farming",
    github: "https://github.com/Muskan253-verma/Smart-Farming"
  },

  {
    number: "04",
    title: "Alcohol Detector & Engine Locking",
    description:
      "Embedded system for alcohol detection with automatic engine-locking functionality.",
    tech: ["Arduino Nano", "MQ-3", "Relay", "Fingerprint Sensor"],
    category: "EMBEDDED / RESEARCH",
    slug: "alcohol-detector-engine-locking",
    github: "https://github.com/Muskan253-verma/Alcohol-Detector-Engine-Locking"
  }
];

function Projects() {
  return (
    <section id="projects" className="section">

      <div className="container">

        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>03 / SELECTED WORK</span>
          <h2>Things I've built.</h2>
        </motion.div>


        <div className="projects-list">

          {projects.map((project, index) => (

         <motion.article
  className="project-modern"
  key={project.number}
  id={`project-${project.slug}`}
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{
    delay: index * 0.08
  }}
>

              <div className="project-number">
                {project.number}
              </div>

              <div className="project-main">

                <span className="project-category">
                  {project.category}
                </span>

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

                <div className="tech-tags">

                  {project.tech.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}

                </div>

              </div>


              <div className="project-action">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>

               <a
  href={`/projects/${project.slug}`}
  aria-label="View Project Details"
>
  <FaArrowUpRightFromSquare />
</a>

              </div>

            </motion.article>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;