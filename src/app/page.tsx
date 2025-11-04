"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { log } from "console";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  const [visible, setVisible] = useState({
    firstLine: false,
    secondLine: false,
    group: false,
    events: false,
    logo: false,
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);

  const lastScrollTop = useRef(0);
  const timeoutsRef = useRef<number[]>([]);
  const sequenceRunning = useRef(false);


  useEffect(() => {
    const handleNavScroll = () => {
      setNavScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleNavScroll);
    return () => window.removeEventListener("scroll", handleNavScroll);
  }, []);


  useEffect(() => {
    const clearAllTimeouts = () => {
      timeoutsRef.current.forEach((id) => clearTimeout(id));
      timeoutsRef.current = [];
      sequenceRunning.current = false;
    };

    const startSequence = () => {
      if (sequenceRunning.current) return;
      sequenceRunning.current = true;

      setVisible({
        firstLine: false,
        secondLine: false,
        group: false,
        logo: false,
        events: false,
      });

      const t0 = window.setTimeout(() => {
        setVisible((v) => ({ ...v, firstLine: true }));
      }, 0);

      const t1 = window.setTimeout(() => {
        setVisible((v) => ({ ...v, secondLine: true }));
      }, 200);

      const t2 = window.setTimeout(() => {
        setVisible((v) => ({ ...v, group: true }));
      }, 300);

      const t3 = window.setTimeout(() => {
        setVisible((v) => ({ ...v, events: true }));
      }, 400);

      timeoutsRef.current.push(t0, t1, t2, t3);
    };

    const resetSequence = () => {
      clearAllTimeouts();
      setVisible({
        firstLine: false,
        secondLine: false,
        group: false,
        logo: false,
        events: false,
      });
    };

    const handleScroll = () => {
      const currentScroll =
        window.pageYOffset || document.documentElement.scrollTop;
      if (currentScroll > lastScrollTop.current) {
        startSequence();
      } else {
        resetSequence();
      }
      lastScrollTop.current = currentScroll <= 0 ? 0 : currentScroll;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      timeoutsRef.current.forEach((id) => clearTimeout(id));
      timeoutsRef.current = [];
    };
  }, []);

  const events = [
    { id: 1, img: "/event1.jpg", title: "THE DEEWANE FESTIVALS", date: "12.30PM To 1.30 PM" },
    { id: 2, img: "/event2.jpg", title: "COCKTAIL CULTURE", date: "Every Thursday | 8 PM - Close" },
    { id: 3, img: "/event3.jpg", title: "THE VELVET BEATS", date: "Every Sunday | 5 PM - Close" },
  ]

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden scroll-smooth">

      <Navbar />

      <div className="relative h-screen w-full flex items-end justify-center">
        <Image
          src="/hero.png"
          alt="Restaurant Background"
          fill
          priority
          className="object-cover object-center brightness-75"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/50 to-black"></div>

        <div
          id="about"
          className="relative text-center px-4 sm:px-6 max-w-4xl mx-auto mb-24"
        >
          <p
            className={`text-3xl md:text-5xl font-light tracking-wide leading-snug transition-all duration-700 ${visible.firstLine
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
              }`}
          >
            At <span className="text-yellow-500 font-semibold">Deewane</span>,
            dining isn’t just about food —
          </p>
          <p
            className={`text-2xl md:text-4xl font-light text-gray-200 mt-4 transition-all duration-700 delay-300 ${visible.secondLine
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
              }`}
          >
            it’s about falling in love with every bite, every aroma,
            <br className="hidden md:block" /> every experience.
          </p>
        </div>
      </div>

      <div className="relative w-full py-32 bg-linear-to-b from-transparent via-[#1a0f07]/80 to-black text-center transition-all duration-1000 ease-in-out">
        <div
          id="group"
          className={`transition-all duration-1000 ${visible.group
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-16"
            }`}
        >
          <h1 className="font-bold text-4xl md:text-6xl text-yellow-600 tracking-wide">
            Deewane Hospitality Group
          </h1>
          <p className="text-lg md:text-xl mt-4 text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Redefining fine dining and nightlife through innovation, excellence,
            and unmatched hospitality.
          </p>
        </div>

        <div
          id="logo"
          className={`transition-all duration-1000 mt-24 ${visible.events
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-16"
            }`}
        >
          <div className="flex justify-center items-center">
            <Image
              src="/logo.png"
              alt="logo"
              width={200}
              height={200}
              className="object-contain w-52 h-52"
            />
          </div>

          <p className="text-lg md:text-xl mt-4 text-gray-300 max-w-3xl font-sans font-bold mx-auto leading-relaxed">DEEWANE IS FOR EVERYONE WHO COLLECTS BEAUTIFUL MOMENTS</p>
        </div>

        <div className="relative w-full bg-gradient-to-bfrom-transparent via-[#1a0f07]/80 to-black text-center transition-all duration-1000 ease-in-out">
          <div id="events" className={`transition-all duration-1000 ${visible.events ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}>

            <div className="mt-10 text-center text-white  py-10">
              <p className="font-sans text-4xl tracking-[0.36em] leading-tight"> {/* bg-[#090f11] */}
                EVENTS BEYOND
              </p>
              <p className="font-sans text-4xl tracking-[0.28em] leading-tight">
                EXPECTATIONS
              </p>
              <div className="w-1/3 mx-auto mt-4">
                <p >Step into world of deewana, where laughter, connection, and celebration come alive. Inspired by the harmony of nature and the joy of togetherness, experience momments that linger in your heart forever</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {events.map((event, index) => (
                <div
                  key={index}
                  className="text-center bg-gray-900/1 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <div className="flex justify-center items-center">
                    <Image
                      src={event.img}
                      alt={event.title}
                      width={150}
                      height={150}
                      className="object-cover w-80 h-80 rounded-xl "
                    />
                  </div>

                  <p className="text-lg md:text-xl mt-4 text-gray-300 font-semibold leading-relaxed">
                    {event.title}
                  </p>
                  <p className="text-gray-400 mt-1">{event.date}</p>
                </div>
              ))}
            </div>

          </div>
        </div>

        <div className="relative w-full py-24 px-6 md:px-16 bg-black text-white flex flex-col md:flex-row items-center justify-center gap-12 overflow-hidden">

          <div className="relative w-full md:w-1/2 grid grid-cols-3 gap-3">
            <div className="col-span-2 row-span-2 relative">
              <img
                src="/image1.jpg"
                alt="Guests enjoying dinner"
                className="w-full h-full object-cover rounded-2xl brightness-90"
              />
              <div className="absolute inset-0 bg-linear-to-tr from-[#1a0f07]/70 via-[#2b1a0e]/60 to-transparent rounded-2xl"></div>
            </div>

            {/* Supporting Images */}
            <div className="relative">
              <img
                src="/image2.jpg"
                alt="Experience 2"
                className="w-full h-full object-cover rounded-2xl brightness-90"
              />
              <div className="absolute inset-0 bg-linear-to-tl from-[#1a0f07]/70 via-[#2b1a0e]/60 to-transparent rounded-2xl"></div>
            </div>
            <div className="relative">
              <img
                src="/image3.jpg"
                alt="Experience 3"
                className="w-full h-full object-cover rounded-2xl brightness-90"
              />
              <div className="absolute inset-0 bg-linear-to-tl from-[#1a0f07]/70 via-[#2b1a0e]/60 to-transparent rounded-2xl"></div>
            </div>
            <div className="relative">
              <img
                src="/image4.jpg"
                alt="Experience 4"
                className="w-full h-full object-cover rounded-2xl brightness-90"
              />
              <div className="absolute inset-0 bg-linear-to-tr from-[#1a0f07]/70 via-[#2b1a0e]/60 to-transparent rounded-2xl"></div>
            </div>
            <div className="relative">
              <img
                src="/image5.jpg"
                alt="Experience 5"
                className="w-full h-full object-cover rounded-2xl brightness-90"
              />
              <div className="absolute inset-0 bg-linear-to-br from-[#1a0f07]/70 via-[#2b1a0e]/60 to-transparent rounded-2xl"></div>
            </div>

            {/* Floating Text Overlay */}
          
          </div>

          {/* Right Side - Text */}
          <div className="md:w-1/2 text-left mt-10 md:mt-0">
            <h2 className="text-[100px] font-serif text-gray-800/20 leading-none select-none mb-4">
              THEY SAY
            </h2>

            <p className="text-lg md:text-xl leading-relaxed text-gray-200 italic relative z-10">
              “Deewane delivers not just meals but memories. Each dish was a story, and I can’t wait to return for more.”
            </p>

            <p className="mt-6 text-sm tracking-widest text-gray-400 uppercase font-semibold">
              / By Vikram P.
            </p>

            {/* Pagination Dots */}
            <div className="flex items-center gap-3 mt-8">
              <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
              <span className="w-2 h-2 rounded-full bg-gray-600"></span>
              <span className="w-2 h-2 rounded-full bg-gray-600"></span>
              <span className="w-2 h-2 rounded-full bg-gray-600"></span>
            </div>
          </div>
        </div>



      </div>
    </div>
  );
}
