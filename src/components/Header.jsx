import Logo from "../assets/logo.svg";

const Header = () => {
  return (
    <header>
      <div className="container">
        <div className="navbar-wrap">
          <div className="navbar">
            <a href="">Wooden Furniture</a>
            <a href="">About</a>
            <a href="">Stories</a>
          </div>

          <div className="logo">
            <a href="#">
              <img src={Logo} alt="logo" />
            </a>
          </div>

          <div className="hidden">
            <a href="#">Contact</a>
            <a href="#">Blog</a>
            <a href="#">Careers</a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
