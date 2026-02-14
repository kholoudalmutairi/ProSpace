import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Statcard from "../components/Statcard";
import Table from "../components/Table";

export default function Dashboard({ members, requests }) {

  const totalCapacity = 10;
  

  const availableDesks = totalCapacity - members.length;

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Header />
        
        <div className="stats-container">
          <Statcard title="المشتركين الحاليين" value={members.length} />
          <Statcard title="طلبات جديدة" value={requests.length} />
          
          <Statcard 
            title="المكاتب المتاحة" 
            value={availableDesks > 0 ? availableDesks : "لا توجد مكاتب"} 
          />
        </div>

        <div className="table-section">
          <h3>قائمة المشتركين</h3>
          <Table data={members} />
        </div>
      </div>
    </div>
  );
}