import { RouterProvider } from "react-router"
import { router } from "./approutes.jsx"
import { AuthProvider } from "./features/auth/authcontext.jsx"
import { InterviewProvider } from "./features/interview/interviewcontext.jsx"

function App() {
  return (
    <AuthProvider>
      <InterviewProvider>
        <RouterProvider router={router} />
      </InterviewProvider>
    </AuthProvider>
  )
}

export default App