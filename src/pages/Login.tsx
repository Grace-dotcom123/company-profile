import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import { z } from "zod";
import { axiosInstance } from "../lib/axios";
import { useAuth } from "../stores/useAuth";

const formSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, { message: "Password is required" }),
});

type FormData = z.infer<typeof formSchema>;

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [isPending, setIsPending] = useState(false);

  const from = location.state?.from?.pathname || "/";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsPending(true);

    try {
      const response = await axiosInstance.post("/users/login", {
        login: data.email.trim(),
        password: data.password,
      });

      console.log("LOGIN RESPONSE DATA:", response.data);
      console.log("LOGIN RESPONSE HEADERS:", response.headers);

      const userToken =
        response.headers["user-token"] ||
        response.headers["User-Token"] ||
        response.data["user-token"];

      if (!userToken) {
        throw new Error("Login succeeded, but user-token was not found.");
      }

      login({
        name: response.data.name ?? "",
        email: response.data.email ?? data.email,
        objectId: response.data.objectId ?? "",
        userToken,
      });

      alert("Login success!");
      navigate(from, { replace: true });
    } catch (error) {
      console.error("LOGIN ERROR:", error);

      if (axios.isAxiosError(error)) {
        const backendlessMessage =
          error.response?.data?.message ||
          error.response?.data?.error ||
          "Login failed!";

        alert(backendlessMessage);
      } else if (error instanceof Error) {
        alert(error.message);
      } else {
        alert("Login failed!");
      }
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
            className="h-16 w-16 scale-300 object-contain md:h-20 md:w-20"
          />
        </div>

        <h1 className="wh-serif mb-2 text-center text-4xl text-[#E5E5CB]">
          Welcome Back
        </h1>
        <p className="mb-8 text-center text-[#E5E5CB]/68">
          Login to enter the Willow Haven sanctuary journal
        </p>

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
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
              placeholder="example@mail.com"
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

          <button
            type="submit"
            disabled={isPending}
            className="w-full wh-btn-primary disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Loading..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-[#E5E5CB]/68">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-[#D5CEA3] transition hover:text-[#E5E5CB]"
          >
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;