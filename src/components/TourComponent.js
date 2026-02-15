function TourComponent({
  img,
  date,
  icon,
  duration,
  title,
  place,
  discreption,
  price,
}) {
  return (
    <article className="tour-card">
      <div className="tour-img-container">
        <img src={img} className="tour-img" alt="" />
        <p className="tour-date">{date}</p>
      </div>
      <div className="tour-info">
        <div className="tour-title">
          <h4>{title}</h4>
        </div>
        <p>{discreption}</p>
        <div className="tour-footer">
          <p>
            <span>
              <i className={icon}></i>
            </span>{" "}
            {place}
          </p>
          <p>{duration}</p>
          <p>{price}</p>
        </div>
      </div>
    </article>
  );
}

export default TourComponent;
