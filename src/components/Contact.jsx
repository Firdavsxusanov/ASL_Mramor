"use client"

import { motion } from "framer-motion"
import { Phone, Instagram, Send, Facebook, MapPin, Clock } from "lucide-react"
import { useTranslation } from "react-i18next"

const Contact = () => {
  const { t } = useTranslation()

  return (
    <section className="w-full max-w-7xl mx-auto px-4 md:px-8 py-16 bg-gradient-to-br from-gray-50 to-white" id="contact">
      <motion.div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            {t("contact.title")}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t("contact.subtitle")}
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Phone */}
          <a href="tel:+998974906464" className="block">
            <div className="bg-white rounded-2xl p-6 shadow-lg border hover:shadow-xl transition-all">
              <div className="inline-flex p-3 rounded-xl bg-green-50 mb-4">
                <Phone className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                {t("contact.phone")}
              </h3>
              <p className="text-green-600 font-medium">+998 97 490 64 64</p>
            </div>
          </a>

          {/* Instagram */}
          <a href="https://instagram.com/asl_mramor" target="_blank" rel="noopener noreferrer" className="block">
            <div className="bg-white rounded-2xl p-6 shadow-lg border hover:shadow-xl transition-all">
              <div className="inline-flex p-3 rounded-xl bg-pink-50 mb-4">
                <Instagram className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                {t("contact.instagram")}
              </h3>
              <p className="text-pink-600 font-medium">@asl_mramor</p>
            </div>
          </a>

          {/* Telegram */}
          <a href="https://t.me/mramor_marmar_balyasina_granit" target="_blank" rel="noopener noreferrer" className="block">
            <div className="bg-white rounded-2xl p-6 shadow-lg border hover:shadow-xl transition-all">
              <div className="inline-flex p-3 rounded-xl bg-blue-50 mb-4">
                <Send className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                {t("contact.telegram")}
              </h3>
              <p className="text-blue-600 font-medium">@mramor_marmar_balyasina_granit</p>
            </div>
          </a>

          {/* Facebook */}
          <a href="https://facebook.com/aslmramor" target="_blank" rel="noopener noreferrer" className="block">
            <div className="bg-white rounded-2xl p-6 shadow-lg border hover:shadow-xl transition-all">
              <div className="inline-flex p-3 rounded-xl bg-blue-50 mb-4">
                <Facebook className="w-6 h-6 text-blue-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                {t("contact.facebook")}
              </h3>
              <p className="text-blue-700 font-medium">ASL Mramor</p>
            </div>
          </a>
        </div>

        {/* Address + Working hours */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg border">
            <h3 className="text-xl font-semibold mb-2">
              {t("contact.addressTitle")}
            </h3>
            <p className="text-gray-600 whitespace-pre-line">
              {t("contact.address")}
            </p>
            <a
              href="https://yandex.uz/maps/-/CHx4vO6n"
              target="_blank"
              className="inline-flex items-center mt-4 px-4 py-2 bg-red-600 text-white rounded-lg"
            >
              <MapPin className="w-4 h-4 mr-2" />
              {t("contact.viewMap")}
            </a>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border">
            <h3 className="text-xl font-semibold mb-2">
              {t("contact.workTime")}
            </h3>
            <div className="space-y-2 text-gray-600">
              <div className="flex justify-between">
                <span>{t("contact.monFri")}</span>
                <span className="font-medium">8:00 - 19:00</span>
              </div>
              <div className="flex justify-between">
                <span>{t("contact.sat")}</span>
                <span className="font-medium">8:00 - 18:00</span>
              </div>
              <div className="flex justify-between">
                <span>{t("contact.sun")}</span>
                <span className="font-medium text-green-600">
                  {t("contact.rest")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">{t("contact.ctaTitle")}</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            {t("contact.ctaText")}
          </p>
          <a
            href="tel:+998974906464"
            className="inline-flex items-center px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold"
          >
            <Phone className="w-5 h-5 mr-2" />
            {t("contact.ctaBtn")}
          </a>
        </div>
      </motion.div>
    </section>
  )
}

export default Contact
