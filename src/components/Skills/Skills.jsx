import "./Skills.css";

function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>

      <table className="skills-table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Technologies</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frontend</td>
            <td>HTML, CSS, JavaScript, React</td>
          </tr>
          <tr>
            <td>Backend</td>
            <td>Node.js, Express, MongoDB</td>
          </tr>
          <tr>
            <td>Tools</td>
            <td>Git, GitHub, Canva, Figma</td>
          </tr>
          <tr>
            <td>Others</td>
            <td>Java, C, Python</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}

export default Skills;
