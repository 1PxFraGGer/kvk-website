import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SelectCategories } from "./SelectCategories";
import { Topbar } from "./Topbar";
import Navbar from "./Navbar";
import "./Header.css";

import logonav from "../../assets/img/kvklogo1.png";
import adminprofuserimg from "../../assets/img/image.png";

import api from "../api.js";
import { useCustomerAuth } from "../../context/CustomerContext";

export const Header = () => {
  const [categoryItem, setCategoryItem] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryOpen, setCategoryOpen] = useState(false);

  const navigate = useNavigate();
  const { customer, logout, loading } = useCustomerAuth();

  // ✅ Fetch categories (optional, since SelectCategories fetches too)
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get("/categories");
        setCategoryItem(data.map((c) => c.name));
      } catch (err) {
        console.error("Error loading categories:", err);
      }
    };

    fetchCategories();
  }, []);

  // ✅ Fetch cart
  useEffect(() => {
    const fetchCart = async () => {
      if (!customer) {
        setCartItems([]);
        return;
      }

      try {
        const { data } = await api.get("/cart");
        setCartItems(data || []);
      } catch (err) {
        console.error("Error fetching cart:", err);
      }
    };

    fetchCart();
  }, [customer]);

  // ✅ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".header-category")) {
        setCategoryOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () =>
      document.removeEventListener("click", handleClickOutside);
  }, []);

  const cartCount = cartItems.reduce(
    (count, item) => count + (item.quantity || 0),
    0
  );

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    setSearchQuery("");
  };

  if (loading) return <div>Loading...</div>;

  return (
    <header className="site-header">
      <Topbar />

      <div className="header-main">
        {/* LOGO */}
        <div className="header-logo">
          <Link to="/">
            <img src={logonav} alt="KVK Logo" />
          </Link>
        </div>

        {/* SEARCH + CATEGORY */}
        <div className="header-search-wrapper">

          {/* CATEGORY */}
          <div className="header-category">
            <SelectCategories
              open={categoryOpen}
              setOpen={setCategoryOpen}   // ✅ IMPORTANT
            />
          </div>

          {/* SEARCH */}
          <form className="header-search" onSubmit={handleSearch}>
            <input
              type="search"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </form>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="header-actions">
          <Link to="/trackmyorder" className="action-item">
            <i className="fa-solid fa-truck"></i>
            <span>Track</span>
          </Link>

          <Link to="/wishlist" className="action-item">
            <i className="fa-solid fa-heart"></i>
            <span>Wishlist</span>
          </Link>

          <Link to="/cartpage" className="action-item cart-item">
            <i className="fa-solid fa-cart-shopping"></i>
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
            <span>Cart</span>
          </Link>

          {customer ? (
            <div className="profile-dropdown">
              <div className="action-item">
                <i className="fa-solid fa-user"></i>
                <span>Account</span>
              </div>

              <ul className="dropdown-menu">
                <li>
                  <Link to="/profile">My Profile</Link>
                </li>
                <li>
                  <button onClick={handleLogout}>Logout</button>
                </li>
              </ul>
            </div>
          ) : (
            <Link to="/login" className="action-item">
              <i className="fa-solid fa-user"></i>
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>

      <Navbar />
    </header>
  );
};