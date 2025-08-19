import { motion, useScroll, useTransform } from "framer-motion"
import { useState, useEffect } from "react"
import header from "../assets/header.jpg"
import { useTranslation } from "react-i18next";
import LanguageSwitcher from './LanguageSwitcher'
import logo from '../assets/asl mramor.jpg'
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const { t } = useTranslation();
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0.8])
  const [isMenuOpen, setIsMenuOpen] = useState(false) 
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  const heroVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: "easeOut",
        staggerChildren: 0.3,
      },
    },
  }

  const textVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <div className="relative min-h-screen">
      {/* Fixed Background Image */}
      <div
    className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
    style={{
      backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url(${header})`,
    }}
  />

      {/* Navigation */}
      <motion.nav
        variants={navVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            isScrolled
              ? "bg-gradient-to-r from-yellow-600 via-yellow-700 to-black/100 backdrop-blur-md py-2"
              : "bg-gradient-to-r from-yellow-600/30 via-black/40 to-black/50 py-4"
          }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-shrink-0"
            >
              <img
                src={logo}
                className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full object-cover border-2 border-yellow-600/50 shadow-lg"
                alt="ASL MRAMOR"
              />
            </motion.div>

            {/* Desktop Navigation */}
            <motion.div variants={itemVariants} className="hidden lg:block">
              <ul className="flex gap-8 xl:gap-10">
                  {[
                    { href: "#about", text: t("navbar.about") },
                    { href: "#stone", text: t("navbar.stone") },
                    { href: "#work", text: t("navbar.work") },
                    { href: "#service", text: t("navbar.service") },
                    { href: "#contact", text: t("navbar.contact") },
                  ].map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                  >
                    <motion.a
                      href={item.href}
                      className="text-white font-medium text-lg xl:text-xl relative group"
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.text}
                      <motion.span
                        className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-600 group-hover:w-full transition-all duration-300"
                        layoutId="underline"
                      />
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info - Desktop */}
            <motion.div variants={itemVariants} className="hidden lg:flex items-center gap-6">
              <LanguageSwitcher />
              <motion.a
                href="tel:+998974906464"
                className="text-yellow-600 font-semibold text-lg xl:text-xl hover:text-yellow-500 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                +998 97 490 64 64
              </motion.a>
              <motion.a
                href="https://t.me/sanjar6464"
                className="text-white font-semibold text-lg xl:text-xl hover:text-gray-300 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                info@sanjar6464
              </motion.a>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button variants={itemVariants} className="lg:hidden text-white p-2" whileTap={{ scale: 0.95 }} onClick={() => setIsMenuOpen(prev => !prev)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </motion.button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && ( 
          <motion.div
            className="lg:hidden mt-4 pb-4 border-t border-white/20"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ delay: 0.3 }}
          >
            <ul className="flex flex-col gap-4 mt-4">
              {[
                { href: "#about", text: "Biz Haqimizda" },
                { href: "#tosh", text: "Natural Tosh" },
                { href: "#xizmat", text: "Xizmatlar" },
                { href: "#ish", text: "Ishlar" },
                { href: "#contact", text: "Aloqa" },
              ].map((item, index) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-white font-medium text-lg block py-2 hover:text-yellow-600 transition-colors"
                  >
                    {item.text}
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* Mobile Contact */}
            <div className="flex flex-col gap-3 mt-6 pt-4 border-t border-white/20">
              <motion.a
                href="tel:+998974906464"
                className="text-yellow-600 font-semibold text-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                +998 97 490 64 64
              </motion.a>
              <motion.a
                href="https://t.me/sanjar6464"
                className="text-white font-semibold text-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
              >
                info@sanjar6464
              </motion.a>
            </div>
          </motion.div>
          )}
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.div
        className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8"
        style={{ y, opacity }}
      >
        <motion.div
          variants={heroVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-6xl mx-auto"
        >
          <motion.h1
            variants={textVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-6 lg:mb-8"
            style={{
              textShadow: "2px 2px 4px rgba(0,0,0,0.8)",
              background: "linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ASL MRAMOR
          </motion.h1>

          <motion.p
            variants={textVariants}
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-medium text-white/90 max-w-4xl mx-auto leading-relaxed"
            style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.8)" }}
          >
            {t("navbar.header")}
          </motion.p>

          {/* Decorative Elements */}
          <motion.div className="flex justify-center items-center mt-8 lg:mt-12 gap-4" variants={textVariants}>
            <motion.div
              className="w-16 sm:w-20 lg:w-24 h-0.5 bg-gradient-to-r from-transparent to-yellow-600"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            />
            <motion.div
              className="w-3 h-3 bg-yellow-600 rounded-full"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.8, duration: 0.5 }}
            />
            <motion.div
              className="w-16 sm:w-20 lg:w-24 h-0.5 bg-gradient-to-l from-transparent to-yellow-600"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            />
          </motion.div>

          {/* Call to Action */}
          <motion.div className="mt-12 lg:mt-16" variants={textVariants}>
            <motion.a
              href="#contact"
              className="inline-block bg-gradient-to-r from-yellow-600 to-yellow-500 text-white font-bold text-lg lg:text-xl px-8 lg:px-12 py-4 lg:py-5 rounded-full shadow-2xl"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(234, 179, 8, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {t("navbar.header-button")}
            </motion.a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <motion.div
            className="w-1 h-3 bg-white/70 rounded-full mt-2"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          />
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Navbar
