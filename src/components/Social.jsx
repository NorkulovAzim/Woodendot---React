import { SocialMedia } from "../constants";

const Social = () => {
  return (
    <section className="social-section">
      <div className="container">
        <div className="socail-title">
          <h2>Our pieces inside your home</h2>
          <p>
            Get inspired by our products in real-life. Tag us and be featured!
          </p>
        </div>

        <div className="social-media-wrap">
          {SocialMedia.map((pages) => {
            return (
              <div className="social-media-item">
                <img src={pages.img} alt="social-media" />
              </div>
            );
          })}
        </div>

        <div className="dots-wrap">
          <div className="dots"></div>
          <div className="dots"></div>
          <div className="dots"></div>
          <div className="dots"></div>
          <div className="dots"></div>
          <div className="dots"></div>
          <div className="dots"></div>
          <div className="dots"></div>
          <div className="dots"></div>
          <div className="dots"></div>
        </div>

        <div className="comments">
          <p>
            "The team from Woodendot has displayed utmost professionalism from
            order to deliver and customer support. We placed an order to the UK
            and would{" "}
            <span>definitely recommend friends to order from Woodendot!"</span>
          </p>

          <h4>R. Aoun, United Kingdom</h4>
        </div>

        <div className="hoverDot">
          <div className="dotAnimation"></div>
          <div className="dotAnimation"></div>
          <div className="dotAnimation"></div>
          <div className="dotAnimation"></div>
          <div className="dotAnimation"></div>
          <div className="dotAnimation"></div>
          <div className="dotAnimation"></div>
        </div>
      </div>
    </section>
  );
};

export default Social;
