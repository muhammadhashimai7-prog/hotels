"use client";
import React from "react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-700">HotelName</h1>
        <nav className="space-x-6">
          <a href="#home" className="hover:text-blue-500 transition">Home</a>
          <a href="#rooms" className="hover:text-blue-500 transition">Rooms</a>
          <a href="#about" className="hover:text-blue-500 transition">About</a>
          <a href="#contact" className="hover:text-blue-500 transition">Contact</a>
        </nav>
      </div>
    </header>
  );
}
