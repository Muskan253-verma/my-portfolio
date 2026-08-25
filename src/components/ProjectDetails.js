import { useParams, Link } from "react-router-dom";
import { FaGithub, FaArrowLeft } from "react-icons/fa";

const projects = [
  {
    slug: "ai-traffic-management-system",

    title: "AI Traffic Management System",

    category: "AI / COMPUTER VISION",

    description:
      "A group project focused on real-time vehicle detection, traffic density analysis and intelligent traffic signal control using Artificial Intelligence.",

    projectType: "Group Project",

    overview: [
      "Designed to automatically analyze traffic density using Artificial Intelligence and computer vision.",
      "The system dynamically determines traffic signal timing based on the detected traffic density.",
      "Accepts traffic input in the form of an image or live video.",
      "Uses YOLO for vehicle detection and OpenCV for computer vision-based processing.",
      "Uses Python for backend processing and AI-related operations.",
      "Uses Flask as the backend framework to connect the processing logic with the web application.",
      "Provides a web-based dashboard for visualizing traffic information and analysis results.",
      "The overall workflow is: Traffic Input → Vehicle Detection → Traffic Density Analysis → Signal Timing Decision → Dashboard Visualization."
    ],

    technologies: [
      "Python",
      "Flask",
      "YOLO",
      "OpenCV",
      "JavaScript",
      "HTML",
      "CSS"
    ],

    features: [
      "Traffic image and live-video input",
      "Real-time vehicle detection using YOLO",
      "Vehicle counting and traffic density analysis",
      "Lane-wise traffic condition analysis",
      "Dynamic traffic signal timing",
      "AI-based traffic monitoring",
      "Python and Flask backend",
      "Web-based traffic visualization dashboard"
    ],

    stages: [
      {
        title: "1. Input Stage",
        description: [
          "The system accepts traffic data as an image or live video.",
          "The input represents the current traffic condition that needs to be analyzed."
        ]
      },

      {
        title: "2. Vehicle Detection Stage",
        description: [
          "The traffic image or video is processed using computer vision.",
          "YOLO is used to detect and identify vehicles present in the traffic scene.",
          "The detected vehicle information is passed to the next stage for analysis."
        ]
      },

      {
        title: "3. Traffic Density Analysis",
        description: [
          "The detected vehicles are analyzed to estimate traffic density.",
          "The system evaluates the number and distribution of vehicles in different lanes.",
          "This analysis helps identify lanes experiencing higher traffic."
        ]
      },

      {
        title: "4. Dynamic Signal Decision",
        description: [
          "The system uses the analyzed traffic density to determine the traffic condition.",
          "Signal timing is dynamically decided according to the traffic situation.",
          "Lanes with higher traffic density can receive appropriate priority instead of relying only on fixed signal timings."
        ]
      },

      {
        title: "5. Backend Processing",
        description: [
          "Python is used for the core processing and AI-related operations.",
          "Flask provides the backend framework for connecting the AI processing with the web application.",
          "The backend handles the flow of processed traffic information to the dashboard."
        ]
      },

      {
        title: "6. Web Dashboard",
        description: [
          "The processed traffic information is presented through a web-based dashboard.",
          "The dashboard provides a visual representation of traffic conditions and analysis results.",
          "It makes the AI-generated traffic information easier to monitor and understand."
        ]
      }
    ],

    role: [
      "This was a group project.",
      "My primary contribution was in frontend development.",
      "I worked on designing and developing the web-based traffic dashboard.",
      "I worked on the user interface used to visualize traffic information and analysis results.",
      "I also worked with Python on backend and AI-processing components.",
      "I contributed to connecting the frontend with the backend functionality.",
      "I helped integrate and present the AI-based traffic analysis through the web application."
    ],

    github:
      "https://github.com/Muskan253-verma/Smart-Traffic-Management-System"
  },

  {
    slug: "boutique-management-system",

    title: "Boutique Management System",

    category: "FULL STACK",

    description:
      "A web-based school-uniform management and shopping platform that brings uniforms from different schools together in one place.",

    projectType: "Group Project",

    overview: [
      "Designed as a centralized platform for managing and selling school uniforms online.",
      "The platform allows uniforms from different schools to be made available in one place.",
      "Parents can browse and select required school-uniform products without visiting physical shops.",
      "The system helps reduce the need for parents to stand in long queues at uniform shops.",
      "Users can browse available products and select the items they need.",
      "The platform includes an Add to Cart feature for managing multiple selected products.",
      "An admin interface provides a dedicated area for managing products and system information.",
      "The project combines a user-facing shopping interface with backend management functionality."
    ],

    technologies: [
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript"
    ],

    features: [
      "Centralized school-uniform platform",
      "School-wise uniform availability",
      "User dashboard",
      "Admin dashboard",
      "Product browsing",
      "Add to Cart functionality",
      "Order management",
      "Database-driven product management"
    ],

    stages: [
      {
        title: "1. Product Management",
        description: [
          "Uniform products can be managed through the system.",
          "Product information is stored and managed using the database."
        ]
      },

      {
        title: "2. User Dashboard",
        description: [
          "Users can access the platform through a dedicated dashboard.",
          "The dashboard provides an interface for browsing available uniform products."
        ]
      },

      {
        title: "3. Product Selection",
        description: [
          "Parents can browse the available school-uniform products.",
          "Required products can be selected based on their needs."
        ]
      },

      {
        title: "4. Add to Cart",
        description: [
          "Users can add multiple uniform products to their cart.",
          "The Add to Cart functionality allows selected products to be managed before completing the purchase process."
        ]
      },

      {
        title: "5. Admin Management",
        description: [
          "The system includes a dedicated admin page.",
          "The admin interface provides functionality for managing products and system information."
        ]
      },

      {
        title: "6. Backend and Database",
        description: [
          "PHP is used for backend development.",
          "MySQL is used for storing and managing application data.",
          "The frontend is connected with backend functionality for handling application operations."
        ]
      }
    ],

    role: [
      "This was a group project.",
      "I contributed to both frontend and backend development.",
      "I designed and developed the user dashboard.",
      "I created the admin page for managing the system.",
      "I worked on the backend functionality of the application.",
      "I implemented the Add to Cart feature.",
      "I worked on connecting the frontend interface with backend functionality."
    ],

    github:
      "https://github.com/Muskan253-verma/project"
  },

  {
    slug: "smart-farming",

    title: "Smart Farming",

    category: "IOT",

    description:
      "An IoT-based farm intrusion detection system using sensors and GSM alerts to improve agricultural field security.",

    projectType: "Group Project",

    overview: [
      "An IoT-based security system designed to monitor agricultural fields for possible intrusion.",
      "The system uses sensors to detect movement or unauthorized activity around the protected area.",
      "An ultrasonic sensor is used as part of the intrusion detection mechanism.",
      "Arduino UNO acts as the main controller for processing sensor input.",
      "When an intrusion is detected, the system can trigger an alert through GSM.",
      "The system is designed to provide farmers with timely information about possible intrusion.",
      "The project combines embedded programming, sensors and wireless communication to create an automated monitoring solution."
    ],

    technologies: [
      "Arduino UNO",
      "Embedded C",
      "GSM",
      "Ultrasonic Sensor"
    ],

    features: [
      "Farm intrusion detection",
      "Sensor-based monitoring",
      "Ultrasonic sensor",
      "GSM alert system",
      "Arduino-based control",
      "Automated security monitoring"
    ],

    stages: [
      {
        title: "1. Field Monitoring",
        description: [
          "The system continuously monitors the protected agricultural area.",
          "Sensors are used to detect possible movement or intrusion."
        ]
      },

      {
        title: "2. Intrusion Detection",
        description: [
          "The ultrasonic sensor detects changes or movement within the monitored area.",
          "The sensor data is sent to the Arduino controller for processing."
        ]
      },

      {
        title: "3. Data Processing",
        description: [
          "Arduino UNO processes the sensor input.",
          "The controller determines whether the detected activity indicates a possible intrusion."
        ]
      },

      {
        title: "4. Alert Generation",
        description: [
          "When an intrusion is detected, the system triggers an alert.",
          "The GSM module is used to communicate the alert remotely."
        ]
      },

      {
        title: "5. Farmer Notification",
        description: [
          "The alert allows the farmer to become aware of possible unauthorized activity.",
          "This helps provide a faster response to potential threats."
        ]
      }
    ],

    role: [
      "Worked on the IoT-based system development.",
      "Contributed to sensor integration and embedded system implementation.",
      "Worked with Arduino UNO for system control.",
      "Worked with the ultrasonic sensor for intrusion detection.",
      "Contributed to the GSM-based alert mechanism."
    ],

    github:
      "https://github.com/Muskan253-verma/Smart-Farming"
  },

  {
    slug: "alcohol-detector-engine-locking",

    title: "Alcohol Detector & Engine Locking",

    category: "EMBEDDED / RESEARCH",

    description:
      "An embedded safety system for detecting alcohol and preventing vehicle operation through automatic engine-locking functionality.",

    projectType: "Group Project",

    overview: [
      "Designed as a vehicle safety system that detects alcohol before allowing the vehicle to operate.",
      "The system uses an MQ-3 alcohol sensor to detect alcohol levels.",
      "Arduino Nano is used as the main controller for processing sensor input.",
      "A relay is used as part of the engine-locking mechanism.",
      "The system can prevent the engine from operating when alcohol is detected above the defined threshold.",
      "A fingerprint sensor is incorporated as an additional authentication mechanism.",
      "The project combines alcohol detection, authentication and automatic engine control into a single embedded safety system."
    ],

    technologies: [
      "Arduino Nano",
      "MQ-3 Alcohol Sensor",
      "Relay",
      "Fingerprint Sensor",
      "Embedded C"
    ],

    features: [
      "Alcohol detection",
      "Automatic engine locking",
      "MQ-3 alcohol sensor",
      "Fingerprint authentication",
      "Arduino-based control",
      "Vehicle safety monitoring"
    ],

    stages: [
      {
        title: "1. User Authentication",
        description: [
          "The fingerprint sensor is used to authenticate the user.",
          "The authentication mechanism provides an additional security layer before vehicle operation."
        ]
      },

      {
        title: "2. Alcohol Detection",
        description: [
          "The MQ-3 sensor checks for the presence of alcohol.",
          "The sensor provides input to the Arduino Nano for further processing."
        ]
      },

      {
        title: "3. Alcohol Level Processing",
        description: [
          "Arduino Nano processes the sensor readings.",
          "The system compares the detected alcohol level with the defined threshold."
        ]
      },

      {
        title: "4. Engine Control",
        description: [
          "If alcohol is detected above the defined threshold, the engine-locking mechanism is activated.",
          "The relay is used to control the engine-related circuit."
        ]
      },

      {
        title: "5. Safety Response",
        description: [
          "The system prevents vehicle operation when the safety condition is not satisfied.",
          "This provides an automated safety mechanism against drunk driving."
        ]
      }
    ],

    role: [
      "Worked on the embedded system design and development.",
      "Contributed to the integration of the MQ-3 alcohol sensor.",
      "Worked with Arduino Nano for system control and processing.",
      "Contributed to the relay-based engine-locking mechanism.",
      "Worked with the fingerprint sensor integration.",
      "Contributed to the overall safety and control logic of the system."
    ],

    github:
      "https://github.com/Muskan253-verma/Alcohol-Detector-Engine-Locking"
  }
];


function ProjectDetails() {
  const { slug } = useParams();

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return (
      <main>
        <section className="section">
          <div className="container">

            <h1>Project Not Found</h1>

            <Link to="/" className="back-button">
              <FaArrowLeft />
              Back to Portfolio
            </Link>

          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="project-details-page">

      <section className="section">

        <div className="container">

          <Link to="/" className="back-button">
            <FaArrowLeft />
            Back to Portfolio
          </Link>


          {/* Project Header */}

          <div className="project-details-header">

            <span className="project-category">
              {project.category}
            </span>

            <h1>{project.title}</h1>

            <p className="project-details-intro">
              {project.description}
            </p>

          </div>


          {/* Project Details */}

          <div className="project-details-content">


            {/* Project Type */}

            <div className="details-section">

              <h2>Project Type</h2>

              <ul>
                <li>{project.projectType}</li>
              </ul>

            </div>


            {/* About Project */}

            <div className="details-section">

              <h2>About the Project</h2>

              <ul>

                {project.overview.map(
                  (point, index) => (
                    <li key={index}>
                      {point}
                    </li>
                  )
                )}

              </ul>

            </div>


            {/* How the System Works */}

            <div className="details-section">

              <h2>How the System Works</h2>

              {project.stages.map((stage) => (

                <div
                  className="project-stage"
                  key={stage.title}
                >

                  <h3>
                    {stage.title}
                  </h3>

                  <ul>

                    {stage.description.map(
                      (point, index) => (
                        <li key={index}>
                          {point}
                        </li>
                      )
                    )}

                  </ul>

                </div>

              ))}

            </div>


            {/* Key Features */}

            <div className="details-section">

              <h2>Key Features</h2>

              <ul>

                {project.features.map(
                  (feature, index) => (
                    <li key={index}>
                      {feature}
                    </li>
                  )
                )}

              </ul>

            </div>


            {/* Technologies */}

            <div className="details-section">

              <h2>Technologies Used</h2>

              <div className="tech-tags">

                {project.technologies.map(
                  (technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  )
                )}

              </div>

            </div>


            {/* My Role */}

            <div className="details-section">

              <h2>My Role</h2>

              <ul>

                {project.role.map(
                  (point, index) => (
                    <li key={index}>
                      {point}
                    </li>
                  )
                )}

              </ul>

            </div>


            {/* Project Actions */}

            <div className="project-details-actions">

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="contact-button primary"
              >

                <FaGithub />

                View on GitHub

              </a>
<a
  href={`/#project-${project.slug}`}
  className="outline-button"
>
  Back to Projects
</a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default ProjectDetails;