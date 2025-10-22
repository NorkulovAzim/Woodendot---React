import { AlbaObject } from "../constants";

const Alba = () => {
  return (
    <section className="alba-section">
      <div className="container">
        <div className="pelican-content">
          {AlbaObject.map((product) => (
            <div className="pelican-card" key={product.id}>
              <img src={product.img} alt="" />
              <div className="pelican-text">
                <h3>{product.title}</h3>
                <p className="desc">{product.desc}</p>
                <span className="price">{product.price}</span>
                <p className="text">{product.text}</p>
                <p className="category">{product.category}</p>
                <a href="">{product.btn}</a>
                <div className="brands">
                  <img src={product.brand} alt="" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Alba;
