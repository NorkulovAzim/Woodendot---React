import { services } from "../constants";

const Service = () => {
  return (
    <section className="service-section">
      <div className="container">
        <div className="service-wrapper">
          {services.map((service) => (
            <div className="service-item" key={service.id}>
              <div className="service-icon">
                <img src={service.icon} alt="service-icon" />
              </div>
              <div className="service-content">
                <p>{service.title}</p>
              </div>
            </div>
          ))}

          <div className="service-text">
            <p>4.8 Star Reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;
