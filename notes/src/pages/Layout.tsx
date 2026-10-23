import { useAuthContext } from "../hooks/useAuthContext.tsx"
import { Link, Navigate, Outlet } from "react-router"

export default function Layout() {
  const { user, setUser } = useAuthContext()
  if (!user) {
    return <Navigate to="/login" />
  }

  return (
    <div>
      <header>
        <div>
          <Link to="/">Notes</Link>
        </div>
        <div>
          <button onClick={() => setUser(null)}>
            Logout
          </button>
        </div>
      </header>
      <div>Layout</div>
      <Outlet />
    </div>
  )
}
