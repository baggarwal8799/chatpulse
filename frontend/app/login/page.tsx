import React from "react";
import LoginForm from "@/components/login";

const LoginPage = () => {
  return (
    <div className="flex items-center justify-center bg-zinc-950">
      <div className="w-full max-w-md p-8 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-2xl">
        <h1 className="text-3xl font-semibold mb-6 text-center text-zinc-100">
          Login
        </h1>
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
