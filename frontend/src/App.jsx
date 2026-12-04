import { RouterProvider } from "react-router"
import { router } from "./approutes.jsx"
import { AuthProvider } from "./features/auth/authcontext.jsx"

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App

// Timer : 3:06:22