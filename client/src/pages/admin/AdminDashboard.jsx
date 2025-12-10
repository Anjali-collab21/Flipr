import AdminLayout from "@/components/AdminLayout";
import { useAppContext } from "@/context/AppContext";

export default function AdminDashboard() {
  const { projects, clients, messages, subscribers } = useAppContext();

  const stats = [
    { title: "Total Projects", value: projects.length },
    { title: "Happy Clients", value: clients.length },
    { title: "Messages Received", value: messages.length },
    { title: "Subscribers", value: subscribers.length },
  ];

  return (
    <AdminLayout>
      <div className="admin-header">
        <h1 style={{ margin: 0 }}>Dashboard</h1>
      </div>
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-label">{stat.title}</div>
            <div className="stat-value">{stat.value}</div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
