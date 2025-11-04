"use client";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

const Reservation = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState({
    firstLine: false,
    secondLine: false,
  });

  const timeoutsRef = useRef<number[]>([]);
  const lastScroll = useRef(0);
  const sequenceRunning = useRef(false);

  // Scroll animation effect
  useEffect(() => {
    const clearTimeouts = () => {
      timeoutsRef.current.forEach((id) => clearTimeout(id));
      timeoutsRef.current = [];
      sequenceRunning.current = false;
    };

    const startSequence = () => {
      if (sequenceRunning.current) return;
      sequenceRunning.current = true;

      setVisible({ firstLine: false, secondLine: false });

      const t0 = window.setTimeout(() => {
        setVisible((v) => ({ ...v, firstLine: true }));
      }, 100);
      const t1 = window.setTimeout(() => {
        setVisible((v) => ({ ...v, secondLine: true }));
      }, 400);

      timeoutsRef.current.push(t0, t1);
    };

    const handleScroll = () => {
      const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
      if (currentScroll > lastScroll.current + 100) {
        startSequence();
      }
      lastScroll.current = currentScroll <= 0 ? 0 : currentScroll;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeouts();
    };
  }, []);

  // Handle date and time logic
  useEffect(() => {
    if (!selectedDate) return;
    const dateObj = new Date(selectedDate);
    const day = dateObj.getDay();
    const slots =
      day === 0 || day === 6
        ? ["12:00 PM", "1:00 PM", "2:00 PM", "7:00 PM", "8:00 PM", "9:00 PM"]
        : ["7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"];
    setTimeSlots(slots);
  }, [selectedDate]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      date: selectedDate,
      time: selectedTime,
      guests: formData.get("guests"),
    };

    const res = await fetch("/api/reservation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    setLoading(false);

    if (res.ok) {
      alert("Reservation Confirmed!");
      form.reset();
      setSelectedDate("");
      setSelectedTime("");
    } else {
      alert(`${result.error}`);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden scroll-smooth">
      <Navbar />

      {/* Hero Section */}
      <div className="relative h-screen w-full flex items-center justify-center">
        <Image
          src="/unnamed.jpg"
          alt="Reservation Background"
          fill
          priority
          className="object-cover object-center brightness-75"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/60 to-black" />
        <div className="relative text-center px-4 z-10 mt-32">
          <h1
            className={`text-4xl md:text-6xl font-bold text-yellow-500 transition-all duration-700 ${
              visible.firstLine
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            Book Your Table Now
          </h1>
          <p
            className={`text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mt-4 transition-all duration-700 ${
              visible.secondLine
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            Experience unforgettable dining and make your evening truly special.
          </p>
        </div>
      </div>

      {/* Reservation Form */}
      <section className="py-20 px-6 bg-black flex justify-center">
        <div className="max-w-2xl w-full bg-zinc-900/60 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-zinc-800">
          <h2 className="text-3xl font-semibold text-yellow-500 mb-6 text-center">
            Reserve a Table
          </h2>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="flex flex-col">
              <label className="text-gray-300 mb-2">Full Name</label>
              <input
                name="name"
                type="text"
                placeholder="Enter your name"
                className="bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-300 mb-2">Email</label>
              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                className="bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-300 mb-2">Phone</label>
              <input
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                className="bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-300 mb-2">Select Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                max={
                  new Date(Date.now() + 15 * 24 * 60 * 60 * 1000)
                    .toISOString()
                    .split("T")[0]
                }
                className="bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>

            {selectedDate && (
              <div className="flex flex-col">
                <label className="text-gray-300 mb-2">Select Time Slot</label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  required
                >
                  <option value="">Select a time</option>
                  {timeSlots.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="flex flex-col">
              <label className="text-gray-300 mb-2">Number of Guests</label>
              <input
                name="guests"
                type="number"
                min="1"
                max="20"
                placeholder="2"
                className="bg-zinc-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full ${
                loading
                  ? "bg-gray-600"
                  : "bg-yellow-500 hover:bg-yellow-600"
              } text-black font-semibold py-3 rounded-lg transition-all duration-300`}
            >
              {loading ? "Processing..." : "Reserve Now"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Reservation;
