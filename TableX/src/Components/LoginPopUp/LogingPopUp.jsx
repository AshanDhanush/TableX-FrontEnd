import React, { useState } from "react";
import "./LogingPopUp.css";
import axios from "axios";

const LogingPopUp = ({ setShowLogin, setIsLogin }) => {
  const [currentState, setCurrentState] = useState("Login");
  // It's recommended to initialize 'role' to a valid option like 'Customer'
  const [role, setRole] = useState("Customer");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        if (currentState === "Login") {
            // --- 1. Login Authentication ---
            const loginResponse = await axios.post("/api/v1/auth/login", {
                email: formData.email,
                password: formData.password,
            });

            const token = loginResponse.data.token;
            console.log("Login success:", loginResponse.data);
            alert("Login Successful!");
            localStorage.setItem("token", token);
            
            // --- 2. Fetch User Role ---
            const roleResponse = await fetch(
                `/api/v1/auth/getroll/${formData.email}`,//using template literals
                {
                    method: "GET",
                    headers: {
                        // NOTE: Content-Type: application/json is sent, but server may return text
                        Authorization: `Bearer ${token}`, 
                    },
                }
            );

            // 2a. Check for non-OK status (e.g., 401, 403, 500)
            if (!roleResponse.ok) {
                // Read the error body text for a more informative error
                const errorText = await roleResponse.text();
                // Throw an error that includes the status for the catch block to handle
                throw new Error(`Failed to fetch role: Status ${roleResponse.status}. Details: ${errorText.substring(0, 100)}...`);
            }

            // 2b. CORRECTION: Read the response as PLAIN TEXT since your backend returns "ADMIN", not JSON.
            const roleString = await roleResponse.text();
            
            // Trim whitespace and ensure capitalization is correct
            const userRole = roleString.trim().toUpperCase(); 
            
            // Final check on the retrieved string to ensure it's not empty
            if (userRole.length === 0) {
                 console.warn("Role fetch succeeded but returned an empty role string. Assuming default.");
                 const defaultRole = "CUSTOMER";
                 localStorage.setItem("role", defaultRole);
                 setRole(defaultRole);
            } else {
                console.log("User role fetched successfully:", userRole);
                localStorage.setItem("role", userRole);
                setRole(userRole);
            }
            
            // --- 3. Final UI Updates ---
            setShowLogin(false);
            setIsLogin(true); 
            
        } else if (currentState === "Sign Up") {
            // --- Sign Up Logic ---
            console.log(formData.password); 
            
            const registerResponse = await axios.post("/api/v1/auth/register", {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                roles: [role.toUpperCase()], 
            });

            console.log("Register success:", registerResponse.data);
            alert("Registration Successful!");
            setCurrentState("Login");
        }
    } catch (error) {
        console.error("Error:", error);
        
        let errorMessage = "Something went wrong. Please check your inputs.";
        
        // Handle axios errors (for login/register)
        if (error.response?.data?.message) {
            errorMessage = error.response.data.message; 
        } 
        // Handle fetch errors (for role fetch)
        else if (error.message.startsWith("Failed to fetch role")) {
            // Use the specific error message thrown above
            errorMessage = error.message; 
        }
        
        alert(errorMessage);
    }
};

  return (
    <div className="login-popup">
      <form className="login-pop-container" onSubmit={handleSubmit}>
        <div className="login-popup-title">
          <h2>{currentState}</h2>
          <img
            src="src/assets/cross_icon.png"
            alt="close"
            // FIX 1: Wrap multiple statements in onClick in curly braces {} if needed, 
            // but in this case, only one statement is used, so it's OK, but the original 
            // trailing semicolon was redundant. I've cleaned it up.
            onClick={() => setShowLogin(false)}
            style={{ cursor: "pointer" }}
          />
        </div>

        <div className="login-popup-inputs">
          {currentState === "Login" ? (
            <>
              <input
                type="email"
                name="email"
                placeholder="Enter your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Enter your Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </>
          ) : (
            <>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Create Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="Customer">Customer</option>
                <option value="Admin">Admin</option>
                <option value="Employee">Employee</option>
              </select>
            </>
          )}
          <button type="submit">
            {currentState === "Sign Up" ? "Create Account" : "Login"}
          </button>
        </div>

        <div className="login-popup-conditions">
          <input type="checkbox" required />
          <p>
            By continuing, I agree to the **Terms of Use & Privacy Policy**.
          </p>
        </div>

        {currentState === "Login" ? (
          <p>
            Create a new account?{" "}
            <span
              className="form-switch"
              onClick={() => setCurrentState("Sign Up")}
            >
              Click here
            </span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span
              className="form-switch"
              
              onClick={() => {
                setCurrentState("Login");
              }}
            >
              Login here
            </span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LogingPopUp;