import React, { useState, useEffect } from "react"; // 1. أضفنا useEffect هنا
import { Routes, Route, Navigate } from "react-router-dom";
import { members as initialMembers, requests as initialRequests } from "./data/mockData";
import Dashboard from "./pages/Dashboard";
import Members from "./pages/Members";
import Requests from "./pages/Requests";
import Login from "./pages/Login"; 
import "./App.css";

export default function App() {
  // 2. غيرنا القيم الأولية لتكون مصفوفات فارغة [] بدلاً من initialMembers و initialRequests
  const [members, setMembers] = useState([]);
  const [requests, setRequests] = useState([]);

  // 3. هذا هو الجزء المطلوب في الصورة (مكان وضع الـ useEffect)
  useEffect(() => {
    // محاكاة جلب البيانات عند تحميل المكون
    setMembers(initialMembers);
    setRequests(initialRequests);
  }, []); // المصفوفة الفارغة تضمن تشغيله مرة واحدة فقط عند البداية

  const handleAccept = (request) => {
    const newMember = { ...request, status: "فعال" };
    setMembers([...members, newMember]);
    setRequests(requests.filter((r) => r.id !== request.id));
  };

  const handleReject = (id) => {
    setRequests(requests.filter((r) => r.id !== id));
  };

  const isAuth = localStorage.getItem("auth") === "true";

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={isAuth ? <Dashboard members={members} requests={requests} /> : <Navigate to="/login" />} />
      <Route path="/members" element={isAuth ? <Members members={members} /> : <Navigate to="/login" />} />
      <Route path="/requests" element={isAuth ? <Requests requests={requests} onAccept={handleAccept} onReject={handleReject} /> : <Navigate to="/login" />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}