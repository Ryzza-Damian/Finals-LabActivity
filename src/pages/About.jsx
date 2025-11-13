import { skills } from "../data";

export default function About() {
  return (
    <section className="about">
      <h2>About Me</h2>
      <p>
        I'm a passionate front-end developer focused on crafting clean, responsive,
        and user-friendly web interfaces. I enjoy building beautiful experiences
        with React and constantly learning new technologies.
      </p>
      <h2>Personal Information</h2>
      <p>
        Name: Ryzza Miel Damian<br />
        Age: 20 years old<br />
        Location: Cabuyao, Laguna <br />
        Education: Bachelor of Science in Computer Science<br />
        Interests: Gaming, Web Development
      </p>
      <h3>Skills</h3>
      <ul className="skills-list no-bullets">
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}