import { AladaObject } from "../constants";

const Alada = () => {
  return (
    <section className="alada-section">
      <div className="container">
        <div className="alada-content">
          {AladaObject.map((product) => (
            <div className="alada-card" key={product.id}>
              <div className="alada-text">
                <p className="tag1">{product.new}</p>
                <h3>{product.title}</h3>
                <p className="desc">{product.desc}</p>
                <span className="price">{product.price}</span>
                <p className="text">{product.text}</p>
                <p className="category">{product.category}</p>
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

export default Alada;
