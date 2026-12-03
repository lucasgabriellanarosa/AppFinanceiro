import Navbar from "@/components/Navbar/Navbar";
import SideBar from "@/components/Navbar/SideBar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AuthProvider } from "@/contexts/AuthContext";
import { Outlet } from "react-router";

export default function Layout() {
  return (
    <AuthProvider>
      <SidebarProvider>
        <SideBar />

        <SidebarInset>
          <Navbar />

          <main className="flex flex-1 flex-col p-4 gap-4 bg-slate-50">
            <Outlet />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </AuthProvider>
  );
}
