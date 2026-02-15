import Title from "./titles";
import { services } from "../data";
import ServiceComponent from "./ServiceComponent";
const Services = () => {
  return (
    <>
      <section className="section services" id="services">
        <Title title1="Our" title2="Services" />
        <div className="section-center services-center">
          {services.map((service) => {
            const { title, icon, text } = service;
            return (
              <ServiceComponent
                key={service.id}
                title={title}
                icon={icon}
                text={text}
              />
            );
          })}
        </div>
      </section>
    </>
  );
};

export default Services;

//this component is to create Services section espically iterarted values such as (**saving money, walet pic, lorem text**)
