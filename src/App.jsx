import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import ProjectPage from "./ProjectPage";
import GamePage from "./GamePage";
import ExperiencePage from "./ExperiencePage";
import { colors, font, pageStyle, pageBgStyle } from "./style";

function App() {
  useEffect(() => {
    document.body.style.backgroundColor = colors.bg;
    document.body.style.color = colors.text;
    document.body.style.fontFamily = font.family;

    if (!document.getElementById("google-font")) {
      const preconnectGoogle = document.createElement("link");
      preconnectGoogle.rel = "preconnect";
      preconnectGoogle.href = "https://fonts.googleapis.com";
      document.head.appendChild(preconnectGoogle);

      const preconnectGstatic = document.createElement("link");
      preconnectGstatic.rel = "preconnect";
      preconnectGstatic.href = "https://fonts.gstatic.com";
      preconnectGstatic.crossOrigin = "anonymous";
      document.head.appendChild(preconnectGstatic);

      const stylesheet = document.createElement("link");
      stylesheet.id = "google-font";
      stylesheet.rel = "stylesheet";
      stylesheet.href = font.google;
      document.head.appendChild(stylesheet);
    }
  }, []);

  return (
    <div style={pageStyle}>
      <div style={pageBgStyle} aria-hidden="true" />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="/games/:slug" element={<GamePage />} />
          <Route path="/experience/:slug" element={<ExperiencePage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
