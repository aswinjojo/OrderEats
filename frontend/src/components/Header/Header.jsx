import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header-contents">
        <h2>Delicious meals, delivered to you</h2>
        <p>
          Browse our wide selection of dishes made with quality ingredients.
          Whether you're in the mood for something light or hearty, we've got
          you covered—fresh and fast, every time.
        </p>
        <button>View Menu</button>
      </div>
    </div>
  );
};

export default Header;
