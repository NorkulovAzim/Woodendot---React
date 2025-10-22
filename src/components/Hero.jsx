import heroImage from "../assets/hero.svg";

const Hero = () => {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="container">
        <div className="hero-content">
          <p>
            Furniture designed to live in harmony, creating distinctive and
            <span>timeless spaces</span>
          </p>

          <a href="#" className="discover-btn">
            Discover now
          </a>
        </div>

        <div className="hero-question">
          <p>Do you know what is your decor style?</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
