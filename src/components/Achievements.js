import { motion } from "framer-motion";
import {
  FaTrophy,
  FaHandsHelping
} from "react-icons/fa";

function Achievements() {
  return (
    <section id="achievements" className="section dark-section">

      <div className="container">

        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>06 / ACHIEVEMENTS</span>
          <h2>A few things I'm proud of.</h2>
        </motion.div>


        <div className="achievement-grid">

          <motion.div
            className="achievement-card"
            whileHover={{ y: -8 }}
          >

            <FaTrophy />

            <span>02nd Place</span>

            <h3>
              Rangoli Competition
            </h3>

            <p>
              NIT Patna · G20 Event 2024
            </p>

            <small>
              Among 50+ teams
            </small>

          </motion.div>


          <motion.div
            className="achievement-card"
            whileHover={{ y: -8 }}
          >

            <FaHandsHelping />

            <span>Volunteer Teacher</span>

            <h3>
              School Mentorship Program
            </h3>

            <p>
              Patna Women's College
            </p>

            <small>
              Community contribution
            </small>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default Achievements;