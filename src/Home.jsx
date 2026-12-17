
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice.js";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");

  const foodItems = [
    {
      id: 101,
      name: "Veg Biryani",
      price: 180,
      category: "Veg",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0"
    },
    {
      id: 102,
      name: "Paneer Butter Masala",
      price: 220,
      category: "Veg",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7"
    },
    {
      id: 103,
      name: "Chicken Biryani",
      price: 250,
      category: "Non-Veg",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c"
    },
    {
      id: 104,
      name: "Chicken 65",
      price: 200,
      category: "Non-Veg",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
    },
    {
      id: 105,
      name: "Chocolate Cake",
      price: 150,
      category: "Desserts",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
    },
    {
      id: 106,
      name: "Ice Cream",
      price: 100,
      category: "Desserts",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb"
    }
  ];

  const filteredItems = foodItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(item.name + " successfully added to cart!");
  };

  return (
    <div className="home-page">

      <section className="home-banner">
        <h1>Discover the Best Food Near You</h1>
        <p>Order delicious food and enjoy every bite!</p>

        <div className="home-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search for biryani, pizza, desserts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button onClick={() => setSearch("")}>✕</button>
          )}
        </div>
      </section>

      <section className="home-categories">
        <h2>Explore Categories</h2>

        <div className="category-list">
          <Link to="/veg" className="category-card">
            <span>🥗</span>
            <h3>Veg</h3>
          </Link>

          <Link to="/nonveg" className="category-card">
            <span>🍗</span>
            <h3>Non-Veg</h3>
          </Link>

          <Link to="/desserts" className="category-card">
            <span>🍰</span>
            <h3>Desserts</h3>
          </Link>
        </div>
      </section>

      <section className="popular-foods">
        <h2>{search ? "Search Results" : "Popular Food Items"}</h2>

        {filteredItems.length === 0 ? (
          <p className="no-food">No food items found!</p>
        ) : (
          <div className="food-grid">
            {filteredItems.map((item) => (
              <div className="food-card" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="food-info">
                  <h3>{item.name}</h3>
                  <p>{item.category}</p>
                  <h4>₹{item.price}</h4>

                  <button onClick={() => handleAddToCart(item)}>
                    Add to Cart +
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

export default Home;
