import { createBrowserRouter, Link } from "react-router"
import { RouterProvider } from "react-router/dom"
import LoginPage from "./pages/LoginPage.tsx"
import RegisterPage from "./pages/RegisterPage.tsx"
import NotesPage from "./pages/NotesPage.tsx"
import AuthProvider from "./hooks/useAuthContext.tsx"
import Layout from "./pages/Layout.tsx"
import CreateNotePage from "./pages/CreateNotePage.tsx"
import EditNotePage from "./pages/EditNotePage.tsx"
import NoteViewPage from "./pages/NoteViewPage.tsx"

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Notes</h1>
        <div className="flex gap-2">
          <Link
            className="bg-gray-100 p-2 rounded-md active:bg-gray-300 hover:bg-gray-200"
            to="/login"
          >
            Login
          </Link>
          <Link
            className="bg-gray-100 p-2 rounded-md active:bg-gray-300 hover:bg-gray-200"
            to="/register"
          >
            Register
          </Link>
        </div>
      </div>
    ),
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    element: <Layout />,
    children: [
      {
        path: "/notes",
        element: <NotesPage />,
      },
      {
        path: "/notes/new",
        element: <CreateNotePage />,
      },
      {
        path: "/notes/:id",
        element: <NoteViewPage />,
      },
      {
        path: "/notes/:id/edit",
        element: <EditNotePage />,
      },
    ],
  },
])

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}
