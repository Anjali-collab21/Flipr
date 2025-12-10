import { Link, useLocation } from "wouter";

export default function AdminSidebar() {
  const [location] = useLocation();

  const menuItems = [
    { icon: "📊", label: "Dashboard", href: "/admin" },
    { icon: "📁", label: "Projects", href: "/admin/projects" },
    { icon: "👥", label: "Clients", href: "/admin/clients" },
    { icon: "💬", label: "Messages", href: "/admin/contact" },
    { icon: "✉️", label: "Subscribers", href: "/admin/subscribers" },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        Admin Panel
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={`sidebar-link ${isActive ? 'active' : ''}`}>
                <span style={{ fontSize: '20px' }}>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
