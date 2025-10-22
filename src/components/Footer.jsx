import { footerSponsors } from "../constants";

import Sub1 from "../assets/sub1.svg";
import Sub2 from "../assets/sub2.svg";
import Sub3 from "../assets/sub3.svg";

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="about">
            <p>About</p>

            <a href="">About Us</a>
            <a href="">Design</a>
            <a href="">Sustainability</a>
            <a href="">We plant trees</a>
            <a href="">Our Story</a>
            <a href="">Awards</a>
          </div>

          <div className="about">
            <p>Help</p>
            <a href="">Holiday Offers FAQ</a>
            <a href="">FAQ</a>
            <a href="">Warranty</a>
            <a href="">Shipments</a>
            <a href="">Returns & Claims</a>
            <a href="">Contact us</a>
          </div>

          <div className="about">
            <p>More</p>
            <a href="">Where to find us</a>
            <a href="">Woodendot Family</a>
            <a href="">Press</a>
            <a href="">Affiliates</a>
            <a href="">Video Lifestyle</a>
            <a href="">Address</a>
          </div>

          <div className="subscription">
            <p>Don’t miss any news and exclusive offers!</p>

            <button>Newsletter subscription</button>

            <div className="sub-img">
              <img src={Sub1} alt="" />
              <img src={Sub2} alt="" />
            </div>

            <img src={Sub3} alt="" />
          </div>
        </div>

        <div className="footer-bottom">
          <p>© Copyright – WOODENDOT 2021</p>

          <div className="sponsors">
            {footerSponsors.map((sponsor) => (
              <img key={sponsor.id} src={sponsor.img} alt="" />
            ))}
          </div>

          <div className="footer-policies">
            <p>Terms & Conditions</p>

            <h2>Privacy Policy & Cookies</h2>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
