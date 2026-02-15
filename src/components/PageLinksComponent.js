function PageLinksComponent({ href, text, placementClass }) {
  return (
    <li>
      <a href={href} className={placementClass}>
        {text}
      </a>
    </li>
  );
}

export default PageLinksComponent;
