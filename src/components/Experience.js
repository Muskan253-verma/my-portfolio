import { motion } from "framer-motion";
import {
  FaBuilding,
  FaCalendarAlt
} from "react-icons/fa6";

function Experience() {
  return (
    <section id="experience" className="section dark-section">

      <div className="container">

        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>02 / EXPERIENCE</span>
          <h2>Where I've worked.</h2>
        </motion.div>


        <motion.div
          className="experience-modern"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <div className="experience-left">

            <div className="company-icon">
              <FaBuilding />
            </div>

            <div>
              <p className="experience-number">
                01
              </p>

              <h3>
                National Informatics Centre
              </h3>

              <h4>
                Full Stack Web Development Intern
              </h4>

              <span className="experience-date">
                February 2026 — May 2026
              </span>
            </div>

          </div>


          <div className="experience-right">

            <p>
              Worked on the development of EPIMS, a web-based
              application used by 100+ users. Contributed to
              frontend development, REST API integration,
              authentication and application improvements.
            </p>

            <div className="tech-tags">

              <span>React.js</span>
              <span>REST APIs</span>
              <span>JWT</span>
              <span>JavaScript</span>
              <span>Git</span>
              <span>Agile</span>

            </div>

            <div className="experience-highlight">
              <strong>100+</strong>
              <span>Users served by the application</span>
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Experience;