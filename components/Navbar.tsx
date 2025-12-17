"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaBars, FaTimes, FaShoppingBag } from "react-icons/fa";
import {
  NAVBAR_HEADER,
  NAVBAR_SCROLLED,
  NAVBAR_TRANSPARENT,
  NAV_CONTAINER,
  LOGO,
  NAV_ITEMS_LIST,
  NAV_ITEMS_LINK,
  MOBILE_MENU,
  MOBILE_MENU_CLOSE,
  CART_ICON_CONTAINER,
  CART_COUNT_BADGE,
  HAMBURGER_BUTTON,
} from "@/utils/tailwind-variables";

const navItems = [
  { path: "#", label: "Furniture" },
  { path: "#", label: "Shop" },
  { path: "#", label: "About Us" },
  { path: "#", label: "Contact" },
];

interface NavItemsProps {
  toggleMenu?: () => void;
}

const NavItems = ({ toggleMenu }: NavItemsProps) => (
  <ul className={NAV_ITEMS_LIST}>
    {navItems.map((item, index) => (
      <li key={index} onClick={toggleMenu}>
        <Link href={item.path} className={NAV_ITEMS_LINK}>
          {item.label}
        </Link>
      </li>
    ))}
  </ul>
);

const Navbar = () => {
  const cartCount = 0;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header className={`${NAVBAR_HEADER} ${isScrolled ? NAVBAR_SCROLLED : NAVBAR_TRANSPARENT}`}>
      <nav className={NAV_CONTAINER}>
        <Link href="/" className={LOGO}>
          Panto
        </Link>

        {/* Hamburger Icon for Mobile */}
        <div className={HAMBURGER_BUTTON} onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex">
          <NavItems />
        </div>

        {/* Mobile Menu */}
        <div
          className={`${MOBILE_MENU} ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className={MOBILE_MENU_CLOSE} onClick={toggleMenu}>
            <FaTimes />
          </div>
          <NavItems toggleMenu={toggleMenu} />
        </div>

        {/* Static Cart Icon */}
        <div className={CART_ICON_CONTAINER}>
          <FaShoppingBag className="text-xl" />
          <sup className={CART_COUNT_BADGE}>{cartCount}</sup>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
