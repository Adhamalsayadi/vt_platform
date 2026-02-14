"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, X } from "lucide-react";
import Image from "next/image";
import CountryModal from "../CountryModal";

export default function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Enquiries", href: "/enquiries" },
    { name: "Advertisment", href: "/ads" },
    { name: "about us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <nav className="bg-white py-4 px-6 border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="font-bold text-2xl tracking-tighter">
              <Image
                src="/logo.png"
                alt=""
                width={1440}
                height={100}
                className="w-full h-auto"
              />
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors relative pb-1 ${
                  pathname === link.href
                    ? "text-black"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                {link.name}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#FCD34D]" />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button className="hidden sm:block bg-[#FCD34D] px-5 py-2 rounded-lg text-sm font-bold">
              Post
            </button>
            <Link href="/login" className="text-sm font-medium text-gray-600">
              Log In
            </Link>
            <Link
              href="/signup"
              className="bg-[#FCD34D] px-5 py-2 rounded-lg text-sm font-bold"
            >
              Sign Up
            </Link>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-[#FCD34D] p-2 rounded-lg"
            >
              <MapPin className="w-4 h-4" />
            </button>
            <button
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 p-6 flex flex-col gap-4 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="font-medium text-gray-600"
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <CountryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
