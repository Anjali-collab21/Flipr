import { ReactNode } from "react";
import AdminSidebar from "./AdminSidebar";
import Navbar from "./Navbar";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar /> {/* Reusing navbar for mobile toggle access mainly, or we can build a specific admin header */}
      <div className="flex flex-1">
        <AdminSidebar />
        <main className="flex-1 p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
