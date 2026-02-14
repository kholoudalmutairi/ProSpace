import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Table from "../components/Table";

export default function Requests({ requests, onAccept, onReject }) {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Header />
        <h3 style={{ padding: "0 20px" }}>إدارة الطلبات الجديدة</h3>
        <Table 
          data={requests} 
          showActions={true} 
          onAccept={onAccept} 
          onReject={onReject} 
        />
      </div>
    </div>
  );
}