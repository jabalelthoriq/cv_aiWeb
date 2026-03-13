import { motion } from "framer-motion";
export default function FeatureCard({title,desc}) {
  return (
    <motion.div
      whileHover={{ y:-6 }}
      className="bg-slate-900 p-6 rounded-xl border border-slate-800"
    >
      <h3 className="font-semibold text-lg mb-2">
        {title}
      </h3>

      <p className="text-slate-400 text-sm">
        {desc}
      </p>
    </motion.div>
  );
}