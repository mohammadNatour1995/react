import { useEffect, useState } from "react";
import { getProductsByCategory } from "../../api/products";
import HeroSlider from "../../components/HeroSlider";
import SlideProduct from "../../components/SlideProduct/SlideProduct";
import SlideProductLoading from "../../components/SlideProduct/SlideProductLoading";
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
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (category) => {
            const data = await getProductsByCategory(category);
            return { [category]: data.products };
          }),
        );
        const productsData = Object.assign({}, ...results);
        setProducts(productsData);
      } catch (error) {
        console.log("Error fetching", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, []);
  return (
    <PageTransition>
      <div>
        <HeroSlider />

        {loading
          ? categories.map((category) => <SlideProductLoading key={category} />)
          : categories.map((category) => (
              <SlideProduct
                key={category}
                data={products[category]}
                title={category.replace("-", " ")}
              />
            ))}
      </div>
    </PageTransition>
  );
}

export default Home;
