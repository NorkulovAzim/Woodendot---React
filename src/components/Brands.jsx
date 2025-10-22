import { BrandsObject } from "../constants";

const Brands = () => {
  return (
    <section className="brands-section">
      <div className="container">
        <div className="brands-title">
          <p>Those who are talking about us...</p>
        </div>

        <div className="brands-img">
          {BrandsObject.map((pages) => {
            return (
              <div className="brands-item">
                <img src={pages.img} alt="" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Brands;
