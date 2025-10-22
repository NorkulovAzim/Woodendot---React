import { PelicanObject } from "../constants";

const Pelican = () => {
  return (
    <section className="pelican-section">
      <div className="container">
        <div className="pelican-content">
          {PelicanObject.map((product) => (
            <div className="pelican-card" key={product.id}>
              <img src={product.img} alt="" />
              <div className="pelican-text">
                <h3>{product.title}</h3>
                <p className="desc">{product.desc}</p>
                <span className="price">{product.price}</span>
                <p className="text">{product.text}</p>
                <p className="category">{product.category}</p>
                <a href="">{product.btn}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pelican;
