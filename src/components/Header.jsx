import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const logout = () => { 
    localStorage.removeItem("auth"); 
    navigate("/login"); 
  };

  return (
    <header className="main-header">
      <div className="header-left">
        <button onClick={logout} className="logout-btn">تسجيل الخروج</button>
      </div>
      <div className="header-center">
        <h2>ProSpace</h2>
      </div>
      <div className="header-right">
      </div>
    </header>
  );
}