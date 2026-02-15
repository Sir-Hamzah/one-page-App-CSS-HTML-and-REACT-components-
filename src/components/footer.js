import { pageLinks, socialLinks } from "../data";
import PageLinksComponent from "./PageLinksComponent";
import SocialLinkComponent from "./SocialLinkComponent";

function Footer() {
  return (
    <>
      <footer className="section footer">
        <ul className="footer-links">
          {pageLinks.map((link) => {
            return (
              <PageLinksComponent
                key={link.id}
                href={link.href}
                text={link.text}
                placementClass="footer-link"
              />
            );
          })}
        </ul>
        <ul className="footer-icons">
          {socialLinks.map((link) => {
            return (
              <SocialLinkComponent
                key={link.id}
                href={link.href}
                icon={link.icon}
                placementClass="footer-icon"
              />
            );
          })}
        </ul>
        <p className="copyright">
          copyright &copy; Backroads travel tours company
          <span id="date">{new Date().getFullYear()}</span> all rights reserved
        </p>
      </footer>
    </>
  );
}

export default Footer;
