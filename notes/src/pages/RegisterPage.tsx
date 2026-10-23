import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router"
import { useAuthContext } from "../hooks/useAuthContext.tsx"
import type { User } from "../types.ts"

type RegisterFormValues = {
  email: string
  password: string
  confirmPassword: string
}

export default function RegisterPage() {
  const navigate = useNavigate()
  const { setUser } = useAuthContext()

  const {
    register,
    handleSubmit,
    getValues,
    setError,
    formState: { errors, isValid },
  } = useForm<RegisterFormValues>({
    mode: "onChange",
  })

  const handleRegister = (data: RegisterFormValues) => {
    const params = new URLSearchParams()
    params.set("email", data.email)

    fetch(
      `http://localhost:3000/users?${params.toString()}`
    )
      .then((res) => res.json())
      .then((existing: User[]) => {
        if (existing.length > 0) {
          setError("email", {
            message: "User with this email already exists",
          })
          return
        }

        const newUser: User = {
          id: crypto.randomUUID(),
          email: data.email.trim(),
          password: data.password,
        }

        return fetch("http://localhost:3000/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((user: User) => {
            setUser(user)
            navigate("/notes")
          })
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
        onSubmit={handleSubmit(handleRegister)}
      >
        <h1 className="text-lg font-bold">Register</h1>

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
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email",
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

        <div className="flex flex-col gap-1">
          <label
            className="text-sm"
            htmlFor="confirmPassword"
          >
            Confirm password
          </label>
          <input
            id="confirmPassword"
            className="bg-gray-100 p-2 rounded-md"
            type="password"
            placeholder="Confirm password"
            {...register("confirmPassword", {
              required: "Confirm your password",
              validate: (value) =>
                value === getValues("password") ||
                "Passwords do not match",
            })}
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm">
              {errors.confirmPassword.message}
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
          Register
        </button>

        <p className="text-sm text-gray-600">
          Already have an account?{" "}
          <Link className="underline" to="/login">
            Login
          </Link>
        </p>
      </form>
    </div>
  )
}
