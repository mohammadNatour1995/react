import React from "react";
import { FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { FaShare } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Product({ item }) {
  return (
    <div className="product">
      <Link to={`/products/${item.id}`}>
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
        <span>
          <FaRegHeart />
        </span>
        <span>
          <FaStar />
        </span>
        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}
