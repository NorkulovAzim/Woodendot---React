import { products } from "../constants";

const Cloe = () => {
  return (
    <section className="cloe-section">
      <div className="container">
        <div className="cloe-content">
          {products.map((product) => (
            <div className="cloe-card" key={product.id}>
              <div className="cloe-text">
                <h3>{product.title}</h3>
                <p className="desc">{product.desc}</p>
                <span className="price">{product.price}</span>
                <p className="text">{product.text}</p>
                <a href="">{product.btn}</a>
              </div>

              <img src={product.img} alt="" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cloe;
