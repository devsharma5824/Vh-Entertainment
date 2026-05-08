import React, { useEffect, useRef, useState } from "react";

// --- IMAGES (Ensure these paths match your project structure) ---
import carouselImg from "../assets/images/carousel_img.jpg";
import carouselImg2 from "../assets/images/carousel_img2.jpg";
import carouselImg3 from "../assets/images/carousel_img3.jpg";
import carouselImg4 from "../assets/images/carousel_img4.jpg";
import carouselImg5 from "../assets/images/carousel_img5.jpg";
import carouselImg6 from "../assets/images/carousel_img6.jpg";

// --- DATA ---
const DATA = [
  {
    title: "MYSTERY ROAD ORIGIN",
    subtitle: "DRAMA SERIES",
    image: carouselImg3,
  },
  {
    title: "TRUE COLOURS",
    subtitle: "4 PART DRAMA SERIES",
    image: carouselImg4,
  },
  {
    title: "THE DROVER’S WIFE",
    subtitle: "FEATURE FILM",
    image: carouselImg6,
  },
  {
    title: "MYSTERY ROAD",
    subtitle: "TV SERIES",
    image: carouselImg5,
  },
  {
    title: "SWEET COUNTRY",
    subtitle: "FEATURE FILM",
    image: carouselImg2,
  },
  {
    title: "TOTAL CONTROL",
    subtitle: "TV SERIES",
    image: carouselImg,
  },
];

// Tripled list for infinite looping buffer
const SLIDES = [...DATA, ...DATA, ...DATA];

const Carousel = () => {
  const trackRef = useRef(null);
  const animationRef = useRef(null);

  // State for UI feedback
  const [isDragging, setIsDragging] = useState(false);

  // Refs for animation logic
  const translateRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);
  const velocityRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !track.firstChild) return;

    const firstSlide = track.firstChild;
    const slideWidth = firstSlide.offsetWidth;
    const totalSetWidth = slideWidth * DATA.length;

    // Initial Position: Start at the second set of slides
    translateRef.current = -totalSetWidth;

    const animate = () => {
      // Auto Scroll Logic
      if (!isDraggingRef.current) {
        translateRef.current -= 0.8; // Speed

        // Infinite Loop Boundary Checks
        if (translateRef.current <= -(totalSetWidth * 2)) {
          translateRef.current += totalSetWidth;
        } else if (translateRef.current >= -slideWidth) {
          translateRef.current -= totalSetWidth;
        }

        // Inertia
        if (Math.abs(velocityRef.current) > 0.1) {
          velocityRef.current *= 0.95;
          translateRef.current += velocityRef.current;
        }
      }

      // Apply transform
      if (track) {
        track.style.transform = `translate3d(${translateRef.current}px, 0, 0)`;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationRef.current);
  }, []);

  // --- Drag Handlers ---
  const handleDragStart = (e) => {
    isDraggingRef.current = true;
    const x = e.type.includes("mouse") ? e.pageX : e.touches[0].clientX;
    lastXRef.current = x;
    velocityRef.current = 0;
    setIsDragging(true);
  };

  const handleDragMove = (e) => {
    if (!isDraggingRef.current) return;
    const x = e.type.includes("mouse") ? e.pageX : e.touches[0].clientX;
    const delta = x - lastXRef.current;

    translateRef.current += delta;
    velocityRef.current = delta;
    lastXRef.current = x;
  };

  const handleDragEnd = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  return (
    <section className="bg-black py-24 overflow-hidden font-sans text-white select-none relative z-10">
      <div className="w-full">
        {/* Header */}
        <div className="text-center mb-16 px-5">
          <span className="inline-block px-4 py-1.5 mb-4 border border-white/20 bg-white/5 text-white text-xs font-medium tracking-[2px] uppercase rounded">
            PORTFOLIO
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tighter">
            Featured{" "}
            <span className="text-zinc-500 underline decoration-zinc-800 underline-offset-4">
              Works
            </span>
          </h2>
        </div>

        {/* Viewport */}
        <div
          className={`w-full overflow-hidden relative touch-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          onMouseDown={handleDragStart}
          onTouchStart={handleDragStart}
          onMouseMove={handleDragMove}
          onTouchMove={handleDragMove}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchEnd={handleDragEnd}
        >
          {/* Track */}
          <div ref={trackRef} className="flex w-max will-change-transform">
            {SLIDES.map((item, index) => (
              <div
                key={index}
                className="w-[300px] h-[400px] md:w-[350px] md:h-[450px] px-4 shrink-0"
              >
                {/* Card Inner */}
                <div className="group relative w-full h-full rounded-2xl overflow-hidden border border-zinc-900 bg-zinc-950 transition-all duration-300 hover:-translate-y-2 hover:border-zinc-700 hover:shadow-2xl hover:shadow-white/5">
                  {/* Image Container */}
                  <div className="relative w-full h-[65%] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90 z-10" />
                  </div>

                  {/* Content */}
                  <div className="relative z-20 h-[35%] flex flex-col justify-center px-6 bg-black border-t border-zinc-900">
                    {item.subtitle && (
                      <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 mb-2 uppercase group-hover:text-zinc-400">
                        {item.subtitle}
                      </p>
                    )}
                    <h3 className="text-2xl font-bold uppercase tracking-wide text-white group-hover:text-zinc-200 leading-none">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Carousel;
