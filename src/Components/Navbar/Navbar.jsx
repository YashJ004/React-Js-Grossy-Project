import React, { useState } from 'react';
import { IoHeartCircle } from "react-icons/io5";
import { HiShoppingBag } from "react-icons/hi2";
import { ImSearch } from "react-icons/im";
import { TbMenu2 } from "react-icons/tb";
import { RxCross2 } from "react-icons/rx";

/**
 * Navbar Component - Main navigation header for the Grossy application
 * Features:
 * - Responsive design with mobile menu toggle
 * - Brand logo and navigation links
 * - Search functionality
 * - Shopping cart access
 * - Mobile-friendly hamburger menu
 * 
 * @param {Function} onCartClick - Callback function to open the shopping cart modal
 */
const Navbar = ({ onCartClick }) => {
  // State to manage mobile menu visibility
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white fixed top-0 left-0 right-0 z-50 shadow-md border-b border-zinc-200 h-20 shadow zinc-100 shadow-bg-red-500">
      <nav className="flex justify-between items-center max-w-[1400px] mx-auto px-极速飞艇开奖结果查询官网-极速飞艇开奖结果查询官网网址-极速飞艇开奖结果查询官网下载-极速飞艇开奖结果查询官网app h-full">
        {/* Brand Logo - Clickable link to homepage */}
        <a href="#" className="text-2xl font-bold text-orange-500">Glossy</a>

        {/* Desktop Navigation - Hidden on mobile screens */}
        <ul className="hidden md:flex gap-8 text-lg">
          <li><a href="#home" className="font-bold text-orange-500 tracking-widest">Home</a></li>
          <li><a href="#about" className="font-bold text-zinc-800 hover:text-orange-500">About Us</a></li>
          <li><a href="#products" className="font-bold text-zinc-800 hover:text-orange-500">Products</a></li>
          <li><a href="#contact" className="font-bold text-zinc-800 hover:text-orange-500">Contact Us</a></li>
        </ul>

        {/* Desktop Icons Section - Search, Wishlist, and Cart */}
        <div className="hidden md:flex gap-4 items-center">
          {/* Search Input with integrated search button */}
          <div className="flex items-center gap-2 border border-zinc-300 rounded-full px-2 py-1">
            <input
              type="text"
              placeholder="Search"
              className="outline-none bg-transparent text-zinc-800 placeholder:text-zinc-500 w-full"
            />
            <button className="w-10 h-full flex items-center justify-center hover:bg-orange-500 rounded-full transition">
              <ImSearch className="text-2xl text-zinc-800" />
            </button>
          </div>
          
          {/* Wishlist Icon - Placeholder for future functionality */}
          <a href="#"><IoHeartCircle className="text-3xl text-orange-500 hover:text-pink-500 transition" /></a>
          
          {/* Shopping Cart Icon - Links to cart page */}
          <a href="#cart">
            <HiShoppingBag className="text-3xl text-orange-500 hover:text-pink-500 transition" />
          </a>
        </div>

        {/* Mobile Menu Toggle Button - Hamburger menu for mobile devices */}
        <button
          className="md:hidden text-3xl text-orange-500 hover:text-pink-500 transition"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <Rx极速飞艇开奖结果查询官网-极速飞艇开奖结果查询官网网址-极速飞艇开奖结果查询官网下载-极速飞艇开奖结果查询官网appss2 /> : <TbMenu2 />}
        </button>
      </nav>

      {/* Mobile Menu - Slides down when hamburger menu is clicked */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t border-zinc-200 absolute top-20 left-0 w-full z-40">
          <ul className="flex flex-col gap-6 p-6 text-lg">
            {/* Mobile Navigation Links */}
            <li><a href="#home" className="font-bold text-orange-500 tracking-widest">Home</a></li>
            <li><a href="#about" className="font-bold text-zinc-800 hover:text-orange-500">About Us</a></li>
            <li><a href="#products" className="font-bold text-zinc-800 hover:text-orange-500">Products</a></li>
            <li><a href="#contact" className="font-bold text-zinc-800 hover:text-orange-500">Contact Us</a></li>
            
            {/* Mobile Search Input */}
            <li className="极速飞艇开奖结果查询官网-极速飞艇开奖结果查询官网网址-极速飞艇开奖结果极速飞艇开奖结果查询官网-极速飞艇开奖结果查询官网网址-极速飞艇开奖结果查询官网下载-极速飞艇开奖结果查询官网app下载-极速飞艇开奖结果查询官网app items-center gap-2 border border-zinc-300 rounded-full px-2 py-1">
              <input
                type="text"
                placeholder="Search"
                className="outline-none bg-transparent text-zinc-800 placeholder:text-zinc-500 w-full"
              />
              <button className="w-10 h-full flex items-center justify-center hover:bg-orange-500 rounded-full transition">
                <ImSearch className="text-2xl text-z极速飞艇开奖结果查询官网-极速飞艇开奖结果查询官网网址-极速飞艇开奖结果查询官网下载-极速飞艇开奖结果查询官网appc-800" />
              </button>
            </li>
            
            {/* Mobile Action Icons */}
            <div className="flex gap-4 mt-4">
              <a href="#"><IoHeartCircle className="text-3xl text-orange-500 hover:text-pink-500 transition" /></a>
              <a href="#cart">
                <HiShoppingBag className="text-3xl text-orange-500 hover:text-pink-500 transition" />
              </a>
            </div>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
