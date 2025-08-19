import { useState } from "react";
import { IoLogoWhatsapp } from "react-icons/io";
import { BsTelegram } from "react-icons/bs";
import { HiOutlineMenuAlt4 } from "react-icons/hi";
import { TfiAngleRight } from "react-icons/tfi";
import { FaFacebookF } from "react-icons/fa";
import { FiInstagram } from "react-icons/fi";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import uzImg from "/src/assets/Uzbekiston.png";
import ruImg from "/src/assets/Russian.svg";
import { useTranslation } from "react-i18next";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { i18n } = useTranslation();
  const [lang, setLang] = useState("ru");
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLang(lng);
  };
  const {t} = useTranslation()
  return (
    <div className="relative w-full h-screen overflow-hidden text-white my-2">
      <img
        src="/src/assets/911ba9194d9aab1be799b6c5f2de2d3bd6e55b2b.png"
        className="absolute inset-0 w-[1500px] h-[750px] mx-auto object-cover rounded-[16px]"
        alt="background"
      />
      <div className="absolute inset-0 z-10 rounded-[16px]" />
      <div className="relative z-20 py-8 flex justify-between items-center container mx-auto">
        <img src="/src/assets/Logo.svg" alt="logo" className="h-[40px]" />

        <div className="flex items-center gap-4">
          <div className="text-sm hidden md:block">
            <div className="flex items-center gap-2">
              <span className="w-[6px] h-[6px] bg-green-400 rounded-full mx-auto" />
              <p>{t("navbar.ish")}</p>
            </div>
            <p className="text-lg font-bold">+99890-823-22-32</p>
          </div>
          <div className="relative hidden md:block">
  <button
    onClick={() => {
      const newLang = lang === "ru" ? "uz" : "ru";
      changeLanguage(newLang);
    }}
    className="w-[40px] h-[40px] p-2 rounded-md overflow-hidden bg-white/20"
  >
    <img
      src={lang === "uz" ? uzImg : ruImg}
      alt="lang"
      className="w-full h-full object-cover"
    />
  </button>
</div>



          <IoLogoWhatsapp className="text-[25px] w-[40px] h-[40px] p-2 rounded-md overflow-hidden bg-white/20" />
          <BsTelegram className="text-[23px] w-[40px] h-[40px] p-2 rounded-md overflow-hidden bg-white/20" />

          <button
            onClick={() => setMenuOpen(true)}
            className="bg-white text-black px-4 py-2 rounded flex items-center gap-1"
          >
            {t("navbar.menyu")} <HiOutlineMenuAlt4 className="text-xl" />
          </button>
        </div>
      </div>

      <div className="relative z-20 mt-20 container mx-auto">
        <motion.h1
          className="text-3xl font-bold leading-tight max-w-[600px]"
        >
          {t("navbar.navbar-h1")}
        </motion.h1>
        <motion.p
          className="mt-6 text-lg max-w-[600px]"
        >
          {t("navbar.navbar-p")}
        </motion.p>

        <motion.div
          whileHover={{ y: 10 }}
          className="mt-8 flex w-full sm:w-[320px] h-[64px] bg-white text-black rounded-[8px] overflow-hidden"
        >
          <motion.button className="flex-1 px-4 text-lg font-medium">
            {t("navbar.navbar-button")}
          </motion.button>
          <div className="bg-[#F07C00] px-4 flex items-center justify-center h-[50px] my-2 rounded-[8px] mx-[4px]">
            <TfiAngleRight className="text-white text-[23px]" />
          </div>
        </motion.div>
      </div>
      <AnimatePresence>
      {menuOpen && (

<motion.div
 initial={{ x: "100%" }}
 animate={{ x: 0 }}
 exit={{ x: "100%" }}
 transition={{
   type: "spring",
   stiffness: 50, // kamaytirildi
   damping: 18     // silliq qilish uchun
 }}
 className="fixed top-0 right-0 w-full sm:w-[60%] md:w-[33%] h-full bg-white text-black z-50 shadow-2xl p-6"
>
  <div className="flex justify-end items-center mb-6">
    <button onClick={() => setMenuOpen(false) }className="gap-2">{t("navbar.menu-close")}</button>
  </div>
  <ul className="space-y-4 text-[36px] font-[700] w-[30vw] text-right">
    <li>
      <NavLink
        to="/"
        onClick={() => setMenuOpen(true)}
        className={({ isActive }) => isActive ? "text-[#F07C00]" : "text-black"}
      >{t("navbar.menu-home")}</NavLink>
    </li>
    <li>
      <NavLink
        to="/about"
        onClick={() => setMenuOpen(true)}
        className={({ isActive }) => isActive ? "text-[#F07C00]" : "text-black"}
      >{t("navbar.menu-about")}</NavLink>
    </li>
    <li>
      <NavLink
        to="/work"
        onClick={() => setMenuOpen(true)}
        className={({ isActive }) => isActive ? "text-[#F07C00]" : "text-black"}
      >{t("navbar.menu-work")}</NavLink>
    </li>
    <li>
      <NavLink
        to="/news"
        onClick={() => setMenuOpen(true)}
        className={({ isActive }) => isActive ? "text-[#F07C00]" : "text-black"}
      >{t("navbar.menu-news")}</NavLink>
    </li>
    <li>
      <NavLink
        to="/contact"
        onClick={() => setMenuOpen(true)}
        className={({ isActive }) => isActive ? "text-[#F07C00]" : "text-black"}
      >{t("navbar.menu-contacts")}</NavLink>
    </li>
  </ul>

  <div className="mt-30 text-sm text-right w-[30vw]">
    <div className="flex items-center gap-2 justify-end w-full">
      <span className="w-[6px] h-[6px] bg-green-400 rounded-full"></span>
      <p className="text-[18px]">{t("navbar.ish")}</p>
    </div>
    <p className="text-[24px] mt-2 hover:text-[#F07C00] cursor-pointer">+99890-823-22-32</p>
    <p className="text-[24px] mt-2 hover:text-[#F07C00] cursor-pointer">+99899-536-57-47</p>
    <div className="flex gap-4 text-[22px] py-8 justify-end">
      <IoLogoWhatsapp className="bg-gray-300 w-[40px] h-[40px] p-2 rounded-[8px] hover:bg-[#F07C00] hover:text-white during-10000" />
      <BsTelegram className="bg-gray-300 w-[40px] h-[40px] p-2 rounded-[8px] hover:bg-[#F07C00] hover:text-white during-10000" />
      <FaFacebookF className="bg-gray-300 w-[40px] h-[40px] p-2 rounded-[8px] hover:bg-[#F07C00] hover:text-white during-10000" />
      <FiInstagram className="bg-gray-300 w-[40px] h-[40px] p-2 rounded-[8px] hover:bg-[#F07C00] hover:text-white during-10000" />
    </div>
  </div>
</motion.div>
)}
      </AnimatePresence>

    </div>
  );
};

export default Navbar;
