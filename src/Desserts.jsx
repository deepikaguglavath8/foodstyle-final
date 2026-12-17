
import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast } from "react-toastify";
import "./Desserts.css";

function Desserts() {
  const dispatch = useDispatch();

  const dessertItems = [
    { id: 101, name: "Chocolate Cake", price: 150, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" },
    { id: 102, name: "Black Forest Cake", price: 180, image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500" },
    { id: 103, name: "Red Velvet Cake", price: 200, image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500" },
    { id: 104, name: "Chocolate Brownie", price: 100, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" },
    { id: 105, name: "Chocolate Ice Cream", price: 90, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
    { id: 106, name: "Vanilla Ice Cream", price: 80, image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=500" },
    { id: 107, name: "Strawberry Ice Cream", price: 90, image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500" },
    { id: 108, name: "Chocolate Donut", price: 70, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500" },
    { id: 109, name: "Glazed Donut", price: 60, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500" },
    { id: 110, name: "Cupcake", price: 80, image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500" },
    { id: 111, name: "Cheesecake", price: 160, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500" },
    { id: 112, name: "Blueberry Cheesecake", price: 180, image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=500" },
    { id: 113, name: "Gulab Jamun", price: 60, image: "https://images.unsplash.com/photo-1666190092159-7e9c7e5e0e5d?w=500" },
    { id: 114, name: "Rasmalai", price: 90, image: "https://images.unsplash.com/photo-1601303516534-6d3d9c2b7f7b?w=500" },
    { id: 115, name: "Rasgulla", price: 70, image: "https://images.unsplash.com/photo-1666190092159-7e9c7e5e0e5d?w=500" },
    { id: 116, name: "Jalebi", price: 50, image: "https://images.unsplash.com/photo-1601303516534-6d3d9c2b7f7b?w=500" },
    { id: 117, name: "Kulfi", price: 70, image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=500" },
    { id: 118, name: "Chocolate Mousse", price: 120, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500" },
    { id: 119, name: "Waffles", price: 140, image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500" },
    { id: 120, name: "Pancakes", price: 130, image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500" }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(item.name + " successfully added to cart!");
  };

  return (
    <div className="dessert-page">
      <h1>Sweet Desserts 🍰</h1>
      <p className="dessert-subtitle">
        Enjoy delicious sweets and desserts
      </p>

      <div className="dessert-container">
        {dessertItems.map((item) => (
          <div className="dessert-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="dessert-info">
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

export default Desserts;
