import React from "react";
import "./Category.css";

const Category = () => {
  const categories = [
    { name: "Furniture", img: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4" },
    { name: "Lighting", img: "https://thumbs.dreamstime.com/b/exhibition-space-shop-window-front-lighting-furniture-shopping-mall-79990427.jpg" },
    { name: "Decor", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" },
  ];

  return (
    <section className="category">
      <h2>Shop by Category</h2>
      <div className="category-container">
        {categories.map((cat, index) => (
          <div key={index} className="category-card">
            <img src={cat.img} alt={cat.name} />
            <h3>{cat.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;
