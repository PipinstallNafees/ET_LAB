import React, { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const searchKeyRef = useRef();
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    const searchKey = searchKeyRef.current.value.trim();
    if (!searchKey) {
      navigate("/search");
    } else {
      navigate(`/search/${searchKey}`);
      searchKeyRef.current.value = "";
    }
  }

  return (
    <>
      <style>{`
        .nav-container {
          display: flex;
          align-items: center;
          padding: 15px 40px;
          background-color: #ffffff;
          border-bottom: 1px solid #eaeaea;
          font-family: 'Inter', sans-serif;
          gap: 40px; /* Space between logo and the links group */
        }

        .brand-logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: #333;
          text-decoration: none;
          letter-spacing: -1px;
        }

        .brand-logo span {
          color: #007bff;
        }

        .nav-items-group {
          display: flex;
          align-items: center;
          gap: 25px; /* Space between Home, Search, and Searchbox */
        }

        .nav-links {
          display: flex;
          gap: 20px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-link-item {
          text-decoration: none;
          color: #666;
          font-weight: 600;
          font-size: 0.9rem;
          text-transform: uppercase;
          transition: color 0.2s;
        }

        .nav-link-item:hover {
          color: #007bff;
        }

        .search-box {
          display: flex;
          align-items: center;
          background: #f4f4f4;
          padding: 4px 12px;
          border-radius: 20px;
        }

        .search-box input {
          border: none;
          background: transparent;
          outline: none;
          padding: 4px;
          font-size: 0.85rem;
          width: 130px;
        }

        .search-btn {
          border: none;
          background: transparent;
          cursor: pointer;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .nav-container { 
            padding: 15px 20px; 
            flex-direction: column; 
            gap: 15px; 
            align-items: flex-start; 
          }
          .nav-items-group { width: 100%; justify-content: space-between; }
        }
      `}</style>

      <nav className="nav-container">
        {/* Logo on the left */}
        <Link to="/" className="brand-logo">
          campus<span>Trade</span>
        </Link>

        {/* Home, Search, and Searchbox all bunched together next to logo */}
        <div className="nav-items-group">
          <ul className="nav-links">
            <li>
              <Link to="/" className="nav-link-item">Home</Link>
            </li>
            <li>
              <Link to="/search" className="nav-link-item">Search</Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;