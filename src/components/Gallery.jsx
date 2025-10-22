import { picture } from "../constants";

const Gallery = () => {
  return (
    <section className="gallery-section">
      <div className="container">
        {picture.map((pic) => {
          return (
            <div key={pic.id} className="gallery-item">
              <div className="picture-wrapper">
                <img src={pic.img} alt="" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Gallery;
