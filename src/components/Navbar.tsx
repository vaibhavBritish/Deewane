"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/aboutus" },
    { name: "Events", href: "/events" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contactus" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        navScrolled
          ? "bg-black/70 backdrop-blur-md shadow-lg border-b border-white/10"
          : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="max-w-8xl mx-auto px-10 py-4 flex items-center justify-between relative">
        {/* Left Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-gray-300 font-medium absolute left-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative group ${
                  isActive ? "text-yellow-500" : "text-gray-300"
                }`}
              >
                <span
                  className={`transition duration-300 ${
                    isActive ? "text-yellow-500" : "group-hover:text-yellow-500"
                  }`}
                >
                  {link.name}
                </span>
                <span
                  className={`absolute left-0 bottom-[-4px] h-[2px] bg-yellow-500 transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </Link>
            );
          })}
        </div>

        {/* Center Logo */}
        <div className="flex-1 flex justify-center items-center">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Deewane Logo"
              width={80}
              height={80}
              className="object-contain w-20 h-20 transition-transform duration-500 hover:scale-110 cursor-pointer"
            />
          </Link>
        </div>

        {/* Right CTA Button */}
        <div className="hidden md:flex absolute right-10">
          <Link href="/reservation">
            <button className="px-5 py-2.5 bg-yellow-500 text-black font-semibold rounded-full shadow-md hover:bg-yellow-400 hover:shadow-yellow-500/30 transition-all duration-300">
              Book a Table
            </button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-gray-300 hover:text-yellow-500 transition absolute right-6"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-white/10">
          <div className="flex flex-col items-center py-4 space-y-4 text-gray-300 font-medium">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`transition ${
                    isActive
                      ? "text-yellow-500 font-semibold"
                      : "hover:text-yellow-500"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link href="/reservation" onClick={() => setMenuOpen(false)}>
              <button className="mt-2 px-5 py-2 bg-yellow-500 text-black font-semibold rounded-full hover:bg-yellow-400 transition-all duration-300">
                Book a Table
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
