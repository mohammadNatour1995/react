import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./ProductsDetailis.css";
import SlideProduct from "../../components/slideProducts/slideProduct";
import ProductsDetailisLoading from "./ProductsDetailisLoading";
import SlideProductLoading from "../../components/slideProducts/slideProductLoading";
import ProductImages from "./ProductImages";
import ProductInfo from "./ProductInfo";
import PageTransition from "../../components/PageTransition";

export default function ProductsDetailis() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setloading] = useState(true);

  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelatedProducts, setloadingRelatedProducts] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setloading(true);
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.log(error);
      } finally {
        setloading(false);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (!product) return;
    fetch(`https://dummyjson.com/products/category/${product.category}`)
      .then((res) => res.json())
      .then((data) => setRelatedProducts(data.products))
      .catch((error) => console.log(error))
      .finally(() => setloadingRelatedProducts(false));
  }, [product?.category]);

  if (!product) return <p>Product not found</p>;

  return (
    <PageTransition key={product.id}>
      <div>
        {loading ? (
          <ProductsDetailisLoading />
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
