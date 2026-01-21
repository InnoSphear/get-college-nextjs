"use client"

import React, { useState } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import NavLogin from "./NavLogin"

const NavBar = () => {
  const [openMenu, setOpenMenu] = useState(false)

  const menuItems = [
    { label: "Management", path: "/college/management" },
    { label: "Engineering", path: "/college/engineering" },
    { label: "Medical", path: "/college/medical" },
  ]

  return (
    <>
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b">
        <div className="px-4 md:px-20 py-4 flex justify-between items-center">

          {/* Logo */}
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-2xl font-extrabold tracking-tight text-blue-900"
            >
              Get <span className="text-orange-600">College</span>
            </Link>

            <button className="hidden md:block rounded-full px-5 py-2 text-sm font-semibold border border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white transition">
              Need Counselling
            </button>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.path}
                className="font-semibold text-gray-700 hover:text-blue-900 transition"
              >
                {item.label}
              </Link>
            ))}
            <NavLogin />
          </nav>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setOpenMenu(true)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black/40 transition ${
          openMenu ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpenMenu(false)}
      />

      {/* Mobile Drawer */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-[85%] max-w-sm bg-white transition-transform duration-300 ${
          openMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-5 flex justify-between items-center border-b">
          <Link href="/" className="text-xl font-bold text-blue-900">
            Get <span className="text-orange-600">College</span>
          </Link>
          <button onClick={() => setOpenMenu(false)}>
            <X className="w-7 h-7" />
          </button>
        </div>

        <nav className="flex flex-col gap-6 p-6">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              href={item.path}
              className="text-lg font-semibold text-gray-800 hover:text-blue-900"
              onClick={() => setOpenMenu(false)}
            >
              {item.label}
            </Link>
          ))}

          <div className="pt-4 border-t">
            <NavLogin />
          </div>

          <button className="mt-4 rounded-xl py-3 font-semibold bg-orange-500 text-white hover:bg-orange-600 transition">
            Need Counselling
          </button>
        </nav>
      </aside>
    </>
  )
}

export default NavBar
