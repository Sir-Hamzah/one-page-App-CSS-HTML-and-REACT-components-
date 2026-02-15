function SocialLinkComponent({ href, icon, placementClass }) {
  return (
    <li>
      <a
        href={href}
        rel="noreferrer"
        target="_blank"
        className={placementClass}
      >
        <i className={icon}></i>
      </a>
    </li>
  );
}

export default SocialLinkComponent;
