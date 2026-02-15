import Title from "./titles";
import { toursData } from "../data";
import TourComponent from "./TourComponent";
function Tours() {
  return (
    <>
      <section className="section" id="tours">
        <Title title1="Featured" title2="Tours" />

        <div className="section-center featured-center">
          {toursData.map((tour) => {
            const {
              img,
              date,
              icon,
              duration,
              title,
              place,
              discreption,
              price,
            } = tour;
            return (
              <TourComponent
                key={tour.id}
                img={img}
                date={date}
                icon={icon}
                duration={duration}
                title={title}
                place={place}
                discreption={discreption}
                price={price}
              />
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Tours;
