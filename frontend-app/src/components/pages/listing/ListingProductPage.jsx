import { Link } from "react-router-dom";
import React from "react";
import wishlistimg from "../../assets/wishlist.png";
import previewimg from "../../assets/eyeicon.jpg";

export const ListingProductPage = ({ catproducts1 }) => {
  return (
    <div className="product-card">

      {/* Badge */}
      <span className="product-badge">Hot</span>

      {/* Image */}
      <div className="product-imgcard">
        <img
          className="product-image"
          src={catproducts1.pimage}
          alt={catproducts1.title}
        />

        {/* Overlay */}
        <div className="img_overlay">
          <ul className="list-product-overlay">
            <li className="list-item-overlay">
              <img src={wishlistimg} alt="Wishlist" />
            </li>
            <li className="list-item-overlay">
              <img src={previewimg} alt="Preview" />
            </li>
          </ul>
        </div>
      </div>

      {/* Content */}
      <div className="product-contentcard">

        {/* Category */}
        <span className="catName">{catproducts1.name}</span>

        {/* Title */}
        <h2 className="products-name">
          {catproducts1.title}
        </h2>

        {/* Ratings */}
        <div className="product-ratings">
          ⭐⭐⭐☆☆
        </div>

        {/* Description */}
        <h6 className="products-description">
          {catproducts1.pdescription}
        </h6>

        {/* Vendor */}
        <h6 className="products-description">
          By {catproducts1.vendorname}
        </h6>

        {/* Price */}
        <div className="price">
          <span className="original-price">
            {catproducts1.orgprice}
          </span>

          <span className="discount-price">
            {catproducts1.disprice}
          </span>

          <button className="addtocart">
            <i className="fa-solid fa-cart-shopping"></i>
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
};