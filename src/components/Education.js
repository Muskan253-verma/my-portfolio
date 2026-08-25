import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const education = [
  {
    degree: "Master of Computer Applications",
    institute: "Birla Institute of Technology, Mesra",
    period: "2024 — 2026",
    score: "CGPA 8.12"
  },

  {
    degree: "Bachelor of Computer Applications",
    institute: "Patna Women's College",
    period: "2021 — 2024",
    score: "CGPA 8.67"
  }
];

function Education() {
  return (
    <section id="education" className="section">

      <div className="container">

        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>05 / EDUCATION</span>
          <h2>Academic journey.</h2>
        </motion.div>


        <div className="education-modern">

          {education.map((item, index) => (

            <motion.div
              className="education-item"
              key={item.degree}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -30 : 30
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
            >

              <div className="education-icon">
                <FaGraduationCap />
              </div>

              <div className="education-info">

                <span className="education-period">
                  {item.period}
                </span>

                <h3>
                  {item.degree}
                </h3>

                <p>
                  {item.institute}
                </p>

              </div>

              <strong>
                {item.score}
              </strong>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Education;