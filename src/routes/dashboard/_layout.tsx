import { Outlet } from "react-router-dom";
import Header from "../../../components/Header";
import Navbar from "../../../components/Navbar";

export default function DashboardLayout() {
  return (
    <div className="pt-16">
      {/* Navbar */}
      <Header />
      <Navbar/>

      {/* Main content */}
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
