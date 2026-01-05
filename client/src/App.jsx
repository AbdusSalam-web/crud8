import { createBrowserRouter, RouterProvider } from "react-router";
import AppLayout from "./layout/AppLayout";
import Home from "./pages/Home";
import Add from "./pages/Add";
import Edit from "./pages/Edit";
const App = () => {
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <Error />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "add",
          element: <Add />,
        },
        {
          path: "edit/:id",
          element: <Edit />,
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={myRouter} />
    </>
  );
};

export default App;
