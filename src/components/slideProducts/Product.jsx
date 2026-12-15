import React, { useContext } from "react";
import { FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { FaShare, FaCheck } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { CiShoppingCart } from "react-icons/ci";
import { CartContext } from "../context/CartContext.jsx";
import toast from "react-hot-toast";

export default function Product({ item }) {
  const navigate = useNavigate();

  const { cartItems, addToCart, addToFavorites, removeFavorites, favorites } =
    useContext(CartContext);

  const isInCart = cartItems.some((i) => item.id === i.id);
  const isInFavorites = favorites.some((i) => item.id === i.id);

  const handleAddToFav = () => {
    if (isInFavorites) {
      removeFavorites(item.id);
      toast.error(`${item.title} removed from favorites`);
    } else {
      addToFavorites(item);
      toast.success(`${item.title} added to favorites`);
    }
  };

  const handleAddToCart = () => {
    addToCart(item);
    toast.success(
      <div className="toast-wrapper">
        <img src={item.images[0]} className="toast-img" />
        <div className="toast-content">
          <strong>{item.title}</strong>
          added to Cart
        </div>
        <button className="btn" onClick={() => navigate("/cart")}>
          View Cart
        </button>
      </div>,
      { duration: 3500 },
    );
  };
  return (
    <div className={`product ${isInCart ? "in-cart" : ""}`}>
      <Link to={`/products/${item.id}`}>
        <span className="status_cart">
          <FaCheck /> in cart
        </span>
        <div className="img_product">
          <img src={item.images[0]} />
        </div>
        <p className="name_product">{item.title}</p>
        <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaRegStarHalfStroke />
        </div>
        <p className="price">
          <span>${item.price}</span>
        </p>
      </Link>
      <div className="icons">
        <span className="btn_addToCart" onClick={() => handleAddToCart()}>
          <CiShoppingCart />
        </span>
        <span className={`${isInFavorites ? "in-fav" : ""}`}>
          <FaRegHeart onClick={handleAddToFav} />
        </span>
        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}
