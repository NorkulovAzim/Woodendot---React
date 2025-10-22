import { LinksObject } from "../constants";

const Link = () => {
  return (
    <section className="links-section">
      <div className="container">
        <div className="links-wrapper">
          {LinksObject.map((pages) => {
            return (
              <div className="links-item">
                <img src={pages.img} alt="social-media" />
                <h2>{pages.title}</h2>
                <p>{pages.text}</p>
                <a href="#">{pages.link}</a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Link;
