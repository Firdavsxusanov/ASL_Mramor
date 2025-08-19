import { createBrowserRouter, RouterProvider } from "react-router-dom"
import RouterLayout from "./layout/RouterLayout"
import Home from "./pages/Home"

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RouterLayout />,
      children: [
        {
          index: true,
          element: <Home />
        }
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App
