import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../styles/gallery.css";

const spots = [
  { name: "City Palace", img: "/images/p1.jpg", desc: "Historic royal palace with museums." },
  { name: "Lake Pichola", img: "/images/p2.jpg", desc: "Beautiful lake known for boat rides." },
  { name: "Fateh Sagar Lake", img: "/images/p3.jpg", desc: "Peaceful lake with scenic views." },
  { name: "Sajjangarh Fort", img: "/images/p4.jpg", desc: "Monsoon palace with sunset views." },
  { name: "Jag Mandir", img: "/images/p5.jpg", desc: "Island palace on Lake Pichola." },
  { name: "Bagore Ki Haveli", img: "/images/p6.jpg", desc: "Museum with traditional Rajasthani artifacts." },
  { name: "Saheliyon Ki Bari", img: "/images/p7.jpg", desc: "Beautiful garden with fountains and lotus pools." },
];

export default function Gallery() {
  return (
    <section id="gallery" className="gallery-section">
      <h2 className="section-title">Gallery</h2>
      <Swiper
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        coverflowEffect={{
          rotate: 30,
          stretch: 0,
          depth: 200,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={{ clickable: true }}


      navigation={true}
        modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
        className="gallery-swiper"
      >
        {spots.map((place, index) => (
          <SwiperSlide key={index}>
            <div className="gallery-card">
              <img src={place.img} alt={place.name} />
              <div className="gallery-info">
                <h3>{place.name}</h3>
                <p>{place.desc}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
