import logo from "../images/logo.svg";
import { pageLinks, socialLinks } from "../data";
import SocialLinkComponent from "./SocialLinkComponent";
import PageLinksComponent from "./PageLinksComponent";
function Navbar() {
  return (
    <>
      <nav className="navbar">
        <div className="nav-center">
          <div className="nav-header">
            <img src={logo} className="nav-logo" alt="backroads" />
            <button type="button" className="nav-toggle" id="nav-toggle">
              <i className="fas fa-bars"></i>
            </button>
          </div>

          <ul className="nav-links" id="nav-links">
            {pageLinks.map((link) => {
              const { href, text } = link;
              return (
                <PageLinksComponent
                  key={link.id}
                  href={href}
                  text={text}
                  placementClass="nav-link"
                />
              );
            })}
          </ul>

          <ul className="nav-icons">
            {socialLinks.map((link) => {
              return (
                <SocialLinkComponent
                  key={link.id}
                  href={link.href}
                  icon={link.icon}
                  placementClass="nav-icon"
                />
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
