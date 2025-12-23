import { createBrowserRouter } from "react-router-dom";
import { NotFoundPage } from "../components/pages/NotFoundPage";
import { Layout } from "../components/layouts/Layout";
import { HomePage } from "../components/pages/HomePage";

const Router = createBrowserRouter([
   {
      path: "/",
      element: <Layout />,
      children: [
         { index: true, element: <HomePage /> },
         { path: "*", element: <NotFoundPage /> },
      ],
   },
]);

export { Router };
