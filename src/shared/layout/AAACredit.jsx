// "AAA Digital Labs" credit shown at the very bottom of the site footer.
// Self-contained: inline SVGs only (no icon fonts or external requests) and
// its own .aaa-credit styles in style.css.

const AAA_INSTAGRAM_URL = "https://www.instagram.com/aaadigital.labs";
const AAA_FACEBOOK_URL =
  "https://www.facebook.com/share/1JWTVLeErs/?mibextid=wwXIfr";

const linkProps = { target: "_blank", rel: "noopener noreferrer" };

function AAALogo() {
  // Traced from the AAA Digital Labs logo; fills with the footer text colour.
  return (
    <svg
      className="aaa-credit__logo"
      viewBox="0 0 631 232"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fillRule="evenodd"
        d="M2.6 229.3C2.1 228.8 6.2 220.6 19.1 196.4C23.4 188.3 33.1 170.1 47.5 143.0C52.9 132.8 65.3 109.7 75.0 91.5C84.7 73.3 95.3 53.5 98.5 47.5C101.7 41.5 105.1 35.1 106.0 33.5C111.8 23.0 114.1 18.9 116.4 14.3C119.9 7.7 121.6 6.2 123.4 8.1C124.2 8.9 131.8 22.5 140.5 38.5C149.1 54.5 158.6 71.8 161.5 77.0C164.3 82.2 171.3 95.0 177.0 105.5C182.7 116.0 191.1 131.3 195.6 139.7C200.2 148.0 204.0 155.3 204.0 155.8C204.0 157.2 197.1 169.3 195.8 170.1C195.3 170.4 190.3 171.2 184.7 171.9C132.7 177.9 82.4 193.2 23.5 220.7C4.2 229.8 3.4 230.1 2.6 229.3ZM173.1 226.8C173.8 225.5 177.7 218.9 181.8 212.0C189.7 198.8 200.5 180.5 215.0 155.5C236.2 118.8 294.0 21.6 303.2 7.0C307.4 0.4 307.4 0.3 316.3 16.2C317.6 18.5 324.6 30.9 331.7 43.5C357.7 89.6 378.3 127.2 378.4 128.8C378.5 130.3 375.9 130.7 359.5 132.3C349.1 133.2 340.0 133.8 339.3 133.6C338.6 133.3 336.5 130.0 334.7 126.3C327.1 110.9 306.4 74.0 305.4 74.0C304.7 74.0 300.4 80.6 295.7 88.8C291.0 96.9 286.3 104.9 285.3 106.6C284.3 108.3 280.5 114.9 276.9 121.1C273.3 127.4 266.5 139.0 261.7 147.0C257.0 155.0 253.5 161.8 253.9 162.3C254.3 162.7 256.6 162.3 259.1 161.5C288.5 151.0 353.8 140.0 386.2 140.0L395.9 140.0L398.3 135.8C399.7 133.4 409.8 115.3 420.8 95.5C453.9 35.9 471.1 5.6 472.6 4.0C474.5 2.0 473.5 0.4 495.0 39.5C522.0 88.4 538.0 117.9 549.0 138.5C551.9 144.0 555.6 150.9 557.2 153.9C558.9 156.8 559.8 159.6 559.3 160.0C558.9 160.4 552.6 158.6 545.5 155.9C538.4 153.3 528.9 150.2 524.5 149.0C512.3 145.8 513.0 146.5 504.0 129.8C495.3 113.9 487.6 99.8 479.3 84.6C476.7 79.7 474.0 75.7 473.5 75.7C472.4 75.7 470.0 79.7 462.8 93.0C460.3 97.7 453.7 109.8 448.1 120.0C442.6 130.2 438.0 139.0 438.0 139.6C438.0 141.1 440.4 142.0 444.4 142.0C448.5 142.0 472.0 145.6 481.5 147.6C541.4 160.6 583.9 181.6 618.7 215.6C624.6 221.3 629.1 226.2 628.8 226.5C628.5 226.8 624.1 224.4 619.0 221.1C570.0 188.9 512.1 170.2 445.5 165.0C427.4 163.6 374.5 163.6 356.5 164.9C280.9 170.7 233.6 186.1 186.0 220.5C173.7 229.4 171.0 230.7 173.1 226.8ZM86.4 167.1C101.7 162.8 136.1 155.3 147.0 153.9C162.0 152.0 161.8 154.3 148.7 128.7C133.4 98.8 122.7 79.1 121.8 79.0C120.3 79.0 74.0 166.0 74.0 168.8C74.0 170.5 74.7 170.4 86.4 167.1Z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      className="aaa-credit__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      className="aaa-credit__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function AAACredit() {
  return (
    <div className="aaa-credit">
      <span className="aaa-credit__byline">
        <span className="aaa-credit__label">Designed &amp; developed by</span>
        <a href={AAA_INSTAGRAM_URL} className="aaa-credit__brand" {...linkProps}>
          <AAALogo />
          <span className="aaa-credit__name">AAA Digital Labs</span>
        </a>
      </span>
      <span className="aaa-credit__social">
        <a
          href={AAA_INSTAGRAM_URL}
          aria-label="AAA Digital Labs on Instagram"
          {...linkProps}
        >
          <InstagramIcon />
        </a>
        <a
          href={AAA_FACEBOOK_URL}
          aria-label="AAA Digital Labs on Facebook"
          {...linkProps}
        >
          <FacebookIcon />
        </a>
      </span>
    </div>
  );
}
