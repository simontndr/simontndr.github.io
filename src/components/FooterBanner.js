import footerDoodle from "../assets/footerDoodle.webp";

const FooterBanner = () => {
  return (
    <img
      src={footerDoodle}
      alt="Footer Doodle"
      loading="lazy"
      decoding="async"
      className="mt-10 h-auto w-full object-cover"
    />
  );
};

export default FooterBanner;
