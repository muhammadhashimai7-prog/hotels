"use client";
import React from "react";

export default function About() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">HotelName</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:text-blue-500">Home</a>
            <a href="/about" className="hover:text-blue-500">About</a>
            <a href="/contact" className="hover:text-blue-500">Contact</a>
          </nav>
        </div>
      </header>

      <section className="max-w-4xl mx-auto py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">About Us</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          Welcome to HotelName! We provide world-class accommodation and amenities to ensure
          our guests have a comfortable and memorable stay. Our friendly staff, luxurious rooms,
          and prime location make us the top choice for travelers seeking both relaxation and convenience.
        </p>
      </section>
    </main>
  );
}
