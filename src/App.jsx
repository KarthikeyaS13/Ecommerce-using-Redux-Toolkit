import Dashboard from "./components/Dashboard"
import Cart from "./components/Cart"
import RootLayout from "./components/RootLayout"

import { 
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider
} from "react-router-dom"

function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="cart" element={<Cart />} />
      </Route>
    )
  )

  return <RouterProvider router={router} />
}

export default App;
