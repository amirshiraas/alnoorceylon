import { socialLinks } from "../../shared/socialLinks.js";

export default function ContactSection({
  message = "Contact us to learn more about how you can help.",
  showSocialLinks = false,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name"));
    const email = String(formData.get("email"));
    const messageText = String(formData.get("message"));
    const body = `Name: ${name}\nEmail: ${email}\n\n${messageText}`;
    window.location.href = `mailto:info@alnoorceylon.org?subject=${encodeURIComponent(
      `Website enquiry from ${name}`,
    )}&body=${encodeURIComponent(body)}`;
    event.currentTarget.reset();
  }

  return (
    <section id="contact" className="contact">
      <div className="section-title">
        <h2>Get in Touch</h2>
        <p>{message}</p>
      </div>

      <div className="contact-container">
        <ul className="contact-info">
          <li>
            <i className="fas fa-map-marker-alt" aria-hidden="true" />
            <span>85/1 B, Dutugamunu Street, Kohuwala, Sri Lanka</span>
          </li>
          <li>
            <i className="fas fa-envelope" aria-hidden="true" />
            <a href="mailto:info@alnoorceylon.org">info@alnoorceylon.org</a>
          </li>
          <li>
            <i className="fas fa-phone" aria-hidden="true" />
            <span>Tel:</span>
            <a href="tel:+94112815922">+94 11 281 5922</a>
          </li>
          {showSocialLinks && (
            <li className="contact-inline-row">
              <i className="fas fa-share-alt" aria-hidden="true" />
              <span className="contact-inline-links contact-social-links">
                {socialLinks.map((link) => (
                  <a
                    href={link.href}
                    key={link.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className={link.icon} aria-hidden="true" />
                    {link.name}
                  </a>
                ))}
              </span>
            </li>
          )}
          <li className="contact-inline-row">
            <i className="fas fa-mobile-alt" aria-hidden="true" />
            <span>Mobile:</span>
            <span className="contact-inline-links">
              <a href="tel:+94777377754">+94 77 737 7754</a>
              <a href="tel:+94777900003">+94 77 790 0003</a>
            </span>
          </li>
          <li className="contact-inline-row">
            <i className="fab fa-whatsapp" aria-hidden="true" />
            <span>WhatsApp:</span>
            <span className="contact-inline-links">
              <a
                href="https://wa.me/94723331442"
                target="_blank"
                rel="noopener noreferrer"
              >
                +94 72 333 1442
              </a>
            </span>
          </li>
        </ul>

        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message..."
            rows="5"
          />
          <button type="submit" className="btn-main">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
