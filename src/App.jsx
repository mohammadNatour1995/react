import { Route, Routes } from "react-router-dom";
import BottomHeader from "./components/Header/BottomHeader";
import TopHeader from "./components/Header/TopHeader";

import Home from "./pages/Home/Home";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Cart from "./pages/Cart/Cart";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "./components/ScrollToTop";
import { AnimatePresence } from "framer-motion";
import Category from "./pages/Category/Category";
import Search from "./pages/Search/Search";
import Favorites from "./pages/Favorites/Favorites";

function App() {
  return (
    <>
      <header>
        <TopHeader />
        <BottomHeader />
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
          <Route path="/favorites" element={<Favorites />}></Route>

          <Route path="/search" element={<Search />}></Route>
          <Route path="/products/:id" element={<ProductDetails />}></Route>
          <Route path="/category/:category" element={<Category />}></Route>
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
