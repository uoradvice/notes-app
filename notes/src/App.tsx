import { createBrowserRouter, Link } from "react-router"
import { RouterProvider } from "react-router/dom"
import LoginPage from "./pages/LoginPage.tsx"
import NotesPage from "./pages/NotesPage.tsx"
import AuthProvider from "./hooks/useAuthContext.tsx"
import Layout from "./pages/Layout.tsx"

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <div>Home page</div>
        <Link to="/login">Login</Link>
      </div>
    ),
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    element: <Layout />,
    children: [
      {
        path: "/notes",
        element: <NotesPage />,
      }
    ]
  },
])

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

// ЗАКОНЧИЛ НА ВИДЕО 5, 26:51
