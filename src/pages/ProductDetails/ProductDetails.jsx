import { useEffect, useState } from "react";
import { getProductById, getProductsByCategory } from "../../api/products";
import { useParams } from "react-router-dom";
import "./ProductDetails.css";
import SlideProduct from "../../components/SlideProduct/SlideProduct";
import ProductDetailsLoading from "./ProductDetailsLoading";
import SlideProductLoading from "../../components/SlideProduct/SlideProductLoading";
import ProductImages from "./ProductImages";
import ProductInfo from "./ProductInfo";
import PageTransition from "../../components/PageTransition";

export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelatedProducts, setLoadingRelatedProducts] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        console.log(error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const category = product?.category;

  useEffect(() => {
    if (!category) return;
    getProductsByCategory(category)
      .then((data) => setRelatedProducts(data.products))
      .catch((error) => console.log(error))
      .finally(() => setLoadingRelatedProducts(false));
  }, [category]);

  if (!product) {
    return loading ? <ProductDetailsLoading /> : <p>Product not found</p>;
  }

  return (
    <PageTransition key={product.id}>
      <div>
        {loading ? (
          <ProductDetailsLoading />
        ) : (
          <div className="item_details">
            <div className="container">
              <ProductImages product={product} />
              <ProductInfo product={product} />
            </div>
          </div>
        )}

        {loadingRelatedProducts ? (
          <SlideProductLoading />
        ) : (
          <SlideProduct
            key={product.category}
            title={product.category.replace("-", " ").trim()}
            data={relatedProducts}
          />
        )}
      </div>
    </PageTransition>
  );
}
