
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast } from "react-toastify";
import "./Veg.css";

function Veg() {
  const dispatch = useDispatch();

  const vegItems = [
    { id: 201, name: "Veg Biryani", price: 150, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500" },
    { id: 202, name: "Paneer Biryani", price: 180, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
    { id: 203, name: "Paneer Butter Masala", price: 190, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
    { id: 204, name: "Masala Dosa", price: 80, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500" },
    { id: 205, name: "Idli Sambar", price: 60, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500" },
    { id: 206, name: "Veg Fried Rice", price: 120, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: 207, name: "Veg Noodles", price: 110, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 208, name: "Chole Bhature", price: 130, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500" },
    { id: 209, name: "Palak Paneer", price: 170, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
    { id: 210, name: "Aloo Paratha", price: 90, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500" },
    { id: 211, name: "Mushroom Masala", price: 160, image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500" },
    { id: 212, name: "Veg Pizza", price: 200, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500" },
    { id: 213, name: "Veg Burger", price: 100, image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500" },
    { id: 214, name: "Paneer Tikka", price: 180, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500" },
    { id: 215, name: "Gobi Manchurian", price: 130, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 216, name: "Veg Pulao", price: 140, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500" },
    { id: 217, name: "Dal Tadka", price: 120, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500" },
    { id: 218, name: "Pav Bhaji", price: 100, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500" },
    { id: 219, name: "Veg Sandwich", price: 80, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500" },
    { id: 220, name: "Hakka Noodles", price: 130, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(item.name + " successfully added to cart!");
  };

  return (
    <div className="food-page">
      <h1>Pure Veg Food 🥗</h1>
      <p className="food-subtitle">Delicious vegetarian dishes for you</p>

      <div className="food-container">
        {vegItems.map((item) => (
          <div className="food-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="food-info">
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              <button onClick={() => handleAddToCart(item)}>
                Add +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Veg;
