import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading"; 
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Clock,
  Instagram,
  Twitter,
  Linkedin,
} from "lucide-react";

const Contact = () => {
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

  // Form Input Component for consistency
  const InputGroup = ({ label, type = "text", placeholder, rows }) => (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-bold tracking-wide text-gray-400 uppercase">
        {label}
      </label>
      {rows ? (
        <textarea
          rows={rows}
          placeholder={placeholder}
          className="w-full bg-neutral-900/50 border border-white/10 rounded-lg p-4 text-white placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors resize-none"
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className="w-full bg-neutral-900/50 border border-white/10 rounded-lg p-4 text-white placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors"
        />
      )}
    </div>
  );

  return (
    <div className="bg-black text-white w-full min-h-screen font-sans pt-20 overflow-hidden">
      {/* --- HEADER --- */}
      <section className="relative py-20 max-w-[85%] mx-auto flex flex-col items-center text-center">
        <div className="relative z-10 max-w-4xl">
          <div className="flex justify-center">
            <SectionHeading text="GET IN TOUCH" />
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 font-sans">
            <div className="overflow-hidden">
              <motion.div
                variants={revealVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                Let's Start The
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
                Conversation.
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
            "Every legend begins with a hello. Tell us about your vision, your
            story, or the world you want to build."
          </motion.p>
        </div>
      </section>

      {/* --- MAIN CONTACT SECTION --- */}
      <section className="py-10 pb-32 max-w-[85%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* LEFT Contact Info & Philosophy */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, x: -30 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
            }}
            className="flex flex-col gap-12"
          >
            {/* Direct Info */}
            <div className="space-y-8">
              <div className="flex items-start gap-4 group cursor-pointer">
                <div className="p-3 bg-white/5 rounded-full group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    General Inquiries
                  </h3>
                  <p className="text-gray-400 font-serif italic text-lg">
                    hello@vhstudios.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group cursor-pointer">
                <div className="p-3 bg-white/5 rounded-full group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Studio Line</h3>
                  <p className="text-gray-400 font-serif italic text-lg">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group cursor-pointer">
                <div className="p-3 bg-white/5 rounded-full group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Headquarters</h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                    123 Creative Avenue, Film City
                    <br />
                    Mumbai, Maharashtra - 400065
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full h-px bg-white/10" />

            {/* Socials */}
            <div>
              <h3 className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-6">
                Follow the Journey
              </h3>
              <div className="flex gap-4">
                {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, delay: 0.2 },
              },
            }}
            className="bg-neutral-900/30 border border-white/5 rounded-3xl p-8 md:p-10 backdrop-blur-sm"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputGroup label="Name" placeholder="Your Name" />
                <InputGroup
                  label="Email"
                  type="email"
                  placeholder="john@example.com"
                />
              </div>

              <InputGroup
                label="Subject"
                placeholder="Project Inquiry / Collaboration"
              />

              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold tracking-wide text-gray-400 uppercase">
                  Area of Interest
                </label>
                <select className="w-full bg-neutral-900/50 border border-white/10 rounded-lg p-4 text-gray-300 focus:outline-none focus:border-white/40 transition-colors appearance-none cursor-pointer">
                  <option>Entertainment Production</option>
                  <option>Music Production</option>
                  <option>Film Production</option>
                  <option>Branded Content</option>
                  <option>Talent Management</option>
                  <option>IP Development</option>
                </select>
              </div>

              <InputGroup
                label="Message"
                rows={4}
                placeholder="Tell us about your project..."
              />

              <button className="w-full bg-white text-black py-4 rounded-lg font-bold tracking-wide hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2 group">
                Send Message
                <Send
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* --- GLOBAL PRESENCE (Visual Section) --- */}
      <section className="relative py-20 border-t border-white/10">
        <div className="absolute inset-0 bg-neutral-900/20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12 flex items-center justify-between"
          >
            <h2 className="text-3xl font-bold font-sans">National Presence</h2>
            <div className="hidden md:flex items-center gap-2 text-gray-400 text-sm">
              <Clock size={16} />
              <span>Operating across timezones</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                city: "Mumbai",
                img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=2070&auto=format&fit=crop",
              },
              {
                city: "Chandigarh",
                img: "https://images.unsplash.com/photo-1697310722063-d9889e053022?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              },
              {
                city: "Jaipur",
                img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2070&auto=format&fit=crop",
              },
            ].map((loc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="group relative h-64 md:h-80 rounded-2xl overflow-hidden border border-white/10"
              >
                <img
                  src={loc.img}
                  alt={loc.city}
                  className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {loc.city}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-gray-300 font-bold tracking-widest uppercase">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Office Open
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
