"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import GlobalInput from "@/components/global/GlobalInput";
import GlobalButton from "@/components/global/GlobalButton";

interface LoginFormValues {
  email: string;
  password: string;
}

const schema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "Minimum 6 characters").required("Password is required"),
});

const LoginForm = () => {
  const router = useRouter();

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    console.log("✅ Login Data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <GlobalInput
        label="Email"
        placeholder="Enter your email"
        {...register("email")}
        error={errors.email?.message}
      />

      <GlobalInput
        label="Password"
        type="password"
        placeholder="Enter your password"
        {...register("password")}
        error={errors.password?.message}
      />

      <GlobalButton
        type="submit"
        color="primary"
        isLoading={isSubmitting}
        className="w-full"
      >
        Login
      </GlobalButton>

      <p className="text-center text-sm text-zinc-400">
        Don’t have an account?{" "}
        <button
          type="button"
          onClick={() => router.push("/register")}
          className="text-blue-500 hover:text-blue-400 hover:underline transition-all"
        >
          Create one
        </button>
      </p>
    </form>
  );
};

export default LoginForm;
