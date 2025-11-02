"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { showError, showSuccess } from "@/components/global"; // same as in register
import { Eye, EyeOff } from "lucide-react";
import { loginFormSchema } from "@/schema/loginSchema";

const Base_API_URL = process.env.NEXT_PUBLIC_API_URL;

type LoginFormData = yup.InferType<typeof loginFormSchema>;

export default function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginFormSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setLoading(true);

      const res = await fetch(`${Base_API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Login failed");
      }

      // ✅ Save token (e.g., localStorage or cookie)
      localStorage.setItem("token", result.token);

      showSuccess("✅ Login successful! Redirecting...");
      setTimeout(() => router.push("/dashboard"), 1200);
    } catch (error: any) {
      showError(error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md mx-auto mt-24 bg-card p-8 rounded-xl shadow-md border"
    >
      <h2 className="text-2xl font-semibold text-center mb-6 text-primary">
        Login to ChatPulse
      </h2>

      {/* Email */}
      <div className="mb-5">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          placeholder="Enter your email"
          {...register("email")}
          className="mt-1"
        />
        {errors.email && (
          <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
      <div className="mb-5 relative">
        <Label htmlFor="password">Password</Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            {...register("password")}
            className="mt-1 pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && (
          <p className="text-sm text-red-500 mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Login Button */}
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </Button>

      {/* Redirect */}
      <p className="text-sm text-center mt-4 text-muted-foreground">
        Don’t have an account?{" "}
        <button
          type="button"
          onClick={() => router.push("/register")}
          className="text-primary hover:underline"
        >
          Register
        </button>
      </p>
    </form>
  );
}
