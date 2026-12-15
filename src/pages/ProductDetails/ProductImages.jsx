import { useState } from "react";

function ProductImages({ product }) {
  // The image shown in the big box. Clicking a small image changes it.
  const [mainImage, setMainImage] = useState(product.images[0]);

  return (
    <div className="images_item">
      <div className="big_img">
        <img src={mainImage} alt={product.title} />
      </div>
      <div className="sm_img">
        {product.images.map((img) => (
          <div className="div_img_small" key={img}>
            <img
              src={img}
              alt={product.title}
              onClick={() => setMainImage(img)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductImages;
