import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import logo from '../assets/Логотип ASL MRAMOR.UZ.png'
const Logo = () => {
    const {t} = useTranslation()
  return (
    <section
      id="about"
      className="bg-white py-16 md:py-24 overflow-hidden"
    >
      <div className="container mx-auto px-4">

        {/* Logo */}
        <motion.div
          className="flex justify-center items-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <img
            src={logo}
            alt="ASL MRAMOR Logo"
            className="w-40 md:w-56 lg:w-64 object-contain"
          />
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-center text-[26px] md:text-[36px] lg:text-[40px] font-inter font-semibold text-black mt-10 mb-6 leading-snug max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
        >
          {t("logo.header-h1")}
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          className="text-center text-[12px] md:text-[18px] lg:text-[20px] font-inter font-normal text-gray-700 max-w-5xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          viewport={{ once: true }}
        >
          {t("logo.header-p")}
        </motion.p>
      </div>
    </section>
  );
};

export default Logo;
