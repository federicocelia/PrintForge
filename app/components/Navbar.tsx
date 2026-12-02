"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";

import Link from "next/link";
import NavLink from "./NavLink";
import PFLogoIcon from "@/public/printforge-logo-icon.svg";
import PFLogo from "@/public/printforge-logo.svg";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="w-full bg-white">
      <nav className="flex justify-between px-6 py-4">
        <Link href="/">
          <div className="relative cursor-pointer">
            {/* Desktop Logo */}
            <img
              src={PFLogo.src}
              alt="PrintForge Logo"
              className="w-[200px] h-auto hidden md:block"
            />
            {/* Mobile Logo */}
            <img
              src={PFLogoIcon.src}
              alt="PrintForge Logo"
              className="w-[40px] h-auto block md:hidden"
            />
          </div>
        </Link>
        <Suspense fallback={null}>
          <ul className="flex items-center gap-2.5">
            <NavLink
              href="/3d-models"
              isActive={
                pathname === "/3d-models" || pathname.startsWith("/3d-models/")
              }
            >
              3D Models
            </NavLink>
            <NavLink
              href="/about"
              isActive={pathname === "/about" || pathname.startsWith("/about/")}
            >
              About
            </NavLink>
          </ul>
        </Suspense>
      </nav>
    </header>
  );
}
