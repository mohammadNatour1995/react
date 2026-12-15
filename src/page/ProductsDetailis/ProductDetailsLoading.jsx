import React from "react";

function ProductDetailsLoading() {
  return (
    <div className="loading_item">
      <div className="item_details">
        <div className="container">
          <div className="images_item skeleton"></div>
          <div className="details_item">
            <h5 className="Loading_TextDetailsItem skeleton"></h5>
            <h5 className="Loading_TextDetailsItem skeleton"></h5>
            <h5 className="Loading_TextDetailsItem skeleton"></h5>
            <h5 className="Loading_TextDetailsItem skeleton"></h5>
            <h5 className="Loading_TextDetailsItem skeleton"></h5>
            <h5 className="Loading_TextDetailsItem skeleton"></h5>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsLoading;
