export default function SiteFooter() {
  return (
    <footer>
      <div className="footer-contact">
        85/1 B, Dutugamunu Street, Kohuwala &nbsp;|&nbsp;{" "}
        <a href="mailto:info@alnoorceylon.org">info@alnoorceylon.org</a>
        &nbsp;|&nbsp; <a href="tel:+94112815922">+94 11 281 5922</a>
      </div>
      <div className="footer-contact">
        Mobile: <a href="tel:+94777377754">+94 77 737 7754</a> &nbsp;|&nbsp;{" "}
        <a href="tel:+94715534755">+94 71 553 4755</a> &nbsp;|&nbsp;{" "}
        <a href="tel:+94777900003">+94 77 790 0003</a>
      </div>
      <div className="footer-social-links">
        <a
          href="https://www.instagram.com/alnoorcharity.lk/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-instagram" aria-hidden="true" /> Instagram
        </a>
        <a
          href="https://www.facebook.com/profile.php?id=61591173874755&mibextid=wwXIfr"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-facebook" aria-hidden="true" /> Facebook
        </a>
      </div>
      <p>
        &copy; {new Date().getFullYear()} Al-Noor Charity Organization - Sri
        Lanka. All Rights Reserved.
      </p>
    </footer>
  );
}
