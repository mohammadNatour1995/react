import { Link } from "react-router-dom";
import Logo from "../../assets/images/logo.png";
import { CiHeart } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { useCart } from "../../context/CartContext.jsx";
import "./Header.css";
import SearchBox from "./SearchBox.jsx";

export default function TopHeader() {
  const { cartItems, favorites } = useCart();

  return (
    <div className="top_header">
      <div className="container">
        <Link to="/">
          <img src={Logo} alt="Logo" className="Logo" />
        </Link>
        <SearchBox />
        <div className="header_icons">
          <Link to="/favorites">
            <div className="icon">
              <CiHeart />
              <span className="count">{favorites.length}</span>
            </div>
          </Link>
          <div className="icon">
            <Link to="/cart">
              <CiShoppingCart />
              <span className="count">{cartItems.length}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
