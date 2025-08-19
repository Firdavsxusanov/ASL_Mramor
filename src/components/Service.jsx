import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import stolechnica from "../assets/stoleshnica5.jpg";
import oyna1 from "../assets/oyna1.jpg";
import lestnisa from "/src/assets/lestnisa.jpg"
import kamini from "/src/assets/kamini.jpg"
import fasad from "/src/assets/fasad.jpg"
import bathroom from "/src/assets/vana.jpg"
const Service = () => {
  const { t } = useTranslation();

  const services = [
    {
      title: t("service.items.stone.title"),
      text: t("service.items.stone.text"),
      img: stolechnica,
      reverse: false,
    },
    {
      title: t("service.items.window.title"),
      text: t("service.items.window.text"),
      img: oyna1,
      reverse: true,
    },
    {
      title: t("service.items.stairs.title"),
      text: t("service.items.stairs.text"),
      img: lestnisa,
      reverse: false,
    },
    {
      title: t("service.items.fireplace.title"),
      text: t("service.items.fireplace.text"),
      img: kamini,
      reverse: true,
    },
    {
      title: t("service.items.facade.title"),
      text: t("service.items.facade.text"),
      img: fasad,
      reverse: false,
    },
    {
      title: t("service.items.bathroom.title"),
      text: t("service.items.bathroom.text"),
      img: bathroom,
      reverse: true,
    },
  ];

  return (
    <div id="service" className="container mx-auto px-4 md:px-8 lg:px-12 w-full my-16">
      <div className="text-center max-w-[600px] mx-auto mb-12">
        <h1 className="font-semibold text-[28px] sm:text-[36px] md:text-[48px] font-manrope text-[#1A1A18]">
          {t("service.title")}
        </h1>
        <p className="text-[#1A1A18] font-normal font-manrope text-[16px] sm:text-[18px] mt-4">
          {t("service.desc")}
        </p>
      </div>

      <div className="space-y-16">
        {services.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
            className={`flex flex-col ${
              item.reverse ? "md:flex-row-reverse" : "md:flex-row"
            } items-center gap-6 md:gap-12 lg:gap-20`}
          >
            <div className="w-full md:w-1/2">
              <img
                src={item.img}
                alt={item.title}
                className="w-full rounded-xl shadow-md object-cover"
              />
            </div>
            <div className="w-full md:w-1/2 max-w-[500px]">
              <h2 className="text-[24px] sm:text-[28px] md:text-[30px] font-semibold font-inter text-[#1A1A18] mb-4">
                {item.title}
              </h2>
              <p className="text-[#1A1A18] font-normal font-manrope text-[16px] sm:text-[18px]">
                {item.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Service;
