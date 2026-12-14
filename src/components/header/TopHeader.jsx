import React, { useContext } from "react";
import { Link } from "react-router-dom";
import Logo from "../../img/logo.png";
import { CiSearch } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { CartContext } from "../context/Cartcontext.jsx";

import "./header.css";

export default function TopHeader() {
  const { cartItems } = useContext(CartContext);

  return (
    <div className="top_header">
      <div className="container">
        <Link to="/">
          <img src={Logo} alt="Logo" className="Logo" />
        </Link>
        <form action="" className="search_box">
          <input
            type="text"
            name="Search"
            id="search"
            placeholder="Search for products"
          />
          <button type="submit">
            <CiSearch />
          </button>
        </form>
        <div className="header_icons">
          <div className="icon">
            <CiHeart />
            <span className="count">0</span>
          </div>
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
