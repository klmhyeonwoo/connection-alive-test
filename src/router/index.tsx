import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "../App";
import Test from "../Test";

export default function Router() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <App />,
    },
    {
      path: "/test",
      element: <Test />,
    },
  ]);

  return <RouterProvider router={router} />;
}
