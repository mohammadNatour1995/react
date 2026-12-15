import React, { useEffect, useState } from "react";
import HeroSlider from "../../components/HeroSlider";
import SlideProduct from "../../components/slideProducts/SlideProduct";
import SlideProductLoading from "../../components/slideProducts/SlideProductLoading";
import "./Home.css";
import PageTransition from "../../components/PageTransition";

const categories = [
  "smartphones",
  "mobile-accessories",
  "tablets",
  "laptops",
  "sunglasses",
];

function Home() {
  const [prodcuts, setProducts] = useState({});
  const [lodaing, setLodaing] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (category) => {
            const res = await fetch(
              `https://dummyjson.com/products/category/${category}`,
            );
            const data = await res.json();
            return { [category]: data.products };
          }),
        );
        const productsData = Object.assign({}, ...results);
        setProducts(productsData);
      } catch (error) {
        console.log("Error Feching", error);
      } finally {
        setLodaing(false);
      }
    };
    fetchProduct();
  }, []);
  return (
    <PageTransition>
      <div>
        <HeroSlider />

        {lodaing
          ? categories.map((category) => <SlideProductLoading key={category} />)
          : categories.map((category) => (
              <SlideProduct
                key={category}
                data={prodcuts[category]}
                title={category.replace("-", " ")}
              />
            ))}
      </div>
    </PageTransition>
  );
}

export default Home;
