import React from "react";

function SlideProductLoading() {
  return (
    <div className="loading_SlideProduct">
      <div className="slice_products slide">
        <div className="container">
          <div className="top_slide">
            <h2 className="skeleton"></h2>
            <p className="skeleton"></p>
          </div>
          <div className="products_loading">
            <div className="product">
              <div className="img_product skeleton"></div>
              <div className="content skeleton"></div>
              <div className="content skeleton"></div>
            </div>
            <div className="product">
              <div className="img_product skeleton"></div>
              <div className="content skeleton"></div>
              <div className="content skeleton"></div>
            </div>
            <div className="product">
              <div className="img_product skeleton"></div>
              <div className="content skeleton"></div>
              <div className="content skeleton"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SlideProductLoading;
