import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getLinkIcon } from "./linkIcons";
import ImageCarousel from "./ImageCarousel";
import {
  colors,
  sectionStyle,
  headingStyle,
  textStyle,
  tagStyle,
} from "./style";

const youtubeUrl =
  /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/;

function ItemMedia({ item }) {
  const youtubeId = item.video?.match(youtubeUrl)?.[1];

  if (youtubeId) {
    return (
      <div style={styles.videoFrame}>
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&playsinline=1&rel=0`}
          title={`${item.title} gameplay video`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          style={styles.iframe}
        />
      </div>
    );
  }

  if (item.video) {
    return (
      <video
        src={item.video}
        poster={item.image}
        controls
        playsInline
        muted
        loop
        autoPlay
        style={styles.media}
      />
    );
  }

  return (
    <ImageCarousel
      key={item.slug}
      images={item.images ?? [item.image]}
      alt={item.title}
    />
  );
}

function ItemPage({ getItem, backTo, backLabel }) {
  const { slug } = useParams();
  const item = getItem(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!item) {
    return <Navigate to="/" replace />;
  }

  return (
    <section style={sectionStyle}>
      <Link to={backTo} style={styles.back}>
        ← {backLabel}
      </Link>
      <h1 style={styles.heading}>{item.title}</h1>
      <p style={styles.date}>{item.date}</p>
      <div style={styles.tags}>
        {item.tags.map((tag) => (
          <span key={tag} style={tagStyle}>{tag}</span>
        ))}
      </div>
      <ItemMedia item={item} />
      {item.links.length > 0 && (
        <div style={styles.links}>
          {item.links.map((link) => {
            const Icon = getLinkIcon(link.icon);
            return (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                style={styles.iconLink}
              >
                <Icon size={24} />
              </a>
            );
          })}
        </div>
      )}
      {item.description.split("\n\n").map((paragraph, index) => (
        <p key={index} className="justified-text" style={styles.description}>
          {paragraph}
        </p>
      ))}
    </section>
  );
}

const styles = {
  back: {
    display: "inline-block",
    color: colors.accent,
    textDecoration: "none",
    marginBottom: "1.5rem",
  },
  heading: {
    ...headingStyle,
    textAlign: "left",
    marginBottom: "0.1rem",
  },
  date: {
    textAlign: "left",
    marginTop: "0rem",
    marginBottom: "0.5rem",
    color: colors.text,
  },
  tags: {
    display: "flex",
    gap: "0.75rem",
    flexWrap: "wrap",
    marginBottom: "1.5rem",
  },
  media: {
    width: "100%",
    height: "420px",
    objectFit: "cover",
    borderRadius: "8px",
    display: "block",
    marginBottom: "1.5rem",
    backgroundColor: "#000",
  },
  videoFrame: {
    width: "100%",
    aspectRatio: "16 / 9",
    borderRadius: "8px",
    overflow: "hidden",
    marginBottom: "1.5rem",
    backgroundColor: "#000",
  },
  iframe: {
    width: "100%",
    height: "100%",
    border: "none",
    display: "block",
  },
  links: {
    display: "flex",
    gap: "1.25rem",
    flexWrap: "wrap",
    marginBottom: "1.5rem",
    marginTop: "-0.25rem",
    justifyContent: "flex-start",
  },
  iconLink: {
    color: colors.accent,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: `1px solid ${colors.accent}`,
    borderRadius: "50%",
    width: "2.5rem",
    height: "2.5rem",
  },
  description: {
    ...textStyle,
    marginBottom: "1rem",
    textAlign: "justify",
    hyphens: "none",
  },
};

export default ItemPage;
