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
    <div className="w-64 bg-gray-900 min-h-screen text-white flex-shrink-0 hidden md:block">
      <div className="p-6">
        <h2 className="text-2xl font-bold">Admin Panel</h2>
      </div>
      <nav className="mt-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={`flex items-center px-6 py-4 cursor-pointer transition-colors ${isActive ? 'bg-primary text-primary-foreground' : 'text-gray-300 hover:bg-gray-800'}`}>
                <Icon className="h-5 w-5 mr-3" />
                <span className="font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
