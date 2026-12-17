
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "./CartSlice.js";

import QRCode from "react-qr-code";
import { toast } from "react-toastify";
import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const [showQR, setShowQR] = useState(false);

  // Calculate total amount
  const totalAmount = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  // UPI Payment URL
  const upiLink = `upi://pay?pa=7674938602@ybl&pn=Guglavath%20Deepika&am=${totalAmount.toFixed(2)}&cu=INR`;

  // Increase quantity
  const handleIncrease = (id) => {
    dispatch(increaseQuantity(id));
    toast.success("Quantity increased");
  };

  // Decrease quantity
  const handleDecrease = (id, quantity) => {
    if (quantity > 1) {
      dispatch(decreaseQuantity(id));
      toast.info("Quantity decreased");
    } else {
      toast.warning("Minimum quantity is 1");
    }
  };

  // Remove item
  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    toast.error("Item removed from cart");
  };

  // Clear cart
  const handleClearCart = () => {
    dispatch(clearCart());
    setShowQR(false);
    toast.success("Cart cleared successfully");
  };

  return (
    <div className="cart-container">

      <div className="cart-heading">
        <h1>🛒 Your Cart</h1>

        {cartItems.length > 0 && (
          <button
            className="clear-cart-btn"
            onClick={handleClearCart}
          >
            Clear Cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <p>Add some delicious food to your cart.</p>
        </div>
      ) : (

        <div className="cart-layout">

          {/* Cart Items */}
          <div className="cart-items">

            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                <div className="cart-item-details">

                  <h3>{item.name}</h3>

                  <p>₹{item.price}</p>

                  <div className="quantity-controls">

                    <button
                      onClick={() =>
                        handleDecrease(item.id, item.quantity)
                      }
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        handleIncrease(item.id)
                      }
                    >
                      +
                    </button>

                  </div>

                  <p>
                    Subtotal: ₹
                    {(item.price * item.quantity).toFixed(2)}
                  </p>

                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </button>

                </div>
              </div>
            ))}

          </div>

          {/* Bill Details */}
          <div className="bill-section">

            <h2>Bill Details</h2>

            <div className="bill-row">
              <span>Items Total</span>
              <span>₹{totalAmount.toFixed(2)}</span>
            </div>

            <hr />

            <div className="bill-row grand-total">
              <strong>Grand Total</strong>
              <strong>₹{totalAmount.toFixed(2)}</strong>
            </div>

            <button
              className="payment-btn"
              onClick={() => setShowQR(!showQR)}
            >
              {showQR ? "Hide QR Code" : "Pay Now"}
            </button>

            {/* UPI QR Code */}
            {showQR && (
              <div className="qr-section">

                <h3>Scan UPI QR to Pay</h3>

                <QRCode
                  value={upiLink}
                  size={180}
                />

                <h3>
                  Amount: ₹{totalAmount.toFixed(2)}
                </h3>

                <p>UPI ID: 7674938602@ybl</p>

                <p>Payee: Guglavath Deepika</p>

                <small>
                  Scan using any supported UPI app.
                </small>

              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}

export default Cart;
