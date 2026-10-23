import { useAuthContext } from "../hooks/useAuthContext.tsx"
import { Link, Navigate, Outlet } from "react-router"

export default function Layout() {
  const { user, setUser } = useAuthContext()
  if (!user) {
    return <Navigate to="/login" />
  }

  return (
    <>
      <header className="bg-gray-100 p-4 md:p-8 lg:p-12 flex items-center justify-between">
        <div>
          <Link className="test-lg font-bold  " to="/">
            Notes
          </Link>
        </div>
        <div>
          <button
            className="text-sm text-green-100 bg-red-400 p-2 rounded-md active:bg-red-600 hover:bg-red-500"
            onClick={() => setUser(null)}
          >
            Logout
          </button>
        </div>
      </header>
      <main className="p-4 md:p-8 lg:p-12">
        <Outlet />
      </main>
    </>
  )
}
