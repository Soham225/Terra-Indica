import { useContext } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const [mode, setMode] = useState("sign-up");
  const [error, setError] = useState(null);

  const { signUp, logIn } = useContext(AuthContext);

  function Submit(data) {
    let res;
    if (mode === "sign-up") {
      res = signUp(data.email, data.password, data.name);
    } else {
      res = logIn(data.email, data.password);
    }

    if (res.success) {
      navigate("/");
    } else {
      setError(res.error);
    }
  }

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="border p-4 flex flex-col gap-4 text-center rounded-md space-y-6 max-w-md w-full">
        <h2 className="text-3xl font-bold text-green-500">
          {mode === "sign-up" ? "Sign Up" : "Sign In"}
        </h2>

        {error && <div className="bg-red-400 rounded-md p-2">{error}</div>}

        <form className="space-y-6" onSubmit={handleSubmit(Submit)}>
          {mode === "sign-up" && (
            <div className="flex flex-col gap-4 text-left">
              <label htmlFor="name" className="font-semibold text-xl">
                Name:
              </label>
              <input
                id="name"
                className="border rounded-md px-2 py-1"
                type="text"
                placeholder="@your name.."
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && (
                <span className="text-red-600">{errors.name.message}</span>
              )}
            </div>
          )}

          <div className="flex flex-col gap-4 text-left">
            <label htmlFor="email" className="font-semibold text-xl">
              Email:
            </label>
            <input
              id="email"
              className="border rounded-md px-2 py-1"
              type="email"
              placeholder="@your email.."
              {...register("email", { required: "email is required" })}
            />
            {errors.email && (
              <span className="text-red-600">{errors.email.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-4 text-left">
            <label htmlFor="password" className="font-semibold text-xl">
              Password:
            </label>
            <input
              id="password"
              className="border rounded-md px-2 py-1"
              type="password"
              placeholder="password.."
              {...register("password", {
                required: "password is required",
                minLength: {
                  value: 6,
                  message: "password must be at lest 6 characters long",
                },
                maxLength: {
                  value: 12,
                  message: "password must be less than 12 characters long",
                },
              })}
            />
            {errors.password && (
              <span className="text-red-600">{errors.password.message}</span>
            )}
          </div>

          <button
            type="submit"
            className="px-2 py-1 bg-green-400 border rounded-md w-full mt-3"
          >
            {mode === "sign-up" ? "Sign Up" : "Sign In"}
          </button>
        </form>
        <div>
          {mode === "sign-up" ? (
            <p className="text-sm">
              Already have an account ?{" "}
              <label
                onClick={() => setMode("sign-in")}
                className="text-green-600 font-semibold cursor-pointer"
              >
                Sign In
              </label>{" "}
            </p>
          ) : (
            <p className="text-sm">
              Don't have an account ?{" "}
              <label
                onClick={() => setMode("sign-up")}
                className="text-green-600 font-semibold cursor-pointer"
              >
                Sign Up
              </label>{" "}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
