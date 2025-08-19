import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { FaGlobe } from "react-icons/fa";

const languages = [
  { code: "uz", label: "Oʻzbek", flag: "🇺🇿" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "ru", label: "Русский", flag: "🇷🇺" }
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setOpen(false);
  };

  const currentLang =
    languages.find((l) => l.code === i18n.language) || languages[0];

  return (
    <div className="relative select-none">
      {/* Tugma */}
      <motion.button
        whileTap={{ rotate: 360 }}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1 sm:gap-2 px-2 py-1 sm:px-3 sm:py-2 bg-white border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-all text-sm sm:text-base"
      >
        <span className="text-base sm:text-lg">{currentLang.flag}</span>
        <FaGlobe className="text-gray-600 text-sm sm:text-base" />
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="absolute mt-2 bg-white border border-gray-200 shadow-lg rounded-xl overflow-hidden z-50 
                       w-32 sm:w-40 md:w-44 
                       left-0 sm:left-auto sm:right-0 translate-x-0"
          >
            {languages.map((lang) => (
              <motion.button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                whileHover={{ backgroundColor: "rgba(243, 244, 246, 1)" }}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs sm:text-sm text-gray-700 hover:bg-gray-100 transition-all"
              >
                <span className="text-base sm:text-lg">{lang.flag}</span>
                {lang.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;
