"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function AboutUs() {
  const [visible, setVisible] = useState({
    hero: false,
    story: false,
    mission: false,
    team: false,
  });

  useEffect(() => {
    const timers = [
      setTimeout(() => setVisible((v) => ({ ...v, hero: true })), 200),
      setTimeout(() => setVisible((v) => ({ ...v, story: true })), 800),
      setTimeout(() => setVisible((v) => ({ ...v, mission: true })), 1200),
      setTimeout(() => setVisible((v) => ({ ...v, team: true })), 1600),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const team = [
    {
      name: "Aarav Mehta",
      role: "Founder & Creative Director",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    },
    {
      name: "Simran Kaur",
      role: "Head of Operations",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    },
    {
      name: "Rohan Verma",
      role: "Executive Chef",
      img: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=400&h=400&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden scroll-smooth">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative h-[90vh] flex items-center justify-center">
        <Image
          src="/ourstory.jpg"
          alt="About Deewane"
          fill
          priority
          className="object-cover object-center brightness-75"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/20 via-[#1a0f07]/70 to-black"></div>

        <div
          className={`relative z-10 text-center px-4 transition-all duration-1000 ${
            visible.hero ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-5xl md:text-7xl font-bold font-serif mt-72">
            Our Story Begins Here
          </h1>
          <p className="mt-4 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed text-gray-300">
            A journey of passion, flavor, and unforgettable experiences — welcome to Deewane.
          </p>
        </div>
      </section>

      {/* STORY SECTION */}
      <section
        className={`max-w-6xl mx-auto py-24 px-6 transition-all duration-1000 ${
          visible.story ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-4xl md:text-6xl font-semibold text-center font-serif mb-8">
          Our Story
        </h2>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-gray-300 text-lg leading-relaxed">
              Deewane was born from a desire to blend the art of hospitality with the joy of
              connection. From our humble beginnings, we’ve grown into a destination where every
              moment is designed to delight your senses.
            </p>
            <p className="mt-4 text-gray-400 text-base leading-relaxed">
              Our philosophy is simple — celebrate life, cherish moments, and create experiences that
              linger long after the evening ends.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative w-full h-64">
              <Image
                src="/ourstoryimg2.webp"
                alt="Deewane Experience"
                fill
                className="rounded-2xl object-cover brightness-90"
              />
            </div>
            <div className="relative w-full h-64">
              <Image
                src="/ourstoryimg3.webp"
                alt="Dining"
                fill
                className="rounded-2xl object-cover brightness-90"
              />
            </div>
          </div>
        </div>
      </section>

      
      <section
        className={`bg-linear-to-b from-[#1a0f07]/80 to-black py-24 px-6 text-center transition-all duration-1000 ${
          visible.mission ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-4xl md:text-6xl font-semibold font-serif mb-6">Our Philosophy</h2>
        <p className="text-gray-300 text-lg max-w-4xl mx-auto leading-relaxed">
          Every dish, every drink, and every moment at Deewane is crafted with intention. We believe
          in soulful dining — where flavors meet feelings, and hospitality becomes an art.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-12">
          {[
            {
              title: "Exquisite Cuisine",
              text: "Crafted from the finest ingredients, our dishes tell stories inspired by tradition and reimagined with creativity.",
            },
            {
              title: "Artful Ambience",
              text: "Step into an atmosphere that evokes emotion, blending design, music, and lighting into an immersive experience.",
            },
            {
              title: "Heartfelt Hospitality",
              text: "Every guest is family — welcomed, celebrated, and cared for through authentic, heartfelt service.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#1a0f07]/60 rounded-2xl hover:bg-[#2b1a0e]/70 transition-all duration-500"
            >
              <h3 className="font-serif text-2xl mb-3 font-semibold text-yellow-500">
                {item.title}
              </h3>
              <p className="text-gray-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM SECTION */}
      <section
        className={`max-w-6xl mx-auto py-24 px-6 transition-all duration-1000 ${
          visible.team ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-4xl md:text-6xl font-semibold text-center font-serif mb-12">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {team.map((member, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl bg-[#111]/60 backdrop-blur-md p-6 text-center transition-all duration-500 hover:scale-105 hover:bg-[#2b1a0e]/60"
            >
              <Image
                src={member.img}
                alt={member.name}
                width={160}
                height={160}
                className="mx-auto rounded-full object-cover w-40 h-40 brightness-90 group-hover:brightness-100 transition-all duration-500"
              />
              <h3 className="mt-6 text-xl font-semibold text-yellow-500">{member.name}</h3>
              <p className="text-gray-400 text-sm mt-2">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-[#1a0f07]/90 py-20 text-center border-t border-yellow-500/20">
        <h2 className="text-3xl md:text-5xl font-semibold font-serif mb-4">
          Join the Deewane Experience
        </h2>
        <p className="text-gray-400 max-w-3xl mx-auto mb-8">
          Whether you’re dining, celebrating, or just exploring — every moment here is designed to
          be unforgettable.
        </p>
        <button className="px-8 py-3 bg-yellow-600 hover:bg-yellow-500 text-black font-semibold rounded-full transition-all duration-300">
          Reserve Your Table
        </button>
      </section>
    </div>
  );
}
