import { colors, sectionStyle, hero } from "./style";

function Hero() {
  return (
    <section id="home" className="hero" style={styles.section}>
      <div className="hero-content" style={styles.content}>
        <div className="hero-text" style={styles.textContent}>
          <h1 className="hero-name rise" style={styles.name}>Hi, I'm Jonah</h1>
          <div className="hero-descriptors rise rise-2" style={styles.descriptors}>
            <span style={styles.tag}>Computer Science</span>
            <span style={styles.tag}>ML Researcher</span>
            <span style={styles.tag}>Graphics Programmer</span>
            <span style={styles.tag}>Philosopher</span>
            <span style={styles.tag}>Mathematician</span>
            <span style={styles.tag}>Musician</span>
          </div>
        </div>
        <img src="/pfp.png" alt="Jonah Coffelt" className="hero-image rise rise-3" style={styles.image} />
      </div>
    </section>
  );
}

const styles = {
  section: {
    ...sectionStyle,
    height: "calc(100vh - var(--nav-height, 0px))",
    display: "flex",
    alignItems: "center",
  },
  content: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "2rem",
    width: "100%",
    transform: `translateY(${hero.contentOffset})`,
  },
  textContent: {
    flex: "1 1 300px",
  },
  name: {
    fontSize: "4.5rem",
    marginBottom: "1rem",
  },
  descriptors: {
    display: "flex",
    gap: "0.75rem",
    flexWrap: "wrap",
  },
  tag: {
    border: `1px solid ${colors.accent}`,
    borderRadius: "999px",
    padding: "0.4rem 1rem",
    fontSize: "0.9rem",
  },
  image: {
    width: "320px",
    height: "320px",
    borderRadius: "50%",
    border: `3px solid ${colors.accent}`,
    objectFit: "cover",
    flex: "0 0 auto",
  },
};

export default Hero;