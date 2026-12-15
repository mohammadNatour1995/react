import { useEffect, useState } from "react";
import { searchProducts } from "../../api/products";
import { useLocation } from "react-router-dom";
import PageTransition from "../../components/PageTransition";
import SlideProductLoading from "../../components/SlideProduct/SlideProductLoading";
import Product from "../../components/SlideProduct/Product";

export default function Search() {
  const query = new URLSearchParams(useLocation().search).get("query");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const data = await searchProducts(query);
        setResults(data.products || []);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    if (query) fetchResults();
  }, [query]);
  return (
    <PageTransition key={query}>
      <div className="category_Products">
        {loading ? (
          <SlideProductLoading key={query} />
        ) : results.length > 0 ? (
          <div className="container">
            <div className="top_slide">
              <h2>Results for: {query}</h2>
            </div>
            <div className="Products">
              {results.map((item) => (
                <Product item={item} key={item.id} />
              ))}
            </div>
          </div>
        ) : (
          <div className="container">
            <p>No results found</p>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
