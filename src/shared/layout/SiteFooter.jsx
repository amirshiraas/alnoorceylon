import { socialLinks } from "../socialLinks.js";
import AAACredit from "./AAACredit.jsx";

export default function SiteFooter() {
  return (
    <footer>
      <div className="footer-contact">
        85/1 B, Dutugamunu Street, Kohuwala &nbsp;|&nbsp;{" "}
        <a href="mailto:info@alnoorceylon.org">info@alnoorceylon.org</a>
        &nbsp;|&nbsp; <a href="tel:+94112815922">+94 11 281 5922</a>
      </div>
      <div className="footer-contact">
        WhatsApp:{" "}
        <a
          href="https://wa.me/94723331442"
          target="_blank"
          rel="noopener noreferrer"
        >
          +94 72 333 1442
        </a>
      </div>
      <div className="footer-contact">
        Mobile: <a href="tel:+94777377754">+94 77 737 7754</a> &nbsp;|&nbsp;{" "}
        <a href="tel:+94777900003">+94 77 790 0003</a>
      </div>
      <div className="footer-social-links">
        {socialLinks.map((link) => (
          <a
            href={link.href}
            key={link.name}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className={link.icon} aria-hidden="true" /> {link.name}
          </a>
        ))}
      </div>
      <p>
        &copy; {new Date().getFullYear()} Al-Noor Charity Association - Sri
        Lanka. All Rights Reserved.
      </p>
      <AAACredit />
    </footer>
  );
}
