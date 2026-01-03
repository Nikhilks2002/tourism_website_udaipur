import { useState, useEffect } from "react";
import "../styles/navbar.css"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");


  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  
  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const handleScroll = () => {
      let current = "home";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 80;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id");
        }
      });
      setActive(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
     { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "places", label: "Places" },
  { id: "gallery", label: "Gallery" },
  { id: "events", label: "Events" },
  { id: "tips", label: "Travel Tips" },
  { id: "food", label: "Food" },
  { id: "booking", label: "Booking" },
  { id: "contact", label: "Contact" },
  ];

  return (
    <>
      
      {open && <div className="nav-overlay" onClick={() => setOpen(false)}></div>}

      <nav className={scrolled ? "navbar scrolled" : "navbar"}>
        <div className="nav-inner">
          <a href="#home" className="logo">
            Udaipur Travel
          </a>

          <ul className={open ? "nav-links open" : "nav-links"}>
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={active === link.id ? "active" : ""}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hamburger" onClick={() => setOpen(!open)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>
    </>
  );
}
