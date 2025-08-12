import { createBrowserRouter } from "react-router";
import MainLayout from "./MainLayout/MainLayout";
import Home from "./Homes/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    hydrateFallbackElement:<span>Loading.....</span>,
    children: [
      {
        index: true,
        Component: Home,
      },
    ],
  },
]);
