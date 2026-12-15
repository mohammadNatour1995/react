import React, { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function SearchBox() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const [suggestions, setSuggestions] = useState([]);

  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
    }
    setSuggestions([]);
  };
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!searchTerm.trim()) {
        setSuggestions([]);
        return;
      }
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${searchTerm}`,
        );
        const data = await res.json();
        setSuggestions(data.products.slice(0, 5) || []);
      } catch (err) {
        console.log(err);
        setSuggestions([]);
      } finally {
        console.log(suggestions);
      }
    };
    const debounce = setTimeout(() => {
      fetchSuggestions();
    }, 300);
  }, [searchTerm]);
  useEffect(() => {
    setSuggestions([]);
  }, [location]);
  return (
    <div className="searchBox_container">
      <form onSubmit={handleSubmit} className="search_box">
        <input
          type="text"
          name="Search"
          id="search"
          autoComplete="off"
          placeholder="Search for products"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">
          <CiSearch />
        </button>
      </form>

      {suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((item) => (
            <Link to={`products/${item.id}`} key={item.id}>
              <li key={item.id}>
                <img src={item.images[0]} alt="" />
                <span>{item.title}</span>
              </li>
            </Link>
          ))}
        </ul>
      )}
    </div>
  );
}
