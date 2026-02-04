"use client";
import React from "react";

type Room = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
};

const rooms: Room[] = [
  {
    id: 1,
    name: "Deluxe Room",
    description: "Spacious room with king-size bed, free Wi-Fi, and sea view.",
    price: 120,
    image: "/rooms/deluxe.jpg",
  },
  {
    id: 2,
    name: "Standard Room",
    description: "Comfortable room with queen-size bed and city view.",
    price: 90,
    image: "/rooms/standard.jpg",
  },
  {
    id: 3,
    name: "Suite",
    description: "Luxury suite with separate living area and premium amenities.",
    price: 200,
    image: "/rooms/suite.jpg",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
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

      {/* Hero Section */}
      <section className="bg-blue-700 text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">Welcome to HotelName</h2>
        <p className="text-lg max-w-xl mx-auto">
          Experience luxury, comfort, and convenience at affordable prices.
        </p>
      </section>

      {/* Rooms Section */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">Our Rooms</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300"
            >
              <img src={room.image} alt={room.name} className="w-full h-48 object-cover"/>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{room.name}</h3>
                <p className="text-gray-600 mb-4">{room.description}</p>
                <p className="text-blue-700 font-bold text-lg">${room.price} / night</p>
                <button className="mt-4 w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-600 transition">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
