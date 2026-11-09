import { Link } from "react-router"

export default function HomePage(){
  return (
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
  )
}