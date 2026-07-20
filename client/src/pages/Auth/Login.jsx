import { Link } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import { loginSchema } from "../../validation/authSchema";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
    toast.success("Login validation successful!");
  };

  return (
    <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-10">
      <h2 className="text-4xl font-bold">Welcome Back 👋</h2>

      <p className="text-slate-500 mt-3">
        Login to continue your learning journey.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-8">
        <AuthInput
          label="Email"
          type="email"
          placeholder="Enter your email"
          register={register}
          name="email"
          error={errors.email}
        />

        <PasswordInput
          label="Password"
          placeholder="Enter your password"
          register={register}
          name="password"
          error={errors.password}
        />

        <div className="flex justify-between items-center text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" />
            Remember Me
          </label>

          <Link
            to="/forgot-password"
            className="text-violet-700 hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full bg-violet-700 hover:bg-violet-800 transition text-white py-4 rounded-xl font-semibold"
        >
          Login
        </button>
      </form>

      <div className="relative my-8">
        <div className="border-t"></div>

        <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-4 text-slate-500 text-sm">
          OR
        </span>
      </div>

      <button className="w-full border rounded-xl py-4 flex justify-center items-center gap-3 hover:bg-slate-50 transition">
        <FaGoogle className="text-red-500" />
        Continue with Google
      </button>

      <p className="mt-8 text-center text-slate-500">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="text-violet-700 font-semibold"
        >
          Register
        </Link>
      </p>
    </div>
  );
};

export default Login;