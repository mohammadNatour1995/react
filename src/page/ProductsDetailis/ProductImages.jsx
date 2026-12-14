function ProductImages({ product }) {
  return (
    <div className="images_item">
      <div className="big_img">
        <img id="big-img" src={product.images[0]} alt={product.title} />
      </div>
      <div className="sm_img">
        {product.images.map((img, index) => (
          <div className="dev_imge_small" key={index}>
            <img
              src={img}
              alt={`${product.title} `}
              onClick={() => (document.getElementById("big-img").src = img)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductImages;
