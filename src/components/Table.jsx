export default function Table({ data, showActions, onAccept, onReject }) {
  return (
    <div className="table-section">
      <table>
        <thead>
          <tr><th>الاسم</th><th>الاشتراك</th><th>المكتب</th><th>الحالة/الإجراء</th></tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.plan}</td>
              <td>{item.desk}</td>
              <td>
                {showActions ? (
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button onClick={() => onAccept(item)} className="accept-btn">قبول</button>
                    <button onClick={() => onReject(item.id)} className="reject-btn">رفض</button>
                  </div>
                ) : (
                  <span className={item.status === "فعال" ? "active-status" : "expired-status"}>
                    {item.status}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}