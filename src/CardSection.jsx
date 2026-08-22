import { Link } from "react-router-dom";
import { sectionStyle, headingStyle, textStyle, sectionBackground, tagStyle } from "./style";
import { useReveal } from "./useReveal";

function CardSection({ id, title, items, pathPrefix, columns = 1 }) {
  const twoUp = columns === 2;
  const [revealRef, revealClass] = useReveal();

  return (
    <section id={id} ref={revealRef} className={revealClass} style={sectionStyle}>
      <h2 style={headingStyle}>{title}</h2>
      <div className={twoUp ? "card-grid-two" : undefined} style={twoUp ? styles.gridTwo : styles.grid}>
        {items.map((item, index) => (
          <Link
            className="project-card"
            to={`${pathPrefix}/${item.slug}`}
            style={{
              ...styles.card,
              flexDirection: twoUp ? "column" : index % 2 === 0 ? "row" : "row-reverse",
            }}
            key={item.slug}
          >
            <img
              src={item.image}
              alt={item.title}
              style={twoUp ? styles.imageTwo : styles.image}
            />
            <div style={twoUp ? styles.cardTextTwo : styles.cardText}>
              <h3>{item.title}</h3>
              <p style={textStyle}>{item.summary}</p>
              <div style={styles.tags}>
                {item.tags.map((tag) => (
                  <span key={tag} style={tagStyle}>{tag}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

const styles = {
  grid: {
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
    marginTop: "1.5rem",
  },
  gridTwo: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "2rem",
    marginTop: "1.5rem",
  },
  card: {
    display: "flex",
    flexWrap: "wrap",
    backgroundColor: sectionBackground,
    border: "1px solid #ddd",
    borderRadius: "8px",
    overflow: "hidden",
    color: "inherit",
    textDecoration: "none",
    cursor: "pointer",
    position: "relative",
  },
  image: {
    width: "300px",
    flex: "1 1 300px",
    height: "220px",
    objectFit: "cover",
  },
  imageTwo: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },
  cardText: {
    flex: "2 1 300px",
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
  },
  cardTextTwo: {
    flex: "1 1 auto",
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
  },
  tags: {
    display: "flex",
    gap: "0.75rem",
    flexWrap: "wrap",
    marginTop: "auto",
    paddingTop: "1rem",
  },
};

export default CardSection;
