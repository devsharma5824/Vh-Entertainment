import { motion } from "framer-motion";

const SectionHeading = ({ text, align = "left" }) => {
  return (
    <div
      className={`flex items-center gap-4 mb-6 ${
        align === "center" ? "justify-center" : ""
      }`}
    >
      {/* Container for Line + Fin */}
      <div className="relative flex items-center">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "40px" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-[2px] bg-white rounded-2xl"
        />

        <motion.div
          initial={{ opacity: 0, x: -55, y: 1 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.2 }}
          className="w-[12px] h-[2px] bg-white origin-left -rotate-45 rounded-2xl"
          style={{ marginLeft: "-1.5px" }}
        />
      </div>

      <motion.span
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="text-white tracking-[0.2em] uppercase text-sm font-bold font-sans"
      >
        {text}
      </motion.span>
    </div>
  );
};

export default SectionHeading;
