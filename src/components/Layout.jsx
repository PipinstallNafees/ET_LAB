import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout() {
  return (
    <div>
      <Navbar />   {/* ✅ MUST be JSX */}
      <Outlet />   {/* ✅ MUST be JSX */}
    </div>
  );
}

export default Layout;