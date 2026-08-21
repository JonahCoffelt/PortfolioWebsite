export const colors = {
  bg: "#2d353b",
  nav: "#232a2e",
  card: "#333c43",
  text: "#e3e3e3",
  accent: "#a7c080",
  secondary: "#dbbc7f",
};

export const opacity = {
  nav: 0.8,
  section: 0.45,
};

function withAlpha(hex, alpha) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export const navBackground = withAlpha(colors.nav, opacity.nav);
export const sectionBackground = withAlpha(colors.card, opacity.section);

export const hero = {
  contentOffset: "-2rem",
};

export const font = {
  family: '"Inter", sans-serif',
  google:
    "https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap",
  navSize: "1.5rem",
  headingSize: "3rem",
  textSize: "1.25rem",
};

export const sectionStyle = {
  padding: "4rem 2rem",
  maxWidth: "900px",
  margin: "0 auto",
};

export const headingStyle = {
  textAlign: "center",
  marginBottom: "1.5rem",
  fontSize: font.headingSize,
};

export const textStyle = {
  fontSize: font.textSize,
};

export const tagStyle = {
  border: `1px solid ${colors.accent}`,
  borderRadius: "999px",
  padding: "0.4rem 1rem",
  fontSize: "0.9rem",
};

export const pageStyle = {
  position: "relative",
  backgroundColor: colors.bg,
  color: colors.text,
  fontFamily: font.family,
  minHeight: "100vh",
};

export const pageBgStyle = {
  position: "fixed",
  inset: "-20px",
  backgroundImage: "url(/bg.png)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  opacity: 0.2,
  filter: "blur(15px)",
  pointerEvents: "none",
  zIndex: 0,
};
