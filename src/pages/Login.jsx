import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Login() {
  const navigate = useNavigate();
  return (
    <div className="login-page">
      <div className="login-box">
        <img src={logo} alt="Logo" style={{ width: '150px', display: 'block', margin: '0 auto 20px' }} />
        <h3 style={{ textAlign: 'center' }}>تسجيل الدخول</h3>
        <input type="text" placeholder="اسم المستخدم" style={{ width: '100%', marginBottom: '10px', padding: '10px', boxSizing: 'border-box' }} />
        <input type="password" placeholder="كلمة المرور" style={{ width: '100%', marginBottom: '20px', padding: '10px', boxSizing: 'border-box' }} />
        <button onClick={() => { localStorage.setItem("auth", "true"); navigate("/"); }}>دخول</button>
      </div>
    </div>
  );
}