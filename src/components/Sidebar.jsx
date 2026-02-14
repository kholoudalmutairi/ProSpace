import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <img src={logo} alt="Logo" className="sidebar-logo" />
      <nav style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} end>الرئيسية</NavLink>
        <NavLink to="/members" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>المشتركين</NavLink>
        <NavLink to="/requests" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>الطلبات الجديدة</NavLink>
      </nav>
    </aside>
  );
}