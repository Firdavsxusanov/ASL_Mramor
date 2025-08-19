import { motion, AnimatePresence } from "framer-motion";

const StoneCategory = ({ title, id, images, isActive, onClick, onImageClick }) => {
  return (
    <li className="w-full">
      <button
        onClick={onClick}
        className="w-full text-left text-white text-lg md:text-xl font-semibold py-2 border-b border-gray-500 flex justify-between items-center"
      >
        {title}
        <span className={`transition-transform ${isActive ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-2 py-3"
          >
            {images.map((src, idx) => (
              <motion.img
                key={idx}
                src={src}
                alt=""
                className="cursor-pointer object-cover rounded-lg hover:scale-105 transition-transform"
                onClick={() => onImageClick(src)}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
};

export default StoneCategory;
