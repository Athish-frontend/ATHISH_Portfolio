import "./Projects.css";

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="projects-container">
        <div className="project-card">
          <h3>Background Color Changer (Chrome Extension)</h3>
          <p>
            Developed a Chrome extension that enhances user experience by enabling
            dynamic background color customization across any website using an
            intuitive floating toggle button. Features include a color palette,
            smooth transitions, reset functionality, and persistent user settings
            using Chrome Storage. Built with JavaScript, HTML, CSS, and Manifest V3,
            showcasing strong skills in DOM manipulation and Chrome Extension APIs.
          </p>
          <a
            href="https://github.com/Athish-frontend/Chrome-Extension-BackGround-Color-"
            target="_blank"
            rel="noopener noreferrer"
          >
            See Code
          </a>
        </div>

        <div className="project-card">
          <h3>AI Image Generator (React.JS & Hugging Face API)</h3>
          <p>
            Built a responsive AI image generator using React.js that converts text
            prompts into high-quality images via the Hugging Face Inference API.
            Implemented component-based UI, real-time rendering, and robust API
            response handling including 200 (success), 404 (not found), and 500
            (server error) states to ensure a smooth user experience.
          </p>
          <a
            href="https://github.com/Athish-frontend/Image-Generator"
            target="_blank"
            rel="noopener noreferrer"
          >
            See Code
          </a>
        </div>

        <div className="project-card">
          <h3>Quiz Website (Basic Website with React.JS)</h3>
          <p>
            Created a basic quiz website to learn and apply component-based
            development concepts. Each section was built as a reusable component
            and combined into a complete application, strengthening fundamentals
            in UI structuring, component reuse, and simple state flow management.
          </p>
          <a
            href="https://github.com/Athish-frontend/Quiz_Website"
            target="_blank"
            rel="noopener noreferrer"
          >
            See Code
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
