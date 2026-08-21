import { useEffect, useLayoutEffect, useState } from "react";
import { colors } from "./style";

function ImageCarousel({ images, alt }) {
  const count = images.length;
  const slides = count > 1 ? [images[count - 1], ...images, images[0]] : images;
  const [position, setPosition] = useState(1);
  const [animate, setAnimate] = useState(true);
  const [visible, setVisible] = useState(
    typeof document === "undefined" ? true : !document.hidden
  );

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (count <= 1 || !visible) return undefined;
    const id = setInterval(() => {
      setAnimate(true);
      setPosition((current) => current + 1);
    }, 5000);
    return () => clearInterval(id);
  }, [count, position, visible]);

  useLayoutEffect(() => {
    if (animate) return undefined;
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimate(true));
    });
    return () => cancelAnimationFrame(frame);
  }, [animate]);

  const logicalIndex = () => {
    if (position === 0) return count - 1;
    if (position === count + 1) return 0;
    return position - 1;
  };

  const goTo = (nextLogical) => {
    setAnimate(true);
    setPosition(nextLogical + 1);
  };

  const handleTransitionEnd = () => {
    if (position >= slides.length - 1) {
      setAnimate(false);
      setPosition(1);
    } else if (position === 0) {
      setAnimate(false);
      setPosition(count);
    }
  };

  if (count === 0) {
    return null;
  }

  if (count === 1) {
    return (
      <img src={images[0]} alt={alt} className="carousel-image" style={styles.image} />
    );
  }

  const active = logicalIndex();

  return (
    <div style={styles.carousel}>
      <div style={styles.viewport}>
        <div
          onTransitionEnd={handleTransitionEnd}
          style={{
            ...styles.track,
            width: `${slides.length * 100}%`,
            transform: `translateX(-${(position * 100) / slides.length}%)`,
            transition: animate ? "transform 0.5s ease-in-out" : "none",
          }}
        >
          {slides.map((src, i) => (
            <img
              key={`${src}-${i}`}
              src={src}
              alt={`${alt} ${i === 0 ? count : i === slides.length - 1 ? 1 : i} of ${count}`}
              className="carousel-image"
              style={{
                ...styles.slide,
                width: `${100 / slides.length}%`,
              }}
            />
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-label="Previous image"
        onClick={() => {
          setAnimate(true);
          setPosition((current) => current - 1);
        }}
        style={{ ...styles.arrow, ...styles.arrowLeft }}
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next image"
        onClick={() => {
          setAnimate(true);
          setPosition((current) => current + 1);
        }}
        style={{ ...styles.arrow, ...styles.arrowRight }}
      >
        ›
      </button>
      <div style={styles.dots}>
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={`Show image ${i + 1}`}
            onClick={() => goTo(i)}
            style={{
              ...styles.dot,
              backgroundColor: i === active ? colors.accent : colors.text,
              opacity: i === active ? 1 : 0.45,
            }}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  carousel: {
    position: "relative",
    marginBottom: "1.5rem",
  },
  viewport: {
    overflow: "hidden",
    borderRadius: "8px",
  },
  track: {
    display: "flex",
  },
  slide: {
    height: "420px",
    objectFit: "cover",
    flexShrink: 0,
    display: "block",
  },
  image: {
    width: "100%",
    height: "420px",
    objectFit: "cover",
    borderRadius: "8px",
    display: "block",
  },
  arrow: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    width: "2.25rem",
    height: "2.25rem",
    border: "none",
    borderRadius: "50%",
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    color: colors.text,
    fontSize: "1.75rem",
    lineHeight: 1,
    cursor: "pointer",
    zIndex: 1,
  },
  arrowLeft: {
    left: "0.75rem",
  },
  arrowRight: {
    right: "0.75rem",
  },
  dots: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: "0.75rem",
    display: "flex",
    justifyContent: "center",
    gap: "0.45rem",
    zIndex: 1,
  },
  dot: {
    width: "0.65rem",
    height: "0.65rem",
    padding: 0,
    border: "none",
    borderRadius: "50%",
    cursor: "pointer",
  },
};

export default ImageCarousel;
