function About() {
  return (
    <section className="section" id="about">
      <div className="container">

        <div className="section-heading">
          <span>01.</span>
          <h2>About Me</h2>
        </div>

        <div className="about-grid">

          {/* LEFT SIDE */}
          <div className="about-text">

            <p className="large-text">
              I'm <strong>Muskan Verma</strong>, an MCA graduate from
              <strong> BIT Mesra</strong> with a passion for building
              practical and user-focused software applications.
            </p>

            <p>
              I have a strong foundation in computer science concepts
              including Data Structures, Object-Oriented Programming,
              DBMS and SQL.
            </p>

            <p>
              I also have practical experience through my internship at
              the <strong>National Informatics Centre (NIC)</strong>,
              where I worked on software development and gained exposure
              to real-world application development.
            </p>

            <p>
              I enjoy learning new technologies, solving problems and
              turning ideas into functional applications. Currently,
              I am looking for opportunities as a Software Developer,
              Frontend Developer or Full-Stack Developer.
            </p>

          </div>

          {/* RIGHT SIDE */}
          <div className="about-cards">

            <div className="mini-card">
              <div>🎓</div>

              <span>Education</span>

              <small>MCA — BIT Mesra</small>
            </div>

            <div className="mini-card">
              <div>💼</div>

              <span>Experience</span>

              <small>Software Development Intern — NIC</small>
            </div>

            <div className="mini-card">
              <div>💻</div>

              <span>Focus</span>

              <small>Software & Web Development</small>
            </div>

            <div className="mini-card">
              <div>🚀</div>

              <span>Currently Looking For</span>

              <small>Software Developer Opportunities</small>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;