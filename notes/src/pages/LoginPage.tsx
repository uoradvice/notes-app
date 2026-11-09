import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router"
import { useAuthContext } from "../hooks/useAuthContext.tsx"

type LoginFormValues = {
  email: string
  password: string
}

export default function LoginPage() {
  const navigate = useNavigate()
  const { setUser } = useAuthContext()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isValid },
  } = useForm<LoginFormValues>({
    mode: "onBlur", // "onChange"
  })

  const handleLogin = (data: LoginFormValues) => {
    const params = new URLSearchParams()
    params.set("email", data.email)
    params.set("password", data.password)
    fetch(
      `http://localhost:3000/users?${params.toString()}`
    )
      .then((res) => res.json())
      .then(([user]) => {
        if (user) {
          setUser(user)
          navigate("/notes")
        } else {
          setError("root", {
            message: "Invalid email or password",
          })
        }
      })
      .catch(() => {
        setError("root", {
          message: "Failed to connect to server",
        })
      })
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form
        className="w-full max-w-sm flex flex-col gap-4 border rounded-md p-6"
        onSubmit={handleSubmit(handleLogin)}
      >
        <h1 className="text-lg font-bold">Login</h1>

        <div className="flex flex-col gap-1">
          <label className="text-sm" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            className="bg-gray-100 p-2 rounded-md"
            type="text"
            placeholder="Email"
            {...register("email", {
              required: "Email is required",
              minLength: {
                value: 3,
                message:
                  "Email must be at least 3 characters",
              },
            })}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className="bg-gray-100 p-2 rounded-md"
            type="password"
            placeholder="Password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 4,
                message:
                  "Password must be at least 4 characters",
              },
            })}
          />
          {errors.password && (
            <p className="text-red-500 text-sm">
              {errors.password.message}
            </p>
          )}
        </div>

        {errors.root && (
          <p className="text-red-500 text-sm">
            {errors.root.message}
          </p>
        )}

        <button
          className="bg-gray-100 p-2 rounded-md active:bg-gray-300 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
          type="submit"
          disabled={!isValid}
        >
          Login
        </button>

        <p className="text-sm text-gray-600">
          No account?{" "}
          <Link className="underline" to="/register">
            Register
          </Link>
        </p>
      </form>
    </div>
  )
}
