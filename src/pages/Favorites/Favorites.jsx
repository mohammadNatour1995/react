import { useCart } from "../../context/CartContext.jsx";
import Product from "../../components/SlideProduct/Product";

import PageTransition from "../../components/PageTransition";

export default function Favorites() {
  const { favorites } = useCart();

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
            {favorites.map((item) => (
              <Product item={item} key={item.id} />
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
