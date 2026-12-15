import { useEffect, useState } from "react";
import { FiMenu } from "react-icons/fi";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link, useLocation } from "react-router-dom";
import { PiSignOutThin } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa";

const NavLinks = [
  { title: "Home", link: "/" },
  { title: "about", link: "/about" },
  { title: "Accessories", link: "/Accessories" },
  { title: "Blog", link: "/Blog" },
  { title: "Contact", link: "/Contact" },
];
export default function BtmHeader() {
  const [categories, setCategories] = useState([]);
  const location = useLocation();
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const [prevLocation, setPrevLocation] = useState(location);
  if (location !== prevLocation) {
    setPrevLocation(location);
    setIsCategoryOpen(false);
  }
  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  return (
    <div className="btm_header">
      <div className="container">
        <nav className="nav">
          <div className="category_nav">
            <div
              onClick={() => setIsCategoryOpen(!isCategoryOpen)}
              className="category_btn"
            >
              <FiMenu />
              <p>Browse Category</p>
              <IoMdArrowDropdown />
            </div>
            <div
              className={`category_nav_list ${isCategoryOpen ? "active" : ""}`}
            >
              {categories.map((category) => (
                <Link key={category.slug} to={`/category/${category.slug}`}>
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="nav_links">
            {NavLinks.map((item) => (
              <li
                key={item.link}
                className={location.pathname === item.link ? "active" : ""}
              >
                <Link key={item.link} to={item.link}>
                  {item.title}
                </Link>
              </li>
            ))}
          </div>
        </nav>
        <div className="sign_regs_icon">
          <Link to="/">
            <PiSignOutThin />
          </Link>
          <Link to="/">
            <FaUserPlus />
          </Link>
        </div>
      </div>
    </div>
  );
}
