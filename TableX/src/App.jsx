import React from "react";
import NavBar from "./Components/NavBar/Navbar";
import Home from "./Pages/Home/Home";
import AdminPanel from "./Pages/AdminPanel/AdminPanel";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPopup from "./Components/LoginPopUp/LogingPopUp";

const App = () => {
  const [showLoging, setShowLogin] = React.useState(false);
  const [isLogin, setIsLogin] = React.useState(false);  

  
  return (
    <>
      {showLoging&&isLogin===false? <LoginPopup setShowLogin={setShowLogin} setIsLogin={setIsLogin}  /> : <></>}
      <div>
        <Router>
          <NavBar setShowLogin={setShowLogin} isLogin={isLogin} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </Router>
      </div>
    </>
  );
};

export default App;
