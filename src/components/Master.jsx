import { Link } from "react-router-dom";
import "./styles.css";

function Master() {
  return (
    <div className="home-page">

      <div className="links">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="hero">
        <h1>This is the main page u know!!!!</h1>
      </div>

    </div>
  );
}

export default Master;
