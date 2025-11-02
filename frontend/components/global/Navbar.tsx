"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils"; // shadcn utility

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="w-full border-b bg-background/60 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo / Brand */}
        <Link href="/" className="text-2xl font-bold text-primary">
          Chat<span className="text-foreground">Pulse</span>
        </Link>

        {/* Right Links */}
        <div className="flex items-center space-x-6">
          <Link
            href="/login"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/login" && "text-primary"
            )}
          >
            Login
          </Link>

          <Link
            href="/register"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/register" && "text-primary"
            )}
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
