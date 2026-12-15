import React, { useContext } from "react";
import { CartContext } from "../../components/context/CartContext.jsx";
import Product from "../../components/slideProducts/Product";

import PageTransition from "../../components/PageTransition";

export default function Favorites() {
  const { favorites } = useContext(CartContext);

  return (
    <PageTransition>
      <div className="category_Products favoritesPage">
        <div className="container">
          <div className="top_slide"></div>
          <h2>Your Favorites</h2>
        </div>
        {favorites.length === 0 ? (
          <p>No favorite products yet</p>
        ) : (
          <div className="Products">
            {favorites.map((item, index) => (
              <Product item={item} key={index} />
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
