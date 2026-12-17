
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate
} from "react-router-dom";

import { useSelector } from "react-redux";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import Desserts from "./Desserts";
import AboutUs from "./AboutUs";
import Cart from "./Cart";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./App.css";

const menuItems = [
  {
    name: "Home",
    path: "/home",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100&h=100&fit=crop"
  },
  {
    name: "Veg",
    path: "/veg",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&h=100&fit=crop"
  },
  {
    name: "Non-Veg",
    path: "/nonveg",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=100&h=100&fit=crop"
  },
  {
    name: "Desserts",
    path: "/desserts",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=100&h=100&fit=crop"
  },
  {
    name: "About Us",
    path: "/aboutus",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=100&h=100&fit=crop"
  },
  {
    name: "Cart",
    path: "/cart",
    image: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=100&h=100&fit=crop"
  },
  {
    name: "Orders",
    path: "/orders",
    image: "https://images.unsplash.com/photo-1576867757603-05b134ebc379?w=100&h=100&fit=crop"
  }
];

function Orders() {
  const orders = useSelector((state) => state.cart.orders);

  return (
    <div className="orders-page">
      <h1>My Orders 📦</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No orders yet!</h2>
          <p>Your placed orders will appear here.</p>
        </div>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.id}>
            <h3>Order #{order.id}</h3>
            <p>{order.date}</p>

            {order.items.map((item) => (
              <p key={item.id}>
                {item.name} × {item.quantity}
              </p>
            ))}

            <h3>Total: ₹{order.total}</h3>
            <p className="order-success">
              Order successfully placed!
            </p>
          </div>
        ))
      )}
    </div>
  );
}

function App() {
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>
      <div className="app">

        <header className="header">
          <div className="top-header">
            <h1 className="logo">zomato</h1>

            <div className="header-text">
              <h3>Order food online</h3>
              <p>Delicious food delivered to your doorstep</p>
            </div>
          </div>

          <nav className="navbar">
            {menuItems.map((item) => (
              <NavLink
                to={item.path}
                key={item.path}
                className={({ isActive }) =>
                  isActive ? "nav-btn active" : "nav-btn"
                }
              >
                <img src={item.image} alt={item.name} />
                <span>
                  {item.name}
                  {item.name === "Cart" && ` (${cartCount})`}
                </span>
              </NavLink>
            ))}
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/home" />} />
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/desserts" element={<Desserts />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </main>

        <footer className="footer">
          <h2>zomato</h2>
          <p>Good food. Good mood.</p>
          <p>© 2026 Food Ordering App</p>
        </footer>

        <ToastContainer
          position="top-right"
          autoClose={2000}
          theme="colored"
        />

      </div>
    </BrowserRouter>
  );
}

export default App;
