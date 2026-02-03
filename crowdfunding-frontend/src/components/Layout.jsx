import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

function Layout() {
  return (
    <div>
      <NavBar />
      <Outlet />
      <footer>By Charlie Morris</footer>
    </div>
  );
}
export default Layout;
