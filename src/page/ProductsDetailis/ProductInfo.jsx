import React, { useContext } from "react";
import { FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { CiShoppingCart } from "react-icons/ci";
import { FaRegHeart, FaShare } from "react-icons/fa";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../components/context/CartContext";

function ProductInfo({ product }) {
  const { cartItems, addToCart, addToFavorites, removeFavorites, favorites } =
    useContext(CartContext);
  const isInCart = cartItems.some((i) => product.id === i.id);
  const isInFavorites = favorites.some((i) => product.id === i.id);

  const navigate = useNavigate();
  const handleAddToFav = () => {
    if (isInFavorites) {
      removeFavorites(product.id);
      toast.error(`${product.title} removed from favorites`);
    } else {
      addToFavorites(product);
      toast.success(`${product.title} added to favorites`);
    }
  };
  const handleAddToCart = () => {
    addToCart(product);
    toast.success(
      <div className="toast-wrapper">
        <img src={product.images[0]} className="toast-img" />
        <div className="toast-content">
          <strong>{product.title}</strong>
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
    <div className="details_item">
      <h1 className="name">{product.title}</h1>
      <div className="stars">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStarHalfStroke />
      </div>
      <p className="price">${product.price.toFixed(2)}</p>
      <h5>
        Availability: <span>{product.availabilityStatus}</span>
      </h5>
      <h5>
        Brand: <span>{product.brand}</span>
      </h5>
      <p className="description">{product.description}</p>
      <h5 className="stock">
        <span>Hurry Up! Only {product.stock} products left in stock.</span>
      </h5>
      <button
        className={`btn  ${isInCart ? "in-cart" : ""}`}
        onClick={handleAddToCart}
      >
        {isInCart ? "item in cart" : "Add to Cart"} <CiShoppingCart />
      </button>
      <div className="icons">
        <span className={` ${isInFavorites ? "in-fav" : ""}`}>
          <FaRegHeart onClick={handleAddToFav} />
        </span>
        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default ProductInfo;
