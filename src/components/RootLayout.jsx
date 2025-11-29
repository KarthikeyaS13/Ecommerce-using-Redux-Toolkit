import { Outlet } from "react-router-dom";
import NavbarPanel from "./NavbarPanel";

const RootLayout = () => {
  return (
    <>
      <NavbarPanel />
      <main className="container mt-4">
        <Outlet />
      </main>
    </>
  );
};

export default RootLayout;
