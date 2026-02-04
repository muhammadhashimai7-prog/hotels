"use client";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-blue-700 text-white py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-bold mb-2">HotelName</h3>
          <p className="text-gray-200">
            Luxury & comfort in the heart of the city. Experience premium hospitality.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-2">Contact</h3>
          <p>Email: info@hotelname.com</p>
          <p>Phone: +92 300 1234567</p>
          <p>Address: 123 Main Street, City</p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-2">Follow Us</h3>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-gray-200 transition">Facebook</a>
            <a href="#" className="hover:text-gray-200 transition">Instagram</a>
            <a href="#" className="hover:text-gray-200 transition">Twitter</a>
          </div>
        </div>
      </div>
      <div className="text-center text-gray-200 mt-10">
        &copy; {new Date().getFullYear()} HotelName. All rights reserved.
      </div>
    </footer>
  );
}
