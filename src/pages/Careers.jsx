import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import {
  Briefcase,
  Users,
  Zap,
  Star,
  ArrowRight,
  Heart,
  Globe,
  Coffee,
} from "lucide-react";

const Careers = () => {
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

  // Job Listing Data
  const jobs = [
    { title: "Senior Visual Designer", dept: "Creative", location: "Mumbai" },
    {
      title: "Production Manager",
      dept: "Production",
      location: "Los Angeles",
    },
    { title: "Brand Strategist", dept: "Marketing", location: "London" },
    {
      title: "Video Editor",
      dept: "Post-Production",
      location: "Remote/Hybrid",
    },
  ];

  return (
    <div className="bg-black text-white w-full min-h-screen font-sans pt-20 overflow-hidden">
      {/* --- HEADER --- */}
      <section className="relative py-20 max-w-[85%] mx-auto flex flex-col items-center text-center">
        <div className="relative z-10 max-w-4xl">
          <div className="flex justify-center">
            <SectionHeading text="CAREERS" />
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 font-sans">
            <div className="overflow-hidden">
              <motion.div
                variants={revealVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                Join the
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
                V&H Family.
              </motion.div>
            </div>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-gray-400 text-lg md:text-xl font-serif leading-relaxed max-w-3xl mx-auto space-y-6"
          >
            <p>
              We're building something special, and we want talented, passionate
              individuals to be part of our journey. At V&H Entertainment,
              you'll find opportunities to grow, create, and make your mark on
              the entertainment industry.
            </p>
            <p className="italic text-gray-300">
              "Whether you're a creator, strategist, producer, or visionary—if
              you're ready to evolve, adapt, and succeed—we want to hear from
              you."
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- PERSONAS SECTION --- */}
      <section className="py-20 border-t w-full border-white/10 bg-neutral-900/20">
        <div className="max-w-[85%] mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4 font-sans">
              Who We Are Looking For
            </h2>
            <div className="w-20 h-1 bg-white mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "The Creator",
                icon: Zap,
                desc: "You dream in concepts and execute in details.",
              },
              {
                title: "The Strategist",
                icon: Users,
                desc: "You see the chessboard three moves ahead.",
              },
              {
                title: "The Producer",
                icon: Briefcase,
                desc: "You turn impossible chaos into organized art.",
              },
              {
                title: "The Visionary",
                icon: Star,
                desc: "You don't follow trends; you set them.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group border border-white/10 p-8 rounded-2xl bg-black hover:bg-neutral-900 transition-colors duration-300 text-center"
              >
                <div className="w-14 h-14 mx-auto bg-white/5 rounded-full flex items-center justify-center text-gray-400 group-hover:text-white group-hover:bg-white/10 transition-all mb-6">
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CULTURE / BENEFITS --- */}
      <section className="py-20 max-w-[85%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariant}
          >
            <h2 className="text-3xl font-bold mb-6 font-sans">
              More Than Just A Job.
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We believe that great work comes from people who feel valued,
              inspired, and supported. When you join V&H, you aren't just an
              employee number—you're a vital part of our creative DNA.
            </p>

            <div className="space-y-6">
              {[
                { text: "Global Creative Network", icon: Globe },
                { text: "Collaborative, Ego-Free Culture", icon: Heart },
                { text: "Continuous Growth & Learning", icon: Star },
                { text: "Flexible Work Environment", icon: Coffee },
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="p-2 border border-white/20 rounded-lg text-gray-400 group-hover:text-white group-hover:border-white transition-all">
                    <benefit.icon size={20} />
                  </div>
                  <span className="text-gray-300 font-medium">
                    {benefit.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[500px] rounded-3xl overflow-hidden border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
              alt="Team Collaboration"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* --- OPEN ROLES --- */}
      <section className="py-20 border-t border-white/10 bg-neutral-900/10">
        <div className="max-w-[85%] mx-auto px-6">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12 flex justify-between items-end"
          >
            <div>
              <h2 className="text-3xl font-bold font-sans mb-2">
                Open Positions
              </h2>
              <p className="text-gray-400">
                Come build the future of entertainment.
              </p>
            </div>
            <button className="hidden md:block text-sm font-bold border-b border-white pb-1 hover:text-gray-300 transition-colors">
              View All Roles
            </button>
          </motion.div>

          <div className="space-y-4">
            {jobs.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group flex flex-col md:flex-row md:items-center justify-between p-6 border border-white/10 rounded-xl bg-black/50 hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
              >
                <div>
                  <h3 className="text-xl font-bold mb-1">{job.title}</h3>
                  <div className="flex items-center gap-3 text-sm text-gray-500 group-hover:text-gray-600">
                    <span>{job.dept}</span>
                    <span className="w-1 h-1 bg-gray-500 rounded-full" />
                    <span>{job.location}</span>
                  </div>
                </div>
                <div className="mt-4 md:mt-0 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-bold text-sm">
                  Apply Now <ArrowRight size={16} />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-400 mb-6">
              Don't see your role? We are always looking for talent.
            </p>
            <a
              href="mailto:careers@vhstudios.com"
              className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors inline-flex items-center gap-2"
            >
              <Briefcase size={18} />
              Send Open Application
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
