import AdminLayout from "@/components/AdminLayout";
import { useAppContext } from "@/context/AppContext";

export default function ViewSubscribers() {
  const { subscribers } = useAppContext();

  return (
    <AdminLayout>
      <div className="admin-header">
        <h1 style={{ margin: 0 }}>Subscribers</h1>
      </div>

      <div className="table-container">
          {subscribers.length === 0 ? (
            <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>No subscribers yet.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Email Address</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {subscribers.map((email, index) => (
                  <tr key={index}>
                    <td>{email}</td>
                    <td>
                      <span style={{ 
                        padding: '4px 8px', 
                        borderRadius: '12px', 
                        backgroundColor: '#d1fae5', 
                        color: '#065f46',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}>
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
      </div>
    </AdminLayout>
  );
}
