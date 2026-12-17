
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast } from "react-toastify";
import "./NonVeg.css";

function NonVeg() {
  const dispatch = useDispatch();

  const nonVegItems = [
    { id: 1, name: "Chicken Biryani", price: 180, image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500" },
    { id: 2, name: "Mutton Biryani", price: 250, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500" },
    { id: 3, name: "Chicken Fried Rice", price: 160, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: 4, name: "Chicken 65", price: 180, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 5, name: "Chicken Tikka", price: 220, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
    { id: 6, name: "Butter Chicken", price: 240, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 7, name: "Chicken Lollipop", price: 190, image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=500" },
    { id: 8, name: "Fish Fry", price: 200, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500" },
    { id: 9, name: "Fish Biryani", price: 220, image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500" },
    { id: 10, name: "Prawns Fry", price: 260, image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500" },
    { id: 11, name: "Egg Biryani", price: 150, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500" },
    { id: 12, name: "Egg Fried Rice", price: 130, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: 13, name: "Chicken Noodles", price: 170, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 14, name: "Mutton Curry", price: 250, image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=500" },
    { id: 15, name: "Chicken Curry", price: 190, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 16, name: "Chicken Burger", price: 150, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" },
    { id: 17, name: "Chicken Pizza", price: 250, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500" },
    { id: 18, name: "Grilled Chicken", price: 280, image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500" },
    { id: 19, name: "Chicken Shawarma", price: 140, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500" },
    { id: 20, name: "Chicken Kebab", price: 210, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(item.name + " successfully added to cart!");
  };

  return (
    <div className="nonveg-page">
      <h1>Non-Veg Special 🍗</h1>
      <p className="nonveg-subtitle">
        Delicious non-vegetarian dishes for you
      </p>

      <div className="nonveg-container">
        {nonVegItems.map((item) => (
          <div className="nonveg-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="nonveg-info">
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

export default NonVeg;
