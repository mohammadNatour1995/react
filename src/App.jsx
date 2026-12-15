import { Route, Routes } from "react-router-dom";
import BtmHeader from "./components/header/BtmHeader";
import TopHeader from "./components/header/TopHeader";

import Home from "./page/home/Home";
import ProductsDetailis from "./page/ProductsDetailis/ProductsDetailis";
import Cart from "./page/Cart/cart";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "./components/ScrollToTop";
import { AnimatePresence } from "framer-motion";
import Category from "./page/Category/Category";
import Search from "./page/Search/Search";
import Favorites from "./page/Favorites/Favorites";

function App() {
  return (
    <>
      <header>
        <TopHeader />
        <BtmHeader />
      </header>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#e9e9e9",
            borderRadius: "5px",
            padding: "14px",
          },
        }}
      />
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/cart" element={<Cart />}></Route>
          <Route path="/Favorites" element={<Favorites />}></Route>

          <Route path="/search" element={<Search />}></Route>
          <Route path="/products/:id" element={<ProductsDetailis />}></Route>
          <Route path="/Category/:category" element={<Category />}></Route>
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
