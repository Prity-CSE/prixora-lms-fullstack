import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import { registerSchema } from "../../validation/authSchema";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
    toast.success("Registration validation successful!");
  };

  return (
    <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-10">
      <h2 className="text-4xl font-bold">Create Account 🚀</h2>

      <p className="text-slate-500 mt-3">
        Join Prixora and start your learning journey.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-8">
        <AuthInput
          label="Full Name"
          placeholder="Enter your full name"
          register={register}
          name="name"
          error={errors.name}
        />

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
          placeholder="Create a password"
          register={register}
          name="password"
          error={errors.password}
        />

        <button
          type="submit"
          className="w-full bg-violet-700 hover:bg-violet-800 transition text-white py-4 rounded-xl font-semibold"
        >
          Create Account
        </button>
      </form>

      <p className="mt-8 text-center text-slate-500">
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-violet-700 font-semibold"
        >
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;