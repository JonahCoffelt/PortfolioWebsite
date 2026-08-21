import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { colors, font, navBackground } from "./style";

function Navbar() {
    const navRef = useRef(null);

    useEffect(() => {
      const nav = navRef.current;
      if (!nav) return;

      const setNavHeight = () => {
        document.documentElement.style.setProperty(
          "--nav-height",
          `${nav.offsetHeight}px`
        );
      };

      setNavHeight();
      const observer = new ResizeObserver(setNavHeight);
      observer.observe(nav);
      return () => observer.disconnect();
    }, []);

    return (
      <nav ref={navRef} style={styles.nav}>
        <ul style={styles.navLinks}>
          <li><Link to="/#about" style={styles.link}>About</Link></li>
          <li><Link to="/#projects" style={styles.link}>Projects</Link></li>
          <li><Link to="/#games" style={styles.link}>Games</Link></li>
          <li><Link to="/#experience" style={styles.link}>Experience</Link></li>
          <li><Link to="/#contact" style={styles.link}>Contact</Link></li>
        </ul>
      </nav>
    );
  }
  
  const styles = {
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "1rem 2rem",
      backgroundColor: navBackground,
      width: "100%",
      maxWidth: "100%",
      boxSizing: "border-box",
    },
    logo: {
      color: colors.text,
      fontWeight: "bold",
      fontSize: "1.2rem",
      textDecoration: "none",
    },
    navLinks: {
      display: "flex",
      listStyle: "none",
      gap: "1.5rem",
      margin: 0,
      padding: 0,
    },
    link: {
      color: colors.text,
      textDecoration: "none",
      fontSize: font.navSize,
    },
  };
  
  export default Navbar;