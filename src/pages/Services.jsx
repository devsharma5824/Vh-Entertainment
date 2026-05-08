import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { Link } from "react-router-dom";
import {
  Clapperboard, 
  Music,
  Film, 
  Megaphone, 
  Users,
  Globe, 
  Sparkles,
  ArrowRight,
  Layers,
  Zap,
} from "lucide-react";

// --- accordian data---
const servicesData = [
  {
    id: "entertainment",
    title: "Entertainment Production",
    subtitle: "We Create Conversations.",
    icon: Clapperboard,
    description:
      "Entertainment isn't about filling time slots; it's about creating moments. We believe in stories that challenge the mundane and characters that feel like old friends. From limited series to experimental content, we build narratives that remind people why they fell in love with entertainment.",
    features: [
      "Scripted Series",
      "Reality Formats",
      "Documentaries",
      "Animation",
    ],
    img: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=2056&auto=format&fit=crop",
  },
  {
    id: "music",
    title: "Music Production",
    subtitle: "The Heartbeat of Emotion.",
    icon: Music,
    description:
      "Music isn't background noise; it's the invisible thread that ties scenes together. We create original scores that make your spine tingle and audio identities that stick. We nurture talent that doesn't fit the mold because the mold is boring.",
    features: [
      "Original Scores",
      "Artist Discovery",
      "Sonic Branding",
      "Music Videos",
    ],
    img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "film",
    title: "Film Productions",
    subtitle: "Impossible Ideas, Unmissable Cinema.",
    icon: Film,
    description:
      "Film is magic. We make films that audiences seek out, not just stumble upon. Whether it's an indie with a bold vision or a genre-defying blockbuster, we give filmmakers the freedom to create without compromise. Every frame matters.",
    features: [
      "Feature Films",
      "Independent Cinema",
      "Commercial Releases",
      "Short Films",
    ],
    img: "https://images.unsplash.com/photo-1478720568477-152d9b164e63?q=80&w=2098&auto=format&fit=crop",
  },
  {
    id: "branded",
    title: "Branded Content",
    subtitle: "Entertainment That Loves Your Brand.",
    icon: Megaphone,
    description:
      "We don't create commercials people skip; we create content they seek out. We tell stories where your brand isn't forcing itself into the narrative—it's a natural part of the world. By finding the authentic intersection between your brand truth and audience interests, we deliver engagement that makes traditional advertising look prehistoric.",
    features: [
      "Brand Documentaries",
      "Lifestyle Series",
      "Podcasts & Audio",
      "Live Experiences",
    ],
    img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "talent",
    title: "Talent Management",
    subtitle: "We Don't Just Represent. We Build Legends.",
    icon: Users,
    description:
      "There are agents who see percentages, and partners who see potential. We strategize your career trajectory like architects designing a building. Whether you are an actor, director, or writer, we champion your vision and fight for your creative control. Your career isn't a sprint; it's a marathon we run with you.",
    features: [
      "Career Strategy",
      "Deal Negotiation",
      "Brand Building",
      "Project Packaging",
    ],
    img: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=1974&auto=format&fit=crop",
  },
];

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  const ActiveIcon = servicesData[activeService].icon;

  // Animation Variants
  const revealVariant = {
    hidden: { y: "100%" },
    visible: {
      y: "0%",
      transition: { duration: 1.2, ease: [0.13, 0.8, 0.5, 1] },
    },
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <>
      <div className="bg-black text-white w-full min-h-screen font-sans pt-20 overflow-hidden">
        {/* --- HEADER --- */}
        <section className="relative py-20 max-w-[85%] mx-auto flex flex-col items-center text-center">
          <div className="relative z-10 max-w-4xl">
            <div className="flex justify-center">
              <SectionHeading text="OUR EXPERTISE" />
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 font-sans">
              <div className="overflow-hidden">
                <motion.div
                  variants={revealVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  We Don't Just Make Content.
                </motion.div>
              </div>
              <div className="overflow-hidden">
                <motion.div
                  variants={revealVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 block text-lg md:text-6xl font-bold tracking-wider"
                >
                  We Create Moments
                </motion.div>
              </div>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 1 }}
              className="text-gray-400 text-lg md:text-xl font-serif italic max-w-2xl mx-auto"
            >
              "From the first whisper of an idea to the final frame, we are
              obsessed with the details that separate good from unforgettable."
            </motion.p>
          </div>
        </section>

        {/* --- ACCORDION SECTION --- */}
        <section className="py-10 pb-20 max-w-full">
          <div className="flex flex-col max-w-[85%] mx-auto lg:flex-row gap-8 min-h-[600px]">
            {/* LEFT: Accordion List */}
            <div className="w-full lg:w-1/2 flex flex-col gap-4">
              {servicesData.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  onClick={() => setActiveService(index)}
                  className={`group cursor-pointer border border-white/10 rounded-2xl p-6 transition-all duration-500 relative overflow-hidden
                  ${
                    activeService === index
                      ? "bg-white/10 border-white/30"
                      : "bg-neutral-900/20 hover:bg-white/5"
                  }
                `}
                >
                  {/* Active Indicator Line */}
                  {activeService === index && (
                    <motion.div
                      layoutId="activeGlow"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-gray-400"
                    />
                  )}

                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-full transition-colors ${
                          activeService === index
                            ? "bg-white text-black"
                            : "bg-white/5 text-gray-400 group-hover:text-white"
                        }`}
                      >
                        <service.icon size={24} />
                      </div>
                      <h3
                        className={`text-xl md:text-2xl font-bold font-sans ${
                          activeService === index
                            ? "text-white"
                            : "text-gray-400 group-hover:text-white"
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>
                    <ArrowRight
                      size={20}
                      className={`transform transition-transform duration-300 ${
                        activeService === index
                          ? "rotate-90 text-gray-400"
                          : "text-gray-600"
                      }`}
                    />
                  </div>

                  <p
                    className={`text-sm md:text-base transition-colors duration-300 ${
                      activeService === index
                        ? "text-gray-200"
                        : "text-gray-500"
                    }`}
                  >
                    {service.subtitle}
                  </p>

                  {/* Mobile-only Content Expansion */}
                  <div
                    className={`lg:hidden overflow-hidden transition-all duration-500 ${
                      activeService === index
                        ? "max-h-[500px] mt-4 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <ul className="grid grid-cols-2 gap-2">
                      {service.features.map((feat, i) => (
                        <li
                          key={i}
                          className="flex items-center text-xs text-gray-400"
                        >
                          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></span>
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* RIGHT: Visual & Detail Display (Desktop Sticky) */}
            <div className="hidden lg:block w-full lg:w-1/2 relative h-[700px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 rounded-3xl overflow-hidden border border-white/10 bg-neutral-900"
                >
                  {/* Background Image */}
                  <img
                    src={servicesData[activeService].img}
                    alt={servicesData[activeService].title}
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 p-10 flex flex-col justify-end items-start text-left">
                    <div className="mb-6">
                      <ActiveIcon size={48} className="text-gray-400 mb-4" />

                      <h2 className="text-4xl font-bold mb-2 font-sans">
                        {servicesData[activeService].title}
                      </h2>
                      <p className="text-xl text-gray-300 font-serif italic">
                        "{servicesData[activeService].subtitle}"
                      </p>
                    </div>

                    <p className="text-gray-400 leading-relaxed mb-8 max-w-md">
                      {servicesData[activeService].description}
                    </p>

                    <div className="grid grid-cols-2 gap-x-8 gap-y-4 w-full border-t border-white/10 pt-6">
                      {servicesData[activeService].features.map(
                        (feature, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <Sparkles size={16} className="text-gray-400" />
                            <span className="text-sm font-bold tracking-wide uppercase">
                              {feature}
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* --- NEW SECTION: IP DEVELOPMENT --- */}
        <section className="relative py-32 max-w-full border-t border-white/10 bg-neutral-900/50 overflow-hidden">
          <div className="max-w-[85%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left - Title & Hook */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="lg:sticky"
            >
              <div className="flex items-center gap-3 mb-6 text-gray-400">
                <Globe size={32} />
                <span className="text-sm font-bold tracking-widest uppercase border border-indigo-400/30 px-3 py-1 rounded-full">
                  Strategic Development
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Intellectual Property (IP) Development
              </h2>

              <p className="text-2xl text-gray-300 font-serif italic mb-8">
                Original Worlds. Untold Stories. Unlimited Potential.
              </p>

              <div className="relative rounded-2xl overflow-hidden aspect-video border border-white/10 shadow-2xl">
                <img
                  src="https://plus.unsplash.com/premium_photo-1767857306999-c070a25f85de?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="IP Development Universe"
                  className="w-full h-full object-cover opacity-70 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                  <p className="text-white/80 text-sm">
                    "We create universes people want to live in."
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right - Detail Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.2 },
                },
              }}
              className="flex flex-col gap-12"
            >
              <motion.div variants={fadeUpVariant}>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Sparkles className="text-gray-400" size={20} />
                  The Currency of Imagination
                </h3>
                <p className="text-gray-400 leading-relaxed text-lg">
                  The most valuable currency in entertainment isn't celebrity or
                  budget—it's original ideas that capture imagination and refuse
                  to let go. We create intellectual properties that don't just
                  work as one film or one series—they create universes.
                  Characters people miss when the story ends. Worlds so rich
                  they demand exploration across multiple platforms.
                </p>
              </motion.div>

              <motion.div variants={fadeUpVariant}>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Layers className="text-gray-400" size={20} />
                  Building Franchises
                </h3>
                <p className="text-gray-400 leading-relaxed text-lg">
                  Think franchises before they're franchises. Think cult
                  followings before the cult forms. We develop original concepts
                  from scratch—assembling diverse creative teams to build
                  something nobody's seen before. We also acquire hidden
                  gems—books that should be films, real stories that deserve
                  dramatization, and video game narratives ready to jump off
                  screens.
                </p>
              </motion.div>

              <motion.div
                variants={fadeUpVariant}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors duration-300"
              >
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Zap className="text-gray-400" size={20} />
                  The Long Game
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  We don't just create IP—we protect it, nurture it, and
                  maximize it. How a property launches in one medium can explode
                  into merchandising, theme park rides, video games, books, and
                  countless other revenue streams.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "Sci-Fi Universes",
                    "True Crime Properties",
                    "Global Animated Worlds",
                    "Cultural Reality Formats",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-sm font-semibold text-gray-300"
                    >
                      <div className="w-2 h-2 bg-grey-300 rounded-full"></div>
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                variants={fadeUpVariant}
                className="pt-8 border-t border-white/10"
              >
                <h3 className="text-xl font-bold text-white mb-2">The Goal?</h3>
                <p className="text-gray-400 text-lg italic">
                  "Create once. Exploit endlessly. We're not just producing
                  content—we're building brands. IP that outlives its creators.
                  Properties that your grandchildren will know about."
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* --- CTA SECTION --- */}
        <section className="py-20 text-center border-t border-white/10 bg-neutral-900/30">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto px-6"
          >
            <h2 className="text-3xl font-bold mb-6 font-sans">
              Have a story to tell?
            </h2>
            <p className="text-gray-400 mb-10">
              Whether it's a script, a song, or a vision—we're here to help you
              create it.
            </p>
            <Link to="/contactus">
              <button className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-gray-200 transition-all flex items-center gap-2 mx-auto">
                Start Your Project
              </button>
            </Link>
          </motion.div>
        </section>
      </div>
    </>
  );
};

export default Services;
