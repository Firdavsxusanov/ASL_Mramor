import { useTranslation } from "react-i18next"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Autoplay } from "swiper/modules" // 🔥 Autoplay qo'shildi
import "swiper/css"
import "swiper/css/navigation"

import travertin2 from "../assets/travertin-2.jpg"
import travertin4 from "../assets/travertin-4.jpg"
import travertin3 from "../assets/travertin-3.jpg"

import zinalar1 from "../assets/zinalar-1.jpg"
import zinalar3 from "../assets/zinalar-3.jpg"

import fantan from "../assets/fantan-4.jpg"
const Rabota = () => {  
  const { t } = useTranslation()
  const images = [
    travertin2,
    travertin3,
    travertin4,
    zinalar1,
    zinalar3,
    fantan,
  ]

  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const openModal = (index) => {
    setActiveIndex(index)
    setIsOpen(true)
  }

  const closeModal = () => setIsOpen(false)

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 md:px-8 py-10 relative" id="work">
        <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{t("workTitle")}</h1>
        <p className="text-gray-600 text-lg md:text-xl">{t("workDesc")}</p> 
        </div>
      {/* Main Gallery Swiper */}
      <div className="relative group">
        <Swiper
          modules={[Navigation, Autoplay]} // 🔥 Autoplay modulini uladik
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
          autoplay={{
            delay: 3000, // 3 sekundda slayd almashadi
            disableOnInteraction: false, // user click qilganda ham autoplay davom etadi
          }}
          loop={true}
          spaceBetween={20}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="rounded-2xl shadow-lg gallery-swiper"
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <motion.img
                src={src}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-[250px] sm:h-[320px] md:h-[380px] lg:h-[420px] object-cover rounded-xl cursor-pointer transition-all duration-300 hover:shadow-xl"
                whileHover={{ scale: 1.02 }}
                onClick={() => openModal(index)}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Arrows for Main Gallery */}
        <button className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button className="custom-next absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110">
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full h-full flex items-center justify-center px-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-6 right-6 text-white hover:text-gray-300 text-4xl font-light z-50 transition-all duration-200 hover:scale-110"
              >
                ×
              </button>

              {/* Modal Swiper Container */}
              <div className="relative w-full h-full max-w-7xl group">
                <Swiper
                  modules={[Navigation]}
                  navigation={{
                    prevEl: ".modal-prev",
                    nextEl: ".modal-next",
                  }}
                  loop={true}
                  initialSlide={activeIndex}
                  className="w-full h-full modal-swiper"
                >
                  {images.map((src, index) => (
                    <SwiperSlide key={index} className="flex items-center justify-center">
                      <motion.img
                        src={src}
                        alt={`Fullscreen image ${index + 1}`}
                        className="w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Custom Navigation Arrows for Modal */}
                <button className="modal-prev absolute left-6 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 rounded-full p-4 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button className="modal-next absolute right-6 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 rounded-full p-4 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Image Counter */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm">
                  {activeIndex + 1} / {images.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Rabota />
    </main>
  )
}
