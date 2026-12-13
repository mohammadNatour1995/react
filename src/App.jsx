import { Route, Routes } from "react-router-dom";
import BtmHeader from "./components/header/BtmHeader";
import TopHeader from "./components/header/TopHeader";

import Home from "./page/home/Home";
import ProductsDetailis from "./page/ProductsDetailis";

function App() {
  return (
    <>
      <header>
        <TopHeader />
        <BtmHeader />
      </header>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/products/:id" element={<ProductsDetailis />}></Route>
      </Routes>
      <Home />
    </>
  );
}

export default App;
