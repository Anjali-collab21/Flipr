import { Link, useLocation } from "wouter";
import { LayoutDashboard, FolderKanban, Users, MessageSquare, Mail } from "lucide-react";

export default function AdminSidebar() {
  const [location] = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
    { icon: FolderKanban, label: "Projects", href: "/admin/projects" },
    { icon: Users, label: "Clients", href: "/admin/clients" },
    { icon: MessageSquare, label: "Messages", href: "/admin/contact" },
    { icon: Mail, label: "Subscribers", href: "/admin/subscribers" },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        Admin Panel
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={`sidebar-link ${isActive ? 'active' : ''}`}>
                <Icon size={20} />
                <span>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
