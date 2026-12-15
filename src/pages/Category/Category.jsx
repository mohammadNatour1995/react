import { useEffect, useState } from "react";
import { getProductsByCategory } from "../../api/products";
import { useParams } from "react-router-dom";
import Product from "../../components/SlideProduct/Product";
import "./Category.css";
import SlideProductLoading from "../../components/SlideProduct/SlideProductLoading";
import PageTransition from "../../components/PageTransition";

export default function Category() {
  const { category } = useParams();

  const [categoryProducts, setCategoryProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductsByCategory(category)
      .then((data) => {
        setCategoryProducts(data);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => setLoading(false));
  }, [category]);
  return (
    <PageTransition>
      <div className="category_Products">
        {loading ? (
          <SlideProductLoading key={category} />
        ) : (
          <div className="container">
            <div className="top_slide">
              <h2>
                {category} {categoryProducts.limit}
              </h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fugit,
                recusandae obcaecati impedit cum deleniti.
              </p>
            </div>
            <div className="Products">
              {categoryProducts.products.map((item) => (
                <Product item={item} key={item.id} />
              ))}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
