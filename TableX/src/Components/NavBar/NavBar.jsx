import React from "react";
import "./Navbar.css";
import axios from "axios";
import { Link } from "react-router-dom";


// 1. Correct the prop destructuring. Props should be wrapped in a single object {}.
export default function NavBar({ setShowLogin, isLogin }) {
  const signOut = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("No token found! Already signed out.");
      return;
    }

    axios
      .post(
        "/api/v1/auth/logout",
        { token: token },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((response) => {
        console.log("Sign out success:", response.data);

        localStorage.removeItem("token");
        alert("Signed Out Successfully!");

        window.location.reload();
      })
      .catch((error) => {
        console.error("Error during sign out:", error);
        alert("Error logging out. Check console.");
      });
  };

  return (
    <div className="flex flex-row justify-between items-center navbar-main py-2.5 px-5 mr-[200px] ml-[200px] ">
      <img
        className="w-14 bg-[#FFF8E1]"
        src="src/assets/ChatGPT Image Oct 29, 2025, 11_23_08 PM.png"
        alt="Logo"
      />

      {/* The outer <ul> had an extra closing tag, removed it. */}
      <ul className="flex flex-row list-none gap-8 text-[16px]">
        <li className="cursor-pointer hover:border-b-2 hover:border-orange-300 transition-all duration-200">
        <Link to="/">Home</Link>
        </li>
        <li className="cursor-pointer hover:border-b-2 hover:border-orange-300 transition-all duration-200">
          Menu
        </li>
        <li className="cursor-pointer hover:border-b-2 hover:border-orange-300 transition-all duration-200">
          About
        </li>
        <li className="cursor-pointer hover:border-b-2 hover:border-orange-300 transition-all duration-200">
          Contacts
        </li>

        {/* Conditional rendering for Admin Panel is correctly using localStorage */}
        {localStorage.getItem("role") === "ADMIN" && (
         <Link to="/admin" className="cursor-pointer hover:border-b-2 hover:border-orange-300 transition-all duration-200">
                <li>Admin Panel</li>
            </Link>
        )}
      </ul>

      {/* Removed the redundant closing </ul> tag */}

      <div className="flex flex-row items-center gap-6">
        <img
          className="w-5"
          src="src/assets/search_icon.png"
          alt="Search Icon"
        />

        {/* CORRECTION 1: Changed 'if' statement to a conditional JSX block (&& operator) */}
        {(localStorage.getItem("role") === "CUSTOMER" ||
          localStorage.getItem("role") === null) && (
          <img
            className="w-6"
            src="src/assets/basket_icon.png"
            alt="Basket Icon"
          />
        )}

        {/* The sign-in/sign-out logic using the ternary operator is correct. */}
        {isLogin ? (
          // If 'isLogin' is true, show 'Sign Out'
          <button
            className="text-[14px] border-orange-300 px-3 py-1 border rounded-md hover:bg-orange-200"
            onClick={() => {
              // CORRECTION 2: Removed redundant setShowLogin(true) from Sign Out
              signOut();
            }}
          >
            Sign Out
          </button>
        ) : (
          // If 'isLogin' is false (or falsy), show 'Sign In'
          <button
            className="text-[14px] border-orange-300 px-3 py-1 border rounded-md hover:bg-orange-200"
            onClick={() => setShowLogin(true)} // This usually opens a login modal
          >
            Sign In
          </button>
        )}
      </div>
    </div>
  );
}
