
import React from "react";
import { useSelector } from "react-redux";
import "./Orders.css";

function Orders() {
  const orders = useSelector(
    (state) => state.cart.orders
  );

  return (
    <div className="orders-page">

      <h1>My Orders 📦</h1>

      {orders.length === 0 ? (

        <div className="empty-orders">
          <h2>No Orders Yet!</h2>
          <p>Your placed orders will appear here.</p>
        </div>

      ) : (

        <div className="orders-container">

          {orders.map((order) => (

            <div className="order-card" key={order.id}>

              <div className="order-header">
                <h2>Order #{order.id}</h2>
                <span className="order-status">
                  Successfully Placed
                </span>
              </div>

              <p className="order-date">
                Order Date: {order.date}
              </p>

              <div className="ordered-items">

                {order.items.map((item) => (

                  <div className="ordered-item" key={item.id}>

                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    <div>
                      <h3>{item.name}</h3>
                      <p>Quantity: {item.quantity}</p>
                      <p>Price: ₹{item.price}</p>
                      <strong>
                        Subtotal: ₹{item.price * item.quantity}
                      </strong>
                    </div>

                  </div>

                ))}

              </div>

              <div className="order-total">
                <h3>Order Total: ₹{order.total}</h3>
              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Orders;
