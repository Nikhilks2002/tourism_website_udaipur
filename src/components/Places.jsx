import React, { useState, useEffect } from "react";
import "../styles/places.css";

const spots = [
  { name: "City Palace", img: "/images/p1.jpg", desc: "Historic royal palace with museums." },
  { name: "Lake Pichola", img: "/images/p2.jpg", desc: "Beautiful lake known for boat rides." },
  { name: "Fateh Sagar Lake", img: "/images/p3.jpg", desc: "Peaceful lake with scenic views." },
  { name: "Sajjangarh Fort", img: "/images/p4.jpg", desc: "Monsoon palace with sunset views." },
  { name: "Jag Mandir", img: "/images/p5.jpg", desc: "Island palace on Lake Pichola." },
  { name: "Bagore Ki Haveli", img: "/images/p6.jpg", desc: "Museum with traditional Rajasthani artifacts." },
  { name: "Saheliyon Ki Bari", img: "/images/p7.jpg", desc: "Beautiful garden with fountains and lotus pools." },
  { name: "Shilpgram", img: "/images/p8.jpg", desc: "Crafts village showcasing Rajasthani arts." },
  { name: "Jagdish Temple", img: "/images/p9.jpg", desc: "18th-century temple dedicated to Lord Vishnu." },
  { name: "Fateh Prakash Palace", img: "/images/p10.jpg", desc: "Palace-turned-museum with royal artifacts." }
  // Add more if needed
];

export default function Places() {
  const [visibleCount, setVisibleCount] = useState(8);
  const [fadeIn, setFadeIn] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeIn((prev) => spots.slice(0, visibleCount).map((_, i) => i));
    }, 100);
    return () => clearTimeout(timer);
  }, [visibleCount]);

  const handleExploreMore = () => {
    setVisibleCount(spots.length);
  };

  return (
    <section id="places" className="places-section">
      <div className="container">
        <h2 className="section-title">Places to Visit</h2>
        <div className="places-grid">
          {spots.slice(0, visibleCount).map((p, i) => (
            <div
              className={`card ${fadeIn.includes(i) ? "fade-in" : ""}`}
              key={p.name}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="card-image-wrapper">
                <img src={p.img} alt={p.name} />
              </div>
              <div className="card-info">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {visibleCount < spots.length && (
          <div className="explore-more-wrapper">
            <button className="explore-more-btn" onClick={handleExploreMore}>
              Explore More
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
