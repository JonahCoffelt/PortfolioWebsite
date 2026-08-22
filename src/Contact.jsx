import { colors, sectionStyle, headingStyle, textStyle } from "./style";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { useReveal } from "./useReveal";

function Contact() {
  const [revealRef, revealClass] = useReveal();

  return (
    <section id="contact" ref={revealRef} className={revealClass} style={sectionStyle}>
      <h2 style={headingStyle}>Contact</h2>
      <div style={styles.links}>
        <a href="mailto:coffelt.jonah@tamu.edu" style={styles.link} target="_blank" rel="noopener noreferrer">
          <FaEnvelope size={24} />
        </a>
        <a href="https://github.com/JonahCoffelt" style={styles.link} target="_blank" rel="noopener noreferrer">
          <FaGithub size={24} />
        </a>
        <a href="https://www.linkedin.com/in/jonah-coffelt-110131296" style={styles.link} target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={24} />
        </a>
      </div>
    </section>
  );
}

const styles = {
  text: {
    ...textStyle,
    marginTop: "0.5rem",
    marginBottom: "1.5rem",
    textAlign: "center",
  },
  links: {
    display: "flex",
    justifyContent: "center",
    gap: "1.5rem",
  },
  link: {
    color: colors.accent,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: `1px solid ${colors.accent}`,
    borderRadius: "50%",
    width: "48px",
    height: "48px",
  },
};

export default Contact;