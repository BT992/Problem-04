"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [isAuthUser, setisAuthUser] = useState(false);

  const handleLogin = () => {
    setisAuthUser(true);
  }

  const handleLogout = () => {
    setisAuthUser(false);
  }

  const handleContact = () => {
    setisAuthUser(false);
  }

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">
        <Logo />

        <div className="navbar-links">
          <p>Hesabınıza Giriş Yapınız</p>

          {!isAuthUser && (
            <>
              <button onClick={handleLogin} className="navbar-link">
                Login
              </button>
              <Link
            href="https://tr.react.dev/"
            target="_blank"
            rel= "noopener noreferrer"
            className="navbar-link"
          >
              <button onClick={handleContact} className="navbar-button">
              Contact Us
            </button>
          </Link>
            </>
          )}

          {isAuthUser && (
            <>
              <Link href="#" className="navbar-link">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="navbar-link">
                Sign Out
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}

function Logo() {
  return (
    <div className="flex lg:flex-1">
      <Link href="#" className="-m-1.5 p-1.5">
        <Image
          className="h-8 w-auto"
          src="/mark.svg"
          alt="Tailwind Logo"
          width={120}
          height={32}
        />
      </Link>
    </div>
  )
}
