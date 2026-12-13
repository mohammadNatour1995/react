import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductsDetailis() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const dara = await res.json();
        setProduct(dara);
        setloading(false);
      } catch (error) {
        console.log(error);
      }
    };
  }, [id]);
  if (loading) return <p>Loading</p>;
  if (!product) return <p>Product not found</p>;

  return <h2>{product.title}</h2>;
}
