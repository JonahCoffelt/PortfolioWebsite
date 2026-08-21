import {
  FaGithub,
  FaYoutube,
  FaLinkedin,
  FaGlobe,
  FaItchIo,
  FaSteam,
  FaTwitter,
  FaEnvelope,
  FaLink,
} from "react-icons/fa";

export const linkIcons = {
  github: FaGithub,
  youtube: FaYoutube,
  linkedin: FaLinkedin,
  website: FaGlobe,
  globe: FaGlobe,
  itch: FaItchIo,
  steam: FaSteam,
  twitter: FaTwitter,
  x: FaTwitter,
  email: FaEnvelope,
  link: FaLink,
};

export function getLinkIcon(name) {
  return linkIcons[name?.toLowerCase()] ?? FaLink;
}
