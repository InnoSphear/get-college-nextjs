"use client"

import React, { useEffect, useState } from "react"

const images = [
  "https://www.collegetransitions.com/wp-content/uploads/2024/12/college-student-life.jpg",
  "https://www.iesonline.co.in/colleges-image/top-colleges-in-bangalore.jpg",
  "https://intellipaat.com/blog/wp-content/uploads/2025/03/St.-Johns-Medical-College.jpg",
]

const Carousel = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 4500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden">
      
      {/* Slides */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img
            src={img}
            alt="College"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      ))}

      {/* Content Overlay */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight">
          Let us search <br />
          <span className="text-orange-400">best colleges</span> for you
        </h1>

        <p className="mt-4 text-white/80 max-w-xl">
          Discover top colleges, courses, fees and admissions tailored for you
        </p>

        <button className="mt-6 px-8 py-3 rounded-full bg-orange-500 text-white font-semibold hover:bg-orange-600 transition">
          Search Colleges
        </button>
      </div>

      {/* Dots */}
      <div className="absolute z-20 bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition ${
              current === index ? "bg-orange-500 scale-125" : "bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default Carousel
