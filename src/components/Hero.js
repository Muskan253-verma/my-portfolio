import { motion } from "framer-motion";
import { Link } from "react-scroll";
import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaDownload
} from "react-icons/fa";

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-bg-circle circle-one"></div>
      <div className="hero-bg-circle circle-two"></div>

      <div className="hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="available-badge">
            <span></span>
            Open to opportunities
          </div>

          <p className="hero-small">
            HELLO, I'M
          </p>

          <h1>
            Muskan
            <br />
            <span>Verma.</span>
          </h1>

          <h2>
            MCA Graduate <span>·</span> Full Stack Developer
          </h2>

          <p className="hero-description">
            I build responsive web applications and practical
            software solutions using modern technologies. I enjoy
            turning ideas into clean, functional and meaningful
            digital experiences.
          </p>

          <div className="hero-buttons">

            <Link
              to="projects"
              smooth={true}
              duration={700}
              className="primary-button"
            >
              View My Work
              <FaArrowRight />
            </Link>

            <a
              href="/resume.pdf"
              download="Muskan_Verma_Resume_2026(1).pdf"
              target="_blank"
              rel="noreferrer"
              className="outline-button"
            >
              Resume
              <FaDownload />
            </a>

          </div>

          <div className="hero-socials">

            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/YOUR_USERNAME/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

          </div>

        </motion.div>


        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="profile-card">

            <div className="profile-top">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>

            <div className="profile-content">

              <div className="profile-avatar">
                MV
              </div>

              <h3>
                Muskan Verma
              </h3>

              <p>
                Software Developer
              </p>

              <div className="code-lines">

                <span>
                  &lt;developer /&gt;
                </span>

                <span>
                  React · Node · AWS
                </span>

              </div>

            </div>

          </div>

          <div className="floating-tech tech-react">
            React.js
          </div>

          <div className="floating-tech tech-js">
            JavaScript
          </div>

          <div className="floating-tech tech-aws">
            AWS
          </div>

          <div className="floating-tech tech-node">
            Node.js
          </div>

        </motion.div>

      </div>

      <div className="scroll-text">
        SCROLL TO EXPLORE ↓
      </div>

    </section>
  );
}

export default Hero;