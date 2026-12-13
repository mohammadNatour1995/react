import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import "./ProductsDetailis.css";
import { CiShoppingCart } from "react-icons/ci";
import { FaRegHeart, FaShare } from "react-icons/fa";
import SlideProduct from "../../components/slideProducts/slideProduct";
import ProductsDetailisLoading from "./ProductsDetailisLoading";
import SlideProductLoading from "../../components/slideProducts/slideProductLoading";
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

  if (loading) return <ProductsDetailisLoading />;
  if (!product) return <p>Product not found</p>;

  return (
    <div>
      <div className="item_details">
        <div className="container">
          <div className="images_item">
            <div className="big_img">
              <img id="big-img" src={product.images[0]} alt={product.title} />
            </div>
            <div className="sm_img">
              {product.images.map((img, index) => (
                <div className="dev_imge_small">
                  <img
                    key={index}
                    src={img}
                    alt={`${product.title} `}
                    onClick={() =>
                      (document.getElementById("big-img").src = img)
                    }
                  />
                </div>
              ))}
            </div>
          </div>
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
              <span>
                Hurry Up! Only {product.stock} products left in stock.
              </span>
            </h5>
            <button className="btn">
              Add to Cart <CiShoppingCart />
            </button>
            <div className="icons">
              <span>
                <FaRegHeart />
              </span>
              <span>
                <FaShare />
              </span>
            </div>
          </div>
        </div>
      </div>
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
  );
}
