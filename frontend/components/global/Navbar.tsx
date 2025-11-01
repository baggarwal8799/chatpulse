"use client";

import { Navbar as HeroNavbar, NavbarBrand } from "@heroui/react";

const Navbar = () => {
  return (
    <HeroNavbar
      isBordered
      className="px-6 py-3 shadow-sm backdrop-blur-md"
    >
      <NavbarBrand>
        <h1 className="text-2xl font-semibold text-primary tracking-wide">
          Chat<span className="text-gray-700">Pulse</span>
        </h1>
      </NavbarBrand>
    </HeroNavbar>
  );
};

export default Navbar;
