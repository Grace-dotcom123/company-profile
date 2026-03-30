import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { z } from "zod";
import { axiosInstance } from "../lib/axios";

const formSchema = z
  .object({
    name: z.string().min(2, { message: "Name must be at least 2 characters" }),
    email: z.string().email("Invalid email address"),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters" }),
    confirmPassword: z.string().min(1, { message: "Please confirm password" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof formSchema>;

function Register() {
  const navigate = useNavigate();
  const [isPending, setIsPending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsPending(true);

    try {
      await axiosInstance.post("/users/register", {
        name: data.name,
        email: data.email,
        password: data.password,
      });

      alert("Register success!");
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Register failed!");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="wh-auth-bg flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md wh-panel p-8 md:p-10">
        <div className="mb-8 flex justify-center">
          <img
            src="/willow-logo.png"
            alt="Willow Haven logo"
            className="h-24 w-24 object-contain"
          />
        </div>

        <h1 className="wh-serif mb-2 text-center text-4xl text-[#E5E5CB]">
          Create Account
        </h1>
        <p className="mb-8 text-center text-[#E5E5CB]/68">
          Create your account to begin your journey with Willow Haven
        </p>

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm uppercase tracking-[0.18em] text-[#D5CEA3]/70"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              className="wh-input"
              placeholder="Your full name"
              {...register("name")}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-300">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm uppercase tracking-[0.18em] text-[#D5CEA3]/70"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className="wh-input"
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-300">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm uppercase tracking-[0.18em] text-[#D5CEA3]/70"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              className="wh-input"
              placeholder="••••••••"
              {...register("password")}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-300">
                {errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm uppercase tracking-[0.18em] text-[#D5CEA3]/70"
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              className="wh-input"
              placeholder="••••••••"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-300">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full wh-btn-primary disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Loading..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-[#E5E5CB]/68">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#D5CEA3] transition hover:text-[#E5E5CB]"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;