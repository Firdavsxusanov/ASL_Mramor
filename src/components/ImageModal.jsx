import { motion } from "framer-motion";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";

const ImageModal = ({ src, onClose }) => {
  const [scale] = useState(1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[90%] max-h-[90%] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={src}
          alt=""
          className="max-w-full max-h-[80vh] object-contain transition-transform"
          style={{ transform: `scale(${scale})` }}
        />

        {/* Close Icon */}
        <IoMdClose
          onClick={onClose}
          className="
            absolute 
            top-3 right-3
            text-white 
            cursor-pointer
            transition-transform hover:scale-110
            text-3xl sm:text-4xl md:text-5xl
          "
        />
      </div>
    </motion.div>
  );
};

export default ImageModal;
