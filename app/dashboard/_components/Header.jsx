"use client";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";
import Link from "next/link";

function Header() {
  const path = usePathname();

  useEffect(() => {
    console.log("Current path:", path);
  }, [path]);

  const navLinks = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Learning Materials", href: "/dashboard/learning-materials" },
    { name: "Upgrade", href: "/dashboard/upgrade" },
    { name: "How it Works", href: "/dashboard/how-it-works" },
  ];

  return (
    <div className="flex items-center justify-between bg-secondary p-4 shadow-sm">
      {/* Logo */}
      <Link href="/dashboard">
        <Image src={"/logo.svg"} width={80} height={130} alt="logo" />
      </Link>

      {/* Nav Links */}
      <ul className="hidden md:flex gap-6">
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={`cursor-pointer transition-all hover:text-primary hover:font-bold ${
                path === link.href ? "text-primary font-bold" : ""
              }`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* User Button */}
      <UserButton />
    </div>
  );
}

export default Header;
