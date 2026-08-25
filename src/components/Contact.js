import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaArrowUpRightFromSquare
} from "react-icons/fa6";

function Contact() {
  return (
    <section id="contact" className="contact-section">

      <div className="container">

        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <span>
            07 / LET'S CONNECT
          </span>

          <h2>
            Let's build something
            <br />
            <em>meaningful.</em>
          </h2>

          <p>
            I'm currently looking for opportunities where I can
            contribute, learn and grow as a software developer.
          </p>


          <div className="contact-buttons">

            <a
              href="mailto:vermamuskanverma0@gmail.com"
              className="contact-button primary"
            >
              <FaEnvelope />
              Get In Touch
            </a>

            <a
              href="https://github.com/Muskan253-verma"
              target="_blank"
              rel="noreferrer"
              className="contact-button"
            >
              <FaGithub />
              GitHub
              <FaArrowUpRightFromSquare />
            </a>

            <a
              href="https://www.linkedin.com/in/muskan-verma-4353bb244/"
              target="_blank"
              rel="noreferrer"
              className="contact-button"
            >
              <FaLinkedin />
              LinkedIn
              <FaArrowUpRightFromSquare />
            </a>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Contact;