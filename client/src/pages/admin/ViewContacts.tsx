import AdminLayout from "@/components/AdminLayout";
import { useAppContext } from "@/context/AppContext";

export default function ViewContacts() {
  const { messages } = useAppContext();

  return (
    <AdminLayout>
      <div className="admin-header">
        <h1 style={{ margin: 0 }}>Contact Messages</h1>
      </div>

      <div className="table-container">
          {messages.length === 0 ? (
            <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>No messages received yet.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>City</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((msg) => (
                  <tr key={msg.id}>
                    <td style={{ fontWeight: '500' }}>{msg.fullName}</td>
                    <td>{msg.email}</td>
                    <td>{msg.mobile}</td>
                    <td>{msg.city}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
      </div>
    </AdminLayout>
  );
}
