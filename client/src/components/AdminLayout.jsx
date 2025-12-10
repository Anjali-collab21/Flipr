import AdminSidebar from "./AdminSidebar";
import Navbar from "./Navbar";

export default function AdminLayout({ children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <div className="admin-layout">
        <AdminSidebar />
        <main className="admin-content">
          {children}
        </main>
      </div>
    </div>
  );
}
