'use client';
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-black/40 backdrop-blur-md shadow-md py-4 px-8 flex justify-between items-center fixed top-0 z-50">
      <div className="text-2xl font-bold text-blue-400">My Portfolio</div>
      <button
        className="md:hidden text-gray-200 focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
          <path
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
      <ul
        className={`flex-col md:flex-row md:flex space-y-4 md:space-y-0 md:space-x-6 text-gray-200 absolute md:static top-16 left-0 w-full md:w-auto bg-black/40 backdrop-blur-md md:bg-transparent px-8 md:px-0 py-4 md:py-0 transition-all duration-300 ${
          menuOpen ? "flex" : "hidden md:flex"
        }`}
      >
        <li>
          <Link href="/">
            <span className="hover:text-blue-400 transition">Home</span>
          </Link>
        </li>
        <li>
          <Link href="/about">
            <span className="hover:text-blue-400 transition">About</span>
          </Link>
        </li>
        <li>
          <Link href="/projects">
            <span className="hover:text-blue-400 transition">Projects</span>
          </Link>
        </li>
        <li>
          <Link href="/contact">
            <span className="hover:text-blue-400 transition">Contact</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
