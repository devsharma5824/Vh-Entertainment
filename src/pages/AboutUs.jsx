import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import aboutImg from "../assets/images/about_img.jpg";
import {
  Mic2,
  Users,
  Award,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
  Film,
  Globe,
} from "lucide-react";

// Data
const teamMembers = [
  {
    name: "Arjun Verma",
    role: "Creative Director",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
  },
  {
    name: "Sarah Jenkins",
    role: "Head of Production",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop",
  },
  {
    name: "David Chen",
    role: "Lead Cinematographer",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop",
  },
];

const valuesData = [
  {
    title: "Amplification",
    desc: "Talent-led content creation that elevates voices and stories.",
    icon: Mic2,
  },
  {
    title: "Engagement",
    desc: "Strategic influencer and campaign marketing that reaches the right audience.",
    icon: Users,
  },
  {
    title: "Excellence",
    desc: "Delivering the highest value and maintaining superlative standards across every project.",
    icon: Award,
  },
  {
    title: "Creativity",
    desc: "Innovation and originality as our core differentiators.",
    icon: Lightbulb,
  },
  {
    title: "Integrity",
    desc: "Upholding strict ethical standards while championing creative independence.",
    icon: ShieldCheck,
  },
  {
    title: "Growth-Driven",
    desc: "Committed to expanding our people, markets, and businesses worldwide.",
    icon: TrendingUp,
  },
];

const AboutUs = () => {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const revealVariant = {
    hidden: { y: "100%" },
    visible: {
      y: "0%",
      transition: { duration: 1.2, ease: [0.13, 0.8, 0.5, 1] },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  return (
    <div className="bg-black text-white w-full min-h-screen font-sans pt-20 overflow-hidden">
      {/* --- HEADER SECTION --- */}
      <section className="relative py-20 md:py-32 max-w-[85%] mx-auto">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-900/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="w-full mx-auto grid md:grid-cols-2 gap-12 items-start relative z-10">
          <div className="text-left">
            <SectionHeading text="ABOUT US" />

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 font-sans">
              <div className="overflow-hidden">
                <motion.div
                  variants={revealVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  Crafting Legends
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
                  Out of Light & Sound.
                </motion.div>
              </div>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 1 }}
              className="space-y-6 text-gray-300 font-serif text-lg leading-relaxed"
            >
              <h3 className="text-xl font-bold text-white font-sans mb-2">
                A New Vision for Entertainment
              </h3>
              <p>
                V&H Entertainment is a dynamic content production house built
                for the modern entertainment landscape. We produce, co-produce,
                and curate content across cinema, television, music, corporate
                advertising, and digital media — delivering quality that
                captivates and connects.
              </p>
              <p className="font-sans text-sm md:text-base text-gray-500">
                With a team backed by compelling experience and creative
                passion, we're dedicated to nurturing talent, developing premium
                programming, and building a brand that earns audience loyalty
                through authentic engagement.
              </p>
            </motion.div>
          </div>

          {/* Right Column - Abstract / Image area */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            className="hidden md:block relative h-full min-h-[500px]"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-neutral-900/50 to-transparent rounded-2xl border border-white/5 flex items-center justify-center overflow-hidden group">
              <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-700"></div>

              <motion.img
                fetchPriority="high"
                loading="eager"
                src={aboutImg}
                alt="About Us Visual"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.7 }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- AMBITION & PROMISE --- */}
      <section className="py-20 max-w-[85%] mx-auto mx-auto border-t border-white/5">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 w-full mx-auto">
          {/* Our Ambition */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-neutral-900/20 p-8 rounded-2xl border border-white/10 hover:bg-neutral-900/30 transition-colors"
          >
            <SectionHeading text="OUR AMBITION" />

            <p className="text-gray-400 leading-relaxed mb-6 font-sans">
              We're expanding to become a global entertainment powerhouse with
              reach across every medium — from theatrical releases and
              television broadcasts to streaming platforms, hand-held devices,
              and live entertainment experiences.
            </p>
            <p className="text-gray-400 leading-relaxed font-sans">
              V&H Entertainment is built on a foundation of creating new genres
              and formats that lead the industry forward. We're crafting unique
              content for audiences hungry for fresh, new-age entertainment.
            </p>
          </motion.div>

          {/* Our Promise*/}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-neutral-900/20 p-8 rounded-2xl border border-white/10 hover:bg-neutral-900/30 transition-colors"
          >
            <SectionHeading text="OUR PROMISE" />

            <p className="text-xl font-serif italic text-gray-200 mb-6">
              "With effort and conviction, we transform the ordinary into gold."
            </p>
            <p className="text-gray-400 leading-relaxed font-sans">
              Everything we create isn't just better than what exists — it's
              extraordinary. We believe that quality content, grounded in
              consumer insights, can drive meaningful change in the
              entertainment industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- OUR VISION BANNER --- */}
      <section className="py-24 w-full bg-neutral-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative z-10 max-w-[85%] mx-auto text-center flex flex-col items-center"
        >
          <SectionHeading text="OUR VISION" align="center" />

          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white font-sans">
            Uniting the World Through Entertainment
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed font-serif">
            We envision V&H Entertainment as a multinational force that
            straddles the media and entertainment landscape. Our mission is
            simple: to produce exceptional entertainment that brings people
            together, sparks conversations, and leaves lasting impressions.
          </p>
        </motion.div>
      </section>

      {/* --- OUR VALUES--- */}
      <section className="py-20 max-w-[85%] mx-auto">
        <div className="mb-16">
          <SectionHeading text="OUR VALUES" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-500 font-sans">
            What Drives Us
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {valuesData.map((value, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              className="bg-neutral-900/20 border border-white/10 p-8 rounded-xl hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="mb-6 text-white group-hover:scale-110 transition-transform">
                <value.icon size={28} />
              </div>
              <h3 className="text-lg font-bold mb-3 text-white font-sans uppercase tracking-wide">
                {value.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed font-sans">
                {value.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- TEAM SECTION --- */}
      <section className="py-24 max-w-[85%] mx-auto">
        <div className="flex flex-col items-center mb-16">
          <SectionHeading text="MEET THE VISIONARIES" align="center" />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full"
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              className="group relative"
            >
              <div className="overflow-hidden rounded-xl bg-neutral-800 aspect-[4/5] mb-6">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-bold font-sans">{member.name}</h3>
              <p className="text-gray-500 text-xs uppercase tracking-widest mt-1 font-sans">
                {member.role}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20 text-center border-t border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto px-6"
        >
          <h2 className="text-3xl font-bold mb-6 font-sans">
            Ready to create something iconic?
          </h2>
          <Link to="/contactus">
            <button className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-gray-200 transition-all flex items-center gap-2 mx-auto">
              Start Your Project
            </button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default AboutUs;
