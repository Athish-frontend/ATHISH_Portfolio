import "./Hero.css";
import profile from "../../assets/image/athish.jpeg"

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Hi, I'm Athish 👋</h1>
        <h2>Full Stack Developer</h2>
        <p>
          Turning complex workflows into intuitive, high-performance web
          experiences.
        </p>
        <a href="#projects" className="hero-btn">View Projects</a>
      </div>

      <div className="hero-image">
        <img src={profile} alt="Athish profile" />
      </div>
    </section>
  );
}

export default Hero;
