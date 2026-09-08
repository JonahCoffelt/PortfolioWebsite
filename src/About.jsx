import { colors, sectionStyle, headingStyle, textStyle, sectionBackground } from "./style";
import { useReveal } from "./useReveal";

const leftPhotos = [
  { src: "/me-ruya-headphones.jpg", rotate: "-12deg", width: 170, nudge: "0.75rem", nudgeY: "0.75rem", nudgePhone: "-1.0rem", nudgeYPhone: "0.0rem", rotatePhone: "0deg" },
  { src: "/me-oyster.jpg", rotate: "8deg", width: 155, nudge: "-0.5rem", nudgeY: "0.0rem", nudgePhone: "0.5rem", nudgeYPhone: "2.0rem", rotatePhone: "0.0deg" },
];

const rightPhotos = [
  { src: "/me-venice-aura.jpg", rotate: "11deg", width: 165, nudge: "1rem", nudgeY: "0.75rem", nudgePhone: "-1.0rem", nudgeYPhone: "0.0rem", rotatePhone: "-18deg" },
  { src: "/me-guitar.jpg", rotate: "-4deg", width: 175, nudge: "-0.35rem", nudgeY: "0.0rem", nudgePhone: "1.0rem", nudgeYPhone: "2.0rem", rotatePhone: "18.0deg" },
];

function Photo({ src, rotate, width, nudge, nudgeY, nudgePhone = "0", nudgeYPhone = "0", rotatePhone = "0deg" }) {
  return (
    <img
      src={src}
      alt=""
      className="about-photo"
      style={{
        ...styles.photo,
        width: `${width}px`,
        height: `${Math.round(width * 1.25)}px`,
        "--rotate": rotate,
        "--rotate-phone": rotatePhone,
        "--nudge-x": nudge,
        "--nudge-y": nudgeY,
        "--nudge-x-phone": nudgePhone,
        "--nudge-y-phone": nudgeYPhone,
      }}
    />
  );
}

function About() {
  const allPhotos = [...leftPhotos, ...rightPhotos];
  const [revealRef, revealClass] = useReveal();

  return (
    <div
      className={`about-wrapper ${revealClass}`}
      ref={revealRef}
      style={styles.wrapper}
    >
      <div className="about-side" style={{ ...styles.side, ...styles.sideLeft }}>
        {leftPhotos.map((photo) => (
          <Photo key={photo.src} {...photo} />
        ))}
      </div>

      <section id="about" style={sectionStyle}>
        <div style={styles.card}>
          <h2 style={headingStyle}>About Me</h2>
          <p className="justified-text" style={styles.text}>
            I am a student at Texas A&M with a 4.0 GPA, pursuing a degree in computer science with minors in mathematics and philosophy. My primary interests are graphics programming, machine learning, game development, and algorithms. I serve as the Vice President of The Texas A&M Game Developers, organizing weekly meetings and building industry connections. I recently started a research position at the DIVE lab, with my work focusing on developing diffusion language models as an alternative to autoregressive models for LLMs. I play clarinet with the A&M Symphonic Winds, and in my free time I play guitar, piano, and trumpet. I love to travel, and my favorite places I’ve visited are Banff, Rio, and Venice. 
          </p>
        </div>

        <div className="about-photos-phone">
          {allPhotos.map((photo) => (
            <Photo key={`phone-${photo.src}`} {...photo} />
          ))}
        </div>
      </section>

      <div className="about-side" style={{ ...styles.side, ...styles.sideRight }}>
        {rightPhotos.map((photo) => (
          <Photo key={photo.src} {...photo} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "grid",
    gridTemplateColumns: "1fr minmax(0, 900px) 1fr",
    alignItems: "center",
    overflow: "visible",
  },
  side: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: "1.75rem",
    minWidth: 0,
  },
  sideLeft: {
    alignItems: "flex-end",
    paddingRight: "0.5rem",
  },
  sideRight: {
    alignItems: "flex-start",
    paddingLeft: "0.5rem",
  },
  photo: {
    objectFit: "cover",
    flexShrink: 0,
    borderRadius: "3px",
    padding: "6px 6px 16px",
    backgroundColor: colors.text,
    boxShadow: "0 10px 24px rgba(0, 0, 0, 0.45)",
  },
  card: {
    backgroundColor: sectionBackground,
    borderRadius: "1rem",
    padding: "2rem",
  },
  text: {
    ...textStyle,
    textAlign: "justify",
    hyphens: "none",
  },
};

export default About;
