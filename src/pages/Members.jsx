import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Table from "../components/Table";


export default function Members({ members }) {
  const [searchTerm, setSearchTerm] = useState("");


  const filteredMembers = members.filter((m) =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Header />
        
        <div className="table-section">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3>قائمة المشتركين ({filteredMembers.length})</h3>
            

            <input 
              type="text" 
              placeholder="ابحث عن اسم مشترك..." 
              className="search-input"
              style={{
                padding: '8px 15px',
                borderRadius: '5px',
                border: '1px solid #ddd',
                width: '250px'
              }}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Table data={filteredMembers} />
          
          {filteredMembers.length === 0 && (
            <p style={{ textAlign: 'center', marginTop: '20px', color: '#999' }}>
              لا يوجد نتائج تطابق بحثك..
            </p>
          )}
        </div>
      </div>
    </div>
  );
}