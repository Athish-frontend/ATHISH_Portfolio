import "./Footer.css";
import mailIcon from "../../assets/image/email.png";
import githubIcon from "../../assets/image/github.png";
import linkedinIcon from "../../assets/image/linkedin.png";

function Footer() {
  return (
    <footer>
      <div className="social-links">
        <a href="mailto:charmingathish01@gmail.com" className="social-link">
          <img src={mailIcon} alt="Mail" />
        </a>
        <a href="https://github.com/Athish-frontend" target="_blank" rel="noopener noreferrer" className="social-link">
          <img src={githubIcon} alt="Github" />
        </a>
        <a href="https://www.linkedin.com/in/athisha/" target="_blank" rel="noopener noreferrer" className="social-link">
          <img src={linkedinIcon} alt="Linkedin" />
        </a>
      </div>
      <p>© 2026 <strong>Athish</strong> | Full Stack Developer</p>
    </footer>
  );
}

export default Footer;
