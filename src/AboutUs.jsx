
import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <h1>About FoodStyle</h1>
        <p>Good Food. Good Mood. Delivered With Love!</p>
      </section>

      <section className="about-content">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"
            alt="Delicious food"
          />
        </div>

        <div className="about-text">
          <h2>Welcome to FoodStyle!</h2>
          <p>
            FoodStyle is your favourite online food ordering
            destination. We help you discover delicious food
            and enjoy your favourite meals.
          </p>

          <p>
            From tasty vegetarian dishes to delicious non-veg
            meals and desserts, we bring different food choices
            together in one place.
          </p>

          <p>
            Our goal is to make food ordering simple, easy
            and enjoyable for everyone.
          </p>
        </div>
      </section>

      <section className="about-features">
        <div className="feature-card">
          <h2>🍕</h2>
          <h3>Delicious Food</h3>
          <p>Explore a variety of tasty food items.</p>
        </div>

        <div className="feature-card">
          <h2>🛒</h2>
          <h3>Easy Ordering</h3>
          <p>Add your favourite items to your cart easily.</p>
        </div>

        <div className="feature-card">
          <h2>❤️</h2>
          <h3>Customer Happiness</h3>
          <p>Your happiness is our priority.</p>
        </div>
      </section>

    </div>
  );
}

export default AboutUs;
