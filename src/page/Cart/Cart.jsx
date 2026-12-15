// rfce
import React, { useContext } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import { CartContext } from "../../components/context/CartContext.jsx";
import "./Cart.css";
import PageTransition from "../../components/PageTransition.jsx";

export default function cart() {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart } =
    useContext(CartContext);
  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <PageTransition>
      <div className="checkout">
        <div className="orderSummary">
          <h1>Order Summary</h1>
          <div className="items">
            {cartItems.length === 0 ? (
              <p>Your cart is empty</p>
            ) : (
              cartItems.map((item, index) => (
                <div key={index} className="item_cart">
                  <div className="image_name">
                    <div className="image_item">
                      <img src={item.images[0]} alt="" />
                    </div>
                    <div className="content">
                      <div className="info">
                        <h4>{item.name}</h4>
                        <p>${item.price.toFixed(2)}</p>
                        <div className="quantity_control">
                          <button onClick={() => decreaseQuantity(item.id)}>
                            -
                          </button>
                          <span className="quantity">{item.quantity}</span>
                          <button onClick={() => increaseQuantity(item.id)}>
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    className="delete_item"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <FaRegTrashAlt />
                  </button>
                </div>
              ))
            )}
          </div>
          <div className="bottom_summary">
            <div className="shop_table">
              <p>Total:</p>
              <span className="total_checkout">${total.toFixed(2)}</span>
            </div>
            <div className="button_div">
              <button className="submit">Place Order</button>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
