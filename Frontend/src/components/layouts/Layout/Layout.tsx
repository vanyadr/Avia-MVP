import { Outlet } from "react-router";

const Layout = () => {
   return (
      <main className="main">
         <Outlet />
      </main>
   );
};

export { Layout };
