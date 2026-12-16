import { useState } from "react";
import logo from "../assets/logo.png";
import simonSvg from "../assets/svgs/simon.svg";
import BackUpSvg from "../assets/svgs/back-up.svg";
import "./styles/components.css";
import "./styles/footer.css";
import { Link, useLocation } from "react-router-dom";

const EMAIL = "simontenedero@outlook.com";

const nav = [
  { label: "About", to: "/#about" },
  { label: "Projects", to: "/#projects" },
  { label: "Journey", to: "/journey/#journeyTop" },
];

const socials = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/simontenedero/" },
  { label: "GitHub", url: "https://github.com/simontndr" },
  { label: "Strava", url: "https://www.strava.com/athletes/166708648" },
];

const Footer = ({ topRef }) => {
  const location = useLocation();
  const homeLink = location.pathname === "/" ? "#homeTop" : "/#homeTop";
  const [copied, setCopied] = useState(false);

  // Copies the email and shows "Copied" for ~2s
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked (e.g. insecure context); fail silently */
    }
  };

  return (
    <footer
      id="footer"
      className="relative isolate flex w-full flex-col items-center overflow-hidden border-t border-midnight bg-dawn px-6 pb-5 pt-16 sm:px-10 md:px-14 md:pt-20 lg:px-16"
    >
      {/* grain texture background */}
      <div aria-hidden="true" className="footer-bg">
        <div className="footer-grain" />
      </div>

      {/* half / half split (stacks below md) */}
      <div className="mb-16 grid w-full max-w-6xl grid-cols-1 gap-14 md:mb-20 md:grid-cols-[45fr_55fr] md:gap-0">
        {/* LEFT: logo, nav, socials */}
        <div className="flex flex-col items-start space-y-8 md:pr-8 lg:pr-12">
          <Link to={homeLink}>
            <img src={logo} alt="logo" className="w-[150px] md:w-[200px]" />
          </Link>

          <nav className="flex flex-col items-start space-y-3">
            {nav.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                className="font-syncopate text-lg font-bold uppercase text-midnight hover:underline lg:text-2xl"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* external links use <a>, not <Link> */}
          <div className="flex flex-wrap gap-4 font-manrope">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-midnight underline opacity-85 hover:opacity-100"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT: illustration + click-to-copy email */}
        <div className="flex flex-col items-start space-y-6 md:pl-8 lg:pl-16">
          <img
            src={simonSvg}
            loading="lazy"
            decoding="async"
            alt="Simon SVG"
            className="w-[240px] md:w-[300px] lg:w-[400px]"
          />

          {/* email + tagline grouped so they sit closer than the parent's spacing */}
          <div className="space-y-1">
            <button
              type="button"
              onClick={copyEmail}
              aria-live="polite"
              title="Click to copy"
              className="group flex cursor-pointer flex-wrap items-baseline gap-x-3 gap-y-1 text-left"
            >
              <span className="break-all font-manrope text-xl font-semibold tracking-tight text-midnight transition-colors group-hover:text-royal lg:text-2xl xl:text-3xl">
                {EMAIL}
              </span>

              {/* hidden on mobile; min-w keeps "Copy" / "Copied" the same width so nothing shifts */}
              <span className="hidden min-w-[4rem] font-syncopate text-[9px] font-bold uppercase tracking-widest text-midnight landscape:inline-block">
                {copied ? "Copied" : "Copy"}
              </span>
            </button>

            {/* text-left overrides a global centered h2 */}
            <h2
              id="connect"
              className="text-left font-manrope text-lg leading-tight text-midnight md:text-xl"
            >
              We should connect.
            </h2>
          </div>
        </div>
      </div>

      <Link to={topRef} className="mb-4">
        <img
          src={BackUpSvg}
          alt="back up arrow"
          className="bobbing-image mb-10 w-[60px] md:w-[70px]"
        />
      </Link>

      <div className="text-center font-manrope text-xs text-midnight">
        © 2025 simon tenedero (made with care.)
      </div>
    </footer>
  );
};

export default Footer;
