import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Star,
  Film,
  Award,
  Users,
  ArrowRight,
  Trophy,
  Crown,
  Lightbulb,
  Clapperboard,
  MonitorPlay,
  Zap,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { motion } from "framer-motion";
import bgVid from "../assets/video/bg3.mp4";
import { Link } from "react-router-dom";
import whoWeAre from "../assets/images/who_are_we.jpg";
import Carousel from "../components/Carousel";

const Home = () => {
  // --- MOCK DATA ---
  const awards = [
    {
      title: "Best Cinematography",
      event: "Cannes Film Festival",
      year: "2024",
    },
    {
      title: "Outstanding Original Series",
      event: "Emmy Awards",
      year: "2023",
    },
    {
      title: "Excellence in Visual Effects",
      event: "Annie Awards",
      year: "2023",
    },
    { title: "Best Narrative Feature", event: "Sundance", year: "2022" },
  ];

  const partners = [
    "NETFLIX",
    "AMAZON STUDIOS",
    "HBO MAX",
    "SONY PICTURES",
    "SPOTIFY",
    "VICE MEDIA",
  ];

  const testimonials = [
    {
      quote:
        "V&H didn't just produce a film; they architected a world. Their attention to narrative detail is unmatched.",
      author: "Sarah Jenkins",
      role: "Director, Netflix Original",
    },
    {
      quote:
        "A production house that understands the balance between art and commerce. A true partner in creativity.",
      author: "Marcus Thorne",
      role: "CEO, Horizon Media",
    },
    {
      quote:
        "From script to screen, the execution was flawless. They redefined our brand's visual identity.",
      author: "Elena Rodriguez",
      role: "CMO, TechFlow",
    },
  ];

  const processSteps = [
    {
      id: "01",
      title: "Ideation",
      description:
        "Every legend starts with a spark. We brainstorm, script, and storyboard to ensure the narrative foundation is unbreakable.",
      icon: Lightbulb,
    },
    {
      id: "02",
      title: "Pre-Production",
      description:
        "Logistics meet creativity. Casting, location scouting, and assembling the perfect crew. We sweat the small stuff.",
      icon: Clapperboard,
    },
    {
      id: "03",
      title: "Production",
      description:
        "Lights, camera, magic. Our world-class directors and cinematographers capture the vision using state-of-the-art tech.",
      icon: MonitorPlay,
    },
  ];

  // --- ANIMATION VARIANTS ---
  const revealVariant = {
    hidden: { y: "100%" },
    visible: {
      y: "0%",
      transition: { duration: 1.2, ease: [0.13, 0.8, 0.5, 1] },
    },
  };

  const containerVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 1.5 },
    },
  };

  return (
    <>
      <div className="relative w-full overflow-hidden bg-black text-white">
        {/* ================= HERO SECTION ================= */}
        <div className="relative w-full h-screen overflow-hidden">
          <div className="absolute inset-0 bg-black z-0"></div>
          <div className="absolute inset-0 z-0">
            <video
              src={bgVid}
              autoPlay
              loop
              muted
              className="w-full h-full object-cover opacity-50"
            ></video>
          </div>
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-black via-black/10 to-blue-950/50"></div>
          <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_10%,rgba(0,0,0,0.8)_100%)]"></div>

          <div className="absolute inset-0 flex justify-between px-4 md:px-32 pointer-events-none opacity-5 z-0">
            <div className="w-px h-full bg-white"></div>
            <div className="w-px h-full bg-white"></div>
            <div className="w-px h-full bg-white"></div>
            <div className="w-px h-full bg-white hidden md:block"></div>
            <div className="w-px h-full bg-white hidden md:block"></div>
            <div className="w-px h-full bg-white"></div>
          </div>

          <div className="relative max-w-[85%] mx-auto pt-10 md:pt-30">
            <main className="relative z-30 flex flex-col items-center justify-center h-[calc(100vh-100px)] text-center px-4 overflow-hidden">
              <div className="overflow-hidden mb-2">
                <motion.h1
                  variants={revealVariant}
                  initial="hidden"
                  animate="visible"
                  className="text-3xl md:text-[4dvw] font-bold tracking-wide drop-shadow-2xl leading-tight pb-1"
                >
                  V&H Entertainment
                </motion.h1>
              </div>

              <div className="overflow-hidden mb-8">
                <motion.span
                  variants={revealVariant}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.8 }}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 block text-lg md:text-6xl font-bold tracking-wider"
                >
                  Where Vision Meets Entertainment
                </motion.span>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="text-sm md:text-[1.5dvw] text-gray-200 mb-10 italic font-serif max-w-2xl leading-relaxed"
              >
                "Transforming ordinary into extraordinary, one story at a time"
              </motion.p>

              <Link to="/contactus">
                {" "}
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.5, duration: 0.6 }}
                  whileHover={{ scale: 1.05, backgroundColor: "#f3f4f6" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white cursor-pointer text-black px-8 py-3 rounded-md font-semibold text-sm tracking-wide shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-shadow"
                >
                  Join the Spotlight
                </motion.button>
              </Link>
            </main>

            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-8 pr-6 md:pr-10"
            >
              <div className="transform -rotate-90 origin-center whitespace-nowrap text-xs font-bold tracking-widest text-gray-500 mb-12 select-none">
                Follow us on:
              </div>

              <motion.div
                variants={containerVariant}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-6 text-gray-400"
              >
                {[Twitter, Instagram, Linkedin, Facebook].map((Icon, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    variants={{
                      hidden: { x: 20, opacity: 0 },
                      visible: { x: 0, opacity: 1 },
                    }}
                    whileHover={{ scale: 1.2, color: "#fff", x: -5 }}
                    className="hover:text-white transition-colors"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* ================= WHO ARE WE ================= */}
        <section className="relative max-w-[85%] mx-auto bg-black py-20 md:py-32 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-900/10 blur-[120px] pointer-events-none"></div>

          <div className="w-full mx-auto relative z-10">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-neutral-700 to-neutral-900 rounded-2xl opacity-50 blur-xl group-hover:opacity-75 transition duration-700"></div>
                <div className="relative rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl">
                  <img
                    src={whoWeAre}
                    alt="Who We Are"
                    className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                </div>
              </div>

              

              <div className="flex flex-col space-y-8 text-left">
                <SectionHeading text="WHO ARE WE" />
                <h2 className="text-3xl md:text-5xl font-bold text-gray-100 leading-tight font-sans">
                  Redefining the Art of <br />
                  <span className="text-neutral-400">Visual Storytelling.</span>
                </h2>
                <div className="space-y-6">
                  <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
                    We are a new-age entertainment company redefining content
                    creation with fresh perspectives.
                  </p>
                  <p className="text-neutral-500 text-base leading-relaxed">
                    From cinema to digital media, music to branded content—we
                    craft experiences that{" "}
                    <span className="text-gray-300 italic">
                      resonate, inspire, and entertain.
                    </span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  {["Cinema", "Digital Media", "Music", "Branded Content"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-4 py-2 rounded-full border border-neutral-800 bg-neutral-900/50 text-xs text-neutral-400 hover:text-white hover:border-white transition duration-300 cursor-default"
                      >
                        {tag}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURED PRODUCTIONS (CAROUSEL) ================= */}
        <Carousel />

        {/* ================= PROCESS ================= */}
        <section className="bg-black max-w-[85%] mx-auto text-white py-24 relative overflow-hidden">
          <div className="w-full mx-auto relative z-10">
            <div className="text-center mb-20">
              <div className="flex items-center justify-center gap-4 mb-4 opacity-80">
                <div className="h-px w-8 md:w-16 bg-gradient-to-r from-gray-500 to-white"></div>
                <span className="text-gray-200 font-bold tracking-widest uppercase text-xs md:text-sm">
                  THE METHOD
                </span>
                <div className="h-px w-8 md:w-16 bg-gradient-to-r from-white to-gray-500"></div>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold font-sans">
                From Concept to Screen
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="hidden lg:block relative h-[600px] w-full sticky top-32">
                {/* Removed blue gradient border, added subtle white border */}
                <div className="absolute inset-0 rounded-3xl border border-white/10" />
                <img
                  src="https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=2056&auto=format&fit=crop"
                  alt="Filmmaking Process"
                  // Added 'grayscale' so it's always B&W
                  className="w-full h-full object-cover rounded-3xl opacity-60 grayscale transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                {/* Floating Badge */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-10 right-10 bg-white text-black p-6 rounded-2xl shadow-xl max-w-xs"
                >
                  <p className="font-bold text-lg mb-1">"Precision is key."</p>
                  <p className="text-sm text-gray-600">
                    Every frame is calculated.
                  </p>
                </motion.div>
              </div>

              {/* Right: The Steps */}
              <div className="space-y-12">
                {processSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="relative pl-10 border-l border-white/10 group"
                  >
                    {/* Timeline Dot - Changed hover color to white */}
                    <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 bg-neutral-800 rounded-full group-hover:bg-white group-hover:scale-125 transition-all duration-300 border border-black" />

                    <div className="flex items-center gap-4 mb-4">
                      {/* Icon - Changed colors to white/gray */}
                      <div className="p-3 bg-white/5 rounded-full text-gray-400 group-hover:text-black group-hover:bg-white transition-colors duration-300">
                        <step.icon size={24} />
                      </div>
                      <span className="text-5xl font-bold text-white/5 group-hover:text-white/10 transition-colors absolute right-0 top-0 -z-10 font-sans">
                        {step.id}
                      </span>
                      {/* Title - Changed hover color to white */}
                      <h3 className="text-2xl font-bold text-white group-hover:text-white transition-colors">
                        {step.title}
                      </h3>
                    </div>

                    <p className="text-gray-400 leading-relaxed text-lg">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= AWARDS & RECOGNITION ================= */}
        <section className="py-20 max-w-[85%] mx-auto bg-black border-t border-white/5">
          <div className="w-full mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-4 mb-4 opacity-80">
                <div className="h-px w-8 md:w-16 bg-gradient-to-r from-gray-500 to-white"></div>
                <span className="text-gray-200 font-bold tracking-widest uppercase text-xs md:text-sm">
                  AWARDS
                </span>
                <div className="h-px w-8 md:w-16 bg-gradient-to-r from-white to-gray-500"></div>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold font-sans">
                Excellence in Craft
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {awards.map((award, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="group p-8 border border-white/10 rounded-xl bg-neutral-900/30 hover:bg-neutral-900/60 transition-all duration-300 text-center relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Crown size={48} />
                  </div>
                  <Trophy size={32} className="mx-auto text-grey-500 mb-6" />
                  <div className="text-sm font-bold text-gray-500 mb-2">
                    {award.year}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">
                    {award.title}
                  </h3>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">
                    {award.event}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= GLOBAL COLLABORATIONS ================= */}
        <section className="py-20 w-full mx-auto bg-neutral-950 border-y border-white/5">
          <div className="max-w-[85%] mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
              <div className="text-start">
                <h3 className="text-2xl font-bold font-sans">
                  Global Collaborations
                </h3>
                <p className="text-gray-400 text-sm">
                  Trusted by the world's leading storytellers.
                </p>
              </div>
              <div className="h-px w-full md:w-auto md:flex-1 bg-white/10 ml-0 md:ml-8"></div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center opacity-60">
              {partners.map((partner, i) => (
                <div
                  key={i}
                  className="text-center font-bold text-xl md:text-2xl text-gray-500 hover:text-white transition-colors cursor-default"
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= IMPACT / STATS ================= */}
        <section className="py-20 max-w-[85%] mx-auto border-b border-white/5 bg-black">
          <div className="w-full mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { num: "50+", label: "Productions", icon: Film },
                { num: "20+", label: "Global Partners", icon: Users },
                { num: "15", label: "Industry Awards", icon: Award },
                { num: "100%", label: "Creative Passion", icon: Star },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="p-6 border border-white/5 bg-neutral-900/20 rounded-xl hover:border-white/20 transition-colors"
                >
                  <stat.icon size={24} className="mx-auto text-gray-500 mb-4" />
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {stat.num}
                  </div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= INDUSTRY VOICES (FEEDBACK) ================= */}
        <section className="py-24 w-full relative overflow-hidden bg-neutral-950">
          <div className="max-w-[85%] mx-auto relative z-10">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-4 mb-4 opacity-80">
                <div className="h-px w-8 md:w-16 bg-gradient-to-r from-gray-500 to-white"></div>
                <span className="text-gray-200 font-bold tracking-widest uppercase text-xs md:text-sm">
                  FEEDBACK
                </span>
                <div className="h-px w-8 md:w-16 bg-gradient-to-r from-white to-gray-500"></div>
              </div>

              <h2 className="text-3xl md:text-5xl font-bold font-sans">
                Industry Voices
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2, duration: 0.8 }}
                  viewport={{ once: true }}
                  className="bg-neutral-900/40 p-8 rounded-2xl border border-white/5 relative hover:bg-neutral-900/60 transition-colors duration-300"
                >
                  <div className="absolute top-8 left-8 text-6xl text-white/10 font-serif leading-none">
                    “
                  </div>
                  <p className="text-gray-300 italic font-serif leading-relaxed mb-8 relative z-10 pt-4">
                    {item.quote}
                  </p>
                  <div className="border-t border-white/10 pt-6">
                    <h4 className="font-bold text-white text-lg">
                      {item.author}
                    </h4>
                    <p className="text-sm text-gray-500 uppercase tracking-wide">
                      {item.role}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}
        <section className="py-20 text-center bg-black border-t border-white/10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto px-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-sans">
              Ready to Create?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              From concept to completion, we are ready to bring your story to
              life.
            </p>
            <Link to="/contactus">
              <button className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-gray-200 transition-all flex items-center gap-2 mx-auto">
                Start Your Project <ArrowRight size={20} />
              </button>
            </Link>
          </motion.div>
        </section>
      </div>
    </>
  );
};

export default Home;
