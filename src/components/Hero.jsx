import React, { useEffect, useState } from "react";
import "../styles/hero.css";
import "../styles/hero.css"
const images = [
  "/images/p1.jpg",
  "/images/p2.jpg",
  "/images/p3.jpg",
  "/images/p4.jpg",
  "/images/p5.jpg",
  "/images/p6.jpg",
  "/images/p7.jpg",
  "/images/p8.jpg",
  "/images/p9.jpg",
  "/images/p10.jpg"
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000); // Change image every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero">
      {images.map((img, index) => (
        <div
          key={index}
          className={`hero-background ${index === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        ></div>
      ))}
      <div className="overlay"></div>
      <div className="hero-content">
        <h1>Welcome to Udaipur</h1>
        <p>The City of Lakes and Royal Heritage</p>
        <a href="#places" className="btn">Explore Now</a>
      </div>
    </section>
  );
}
