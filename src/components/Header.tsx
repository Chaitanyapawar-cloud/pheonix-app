"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import site from "../data/siteConfig.json";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-300
        ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-xl border-b border-blue-100"
            : "bg-white/70 backdrop-blur-lg"
        }
      `}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">

          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              overflow-hidden
              rounded-2xl
              bg-white
              shadow-md
              ring-1
              ring-blue-100
            "
          >
            <img
              src={site.logo}
              alt="logo"
              className="h-12 w-12 object-contain"
            />
          </div>

          <div className="leading-tight">
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">
              {site.siteName}
            </h1>

            <p className="text-xs text-slate-500">
              You handle business, we build your online presence.
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}

        <ul
          className="
            hidden
            md:flex
            items-center
            gap-2
            rounded-full
            bg-white/80
            px-2
            py-2
            shadow-lg
            ring-1
            ring-gray-100
            backdrop-blur-xl
          "
        >
          <NavItem href="/" label="Home" />
          <NavItem href="/about" label="About" />
          <NavItem href="/portfolio" label="Our Portfolio" />
          <NavItem href="#contact" label="Contact Us" />
        </ul>

        {/* Mobile Button */}

        <button
          onClick={() => setOpen(!open)}
          className="
            md:hidden
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-xl
            bg-white
            shadow-md
            ring-1
            ring-gray-200
            transition
            hover:bg-blue-50
          "
        >
          {open ? (
            <svg
              className="h-6 w-6 text-slate-700"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6 text-slate-700"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu */}

      {open && (
        <div
          className="
            md:hidden
            bg-white/95
            backdrop-blur-xl
            border-t
            border-gray-200
            shadow-lg
            px-4
            py-4
          "
        >
          <ul className="space-y-2">
            <MobileNavItem href="/" label="Home" onClick={setOpen} />
            <MobileNavItem href="/about" label="About" onClick={setOpen} />
            <MobileNavItem href="/portfolio" label="Our Portfolio" onClick={setOpen} />
            <MobileNavItem href="#contact" label="Contact Us" onClick={setOpen} />
          </ul>
        </div>
      )}
    </header>
  );
}

/* ---------------- Desktop Nav Item ---------------- */

function NavItem({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <li>
      <Link
        href={href}
        className="
          rounded-full
          px-5
          py-2.5
          text-sm
          font-semibold
          text-slate-700
          transition-all
          duration-300
          hover:bg-blue-600
          hover:text-white
          hover:shadow-lg
        "
      >
        {label}
      </Link>
    </li>
  );
}

/* ---------------- Mobile Nav Item ---------------- */

function MobileNavItem({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick: (v: boolean) => void;
}) {
  return (
    <li>
      <Link
        href={href}
        onClick={() => onClick(false)}
        className="
          flex
          items-center
          rounded-xl
          px-4
          py-3
          font-medium
          text-slate-700
          transition-all
          duration-300
          hover:bg-blue-600
          hover:text-white
        "
      >
        {label}
      </Link>
    </li>
  );
}