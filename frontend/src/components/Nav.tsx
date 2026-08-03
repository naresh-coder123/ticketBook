"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROLE } from "../context/AuthContext";
import { useAuth } from "@/context/AuthContext";
import { Menu, X } from "lucide-react";

const Nav = () => {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/events") {
      return pathname === "/events" || pathname.startsWith("/events/");
    }
    return pathname === href;
  };

  return (
    <nav className="border-b border-zinc-800 bg-zinc-950 px-4 sm:px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link href="/events" className="text-xl font-bold text-white tracking-tight">
          TicketBook
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-4">
          {user?.role === ROLE.ADMIN && (
            <Link
              href="/admin"
              className={`rounded-3xl border px-4 py-2 text-sm font-semibold transition ${
                isActive("/admin")
                  ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400 shadow-lg shadow-emerald-500/30"
                  : "border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-white/10 hover:bg-gray-400 hover:text-black"
              }`}
            >
              EditEvents
            </Link>
          )}

          <Link
            href="/home"
            className={`rounded-3xl px-4 py-2 text-sm font-semibold transition ${
              isActive("/home")
                ? "text-blue-500 shadow-lg shadow-blue-500/30"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Home
          </Link>

          <Link
            href="/events"
            className={`rounded-3xl px-4 py-2 text-sm font-semibold transition ${
              isActive("/events")
                ? "text-blue-500 shadow-lg shadow-blue-500/30"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Events
          </Link>
          <Link
            href="/bookings"
            className={`rounded-3xl px-4 py-2 text-sm font-semibold transition ${
              isActive("/bookings")
                ? "text-blue-500 shadow-lg shadow-blue-500/30"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            My Bookings
          </Link>
          <span className="px-2 py-2 text-sm font-light text-zinc-400/70">
            {user?.name}
          </span>
          <button
            onClick={logout}
            className="cursor-pointer rounded-3xl px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-600 hover:text-white"
          >
            Logout
          </button>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-400 hover:bg-zinc-900 hover:text-white md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/95 p-4 backdrop-blur-md md:hidden">
          {user?.role === ROLE.ADMIN && (
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition text-center ${
                isActive("/admin")
                  ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400"
                  : "border-zinc-800 bg-zinc-900 text-zinc-200"
              }`}
            >
              EditEvents
            </Link>
          )}

          <Link
            href="/home"
            onClick={() => setMobileMenuOpen(false)}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              isActive("/home") ? "bg-zinc-800 text-blue-400" : "text-zinc-300 hover:bg-zinc-800"
            }`}
          >
            Home
          </Link>

          <Link
            href="/events"
            onClick={() => setMobileMenuOpen(false)}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              isActive("/events") ? "bg-zinc-800 text-blue-400" : "text-zinc-300 hover:bg-zinc-800"
            }`}
          >
            Events
          </Link>

          <Link
            href="/bookings"
            onClick={() => setMobileMenuOpen(false)}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              isActive("/bookings") ? "bg-zinc-800 text-blue-400" : "text-zinc-300 hover:bg-zinc-800"
            }`}
          >
            My Bookings
          </Link>

          <div className="my-1 border-t border-zinc-800 pt-2 flex items-center justify-between px-2">
            <span className="text-sm font-medium text-zinc-400">{user?.name}</span>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                logout();
              }}
              className="rounded-lg px-3 py-1.5 text-sm font-semibold text-red-400 hover:bg-red-600/20"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Nav;
