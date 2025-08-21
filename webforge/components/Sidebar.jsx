import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router";

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef(null);

  // Close sidebar if click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Toggle button for mobile */}
      <button
      style={{border:"none"}}
        className="d-md-none m-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "Close" : <i className='bxr  bx-menu-wide'  ></i> }
      </button>

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`sidebar sidebar-narrow-unfoldable border-end ${isOpen ? "show" : ""}`}
      >
        <div className="border-bottom">
          <ul className="sidebar-nav">
            <li className="nav-item">
              <p className="nav-link">
                <span style={{ fontSize: 25 }}>
                  <i className="bxr bx-blocks"></i>
                  <span className="ms-2"> WEBFORGE</span>
                </span>
              </p>
            </li>
          </ul>
        </div>
        <ul className="sidebar-nav">
          <li className="nav-title">Navigate</li>
          <li className="nav-item">
            <Link className="nav-link" to={"/"}>
              <i className="bxr bx-dashboard-alt nav-icon"></i> Dashboard
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to={"/my-websites"}>
              <i className="bxr bx-iframe nav-icon"></i> My Websites
              <span className="badge bg-primary ms-auto">NEW</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to={"/create"}>
              <i className="bxr bx-file-plus nav-icon"></i> New Website
            </Link>
          </li>
          <li className="nav-item mt-auto">
            <a className="nav-link" href="https://buymeacoffee.com/nerdparth">
              <i className="bxr bx-donate-heart nav-icon"></i> Donate <strong className="ms-2">TO US</strong>
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">
              <i className="bxr bx-arrow-out-left-square-half nav-icon"></i> Logout
            </a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
