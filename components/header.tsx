"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import { usePathname } from "next/navigation";



export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname();
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#3a3f47] shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-24 lg:h-20">
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
            <Image
              src="/images/logo-20utc-20decoration.png"
              alt="UTC Decorations"
              width={180}
              height={180}
              className="h-16  w-auto"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link
              href="/"
              className={` hover:text-blue-400 transition-all duration-300 font-bold text-[15px] lg:text-[16px] uppercase tracking-normal relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full ${pathname === "/" ? " text-blue-400 " : " text-white "}`}
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              HOME
            </Link>
            <Link
              href="/about"
              className={` hover:text-blue-400 transition-all duration-300 font-bold text-[15px] lg:text-[16px] uppercase tracking-normal relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full ${pathname === "/about" ? " text-blue-400 " : " text-white "}`}
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              ABOUT US
            </Link>
            <Link
              href="/projects"
              className={` hover:text-blue-400 transition-all duration-300 font-bold text-[15px] lg:text-[16px] uppercase tracking-normal relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full ${pathname === "/projects" ? " text-blue-400 " : " text-white "}`}
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              PROJECTS
            </Link>
            <Link
              href="/contact"
                className={` b hover:bg-blue-50  text-center transition-all duration-300 py-2 px-8 rounded-4xl font-semibold tracking-normal relative after:content-[''] after:absolute after:left-2 after:bottom-2 after:w-0 after:h-0.5 after:bg-blue-400 after:transition-all after:duration-300 ${pathname === "/contact" ? " bg-blue-400 text-white " : "bg-white text-blue-800"}`}
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              CONTACT US
            </Link>
          </nav>

          <button
            className="md:hidden p-2 hover:bg-gray-600 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-8 w-8 text-white" /> : <Menu className="h-8 w-8 text-white" />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-600 bg-[#3a3f47] animate-in slide-in-from-top">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className={`py-2 px-2 rounded-md text-md font-semibold  relative ${pathname === "/" ? "bg-blue-400 text-blue-800" : "hover:bg-gray-600 text-white "}`}
                onClick={() => setIsMenuOpen(false)}
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                Home
              </Link>
              <Link
                href="/about"
               className={`py-2 px-2 rounded-md text-md font-semibold  relative ${pathname === "/about" ? "bg-blue-400 text-blue-800" : "hover:bg-gray-600 text-white "}`}
                onClick={() => setIsMenuOpen(false)}
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                About Us
              </Link>
              <Link
                href="/projects"
                className={`py-2 px-2 rounded-md text-md font-semibold relative ${pathname === "/projects" ? "bg-blue-400 text-blue-800" : "hover:bg-gray-600 text-white "}`}
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                Projects
              </Link>
              <Link
                href="/contact"
                className="text-blue-800 bg-white hover:bg-blue-50  text-center transition-all duration-300 py-3 px-2 rounded-4xl text-md font-semibold tracking-normal relative after:content-[''] after:absolute after:left-2 after:bottom-2 after:w-0 after:h-0.5 after:bg-blue-400 after:transition-all after:duration-300 "
                onClick={() => setIsMenuOpen(false)}
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                CONTACT US
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
