import { useState } from "react";
import StoneCategory from "./StoneCategory.jsx";
import ImageModal from "./ImageModal";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";

const Stone = () => {
  const { t } = useTranslation();

  const data = [
    {
      id: "mramor",
      title: t("stone.stone-1"),
      images: [
        "https://optim.tildacdn.com/tild3438-3464-4639-b862-613763333565/-/format/webp/_mpa_mramor.jpg.webp",
        "https://optim.tildacdn.com/tild3261-3562-4133-a361-663930336361/-/format/webp/m1_1.jpg.webp",
        "https://optim.tildacdn.com/tild3833-3266-4430-b339-363831316633/-/format/webp/m_3_1.jpg.webp",
        "https://optim.tildacdn.com/tild6430-6162-4332-a565-333532323562/-/format/webp/m_4111.jpg.webp"
      ]
    },
    {
      id: "granit",
      title: t("stone.stone-2"),
      images: [
        "https://optim.tildacdn.com/tild6231-3863-4332-b463-356138653131/-/format/webp/g1_.jpg.webp",
        "https://optim.tildacdn.com/tild3739-3666-4632-b263-366130366463/-/format/webp/_mpa_granit.jpg.webp",
        "https://optim.tildacdn.com/tild3166-3937-4864-a236-313662376162/-/format/webp/g3_.jpg.webp",
        "https://optim.tildacdn.com/tild6561-3830-4832-b961-353633386235/-/format/webp/g4_.jpg.webp"
      ]
    },
    {
      id: "travertin",
      title: t("stone.stone-3"),
      images: [
        "https://optim.tildacdn.com/tild3831-3130-4134-b262-666562383264/-/format/webp/t2_1.jpg.webp",
        "https://optim.tildacdn.com/tild6135-3465-4033-b836-323865383431/-/format/webp/t4_1.jpg.webp",
        "https://optim.tildacdn.com/tild3261-6131-4438-b362-393564663530/-/format/webp/_mpa_tra.jpg.webp",
        "https://optim.tildacdn.com/tild6565-3537-4037-a235-336130353036/-/format/webp/t1_1.jpg.webp"
      ]
    },
    {
      id: "oniks",
      title: t("stone.stone-4"),
      images: [
        "https://optim.tildacdn.com/tild3339-3339-4236-a435-636462386336/-/format/webp/_mra_onyx.jpg.webp",
        "https://optim.tildacdn.com/tild6538-6535-4630-b433-396265396238/-/format/webp/o1_1.jpg.webp",
        "https://optim.tildacdn.com/tild3361-3430-4764-b766-623837396432/-/format/webp/o3_1.jpg.webp",
        "https://optim.tildacdn.com/tild3065-6432-4633-a265-393963393530/-/format/webp/o2_1.jpg.webp"
      ]
    }
  ];

  const [activeId, setActiveId] = useState(null);
  const [modalImage, setModalImage] = useState(null);

  return (
    <div id="stone" className="bg-black py-10 px-4">
      <div className="text-center max-w-[800px] mx-auto">
        <h1 className="text-white text-2xl md:text-4xl font-semibold py-6">
          {t("stone.stone-h1")}
        </h1>
        <p className="text-gray-400">
          {t("stone.stone-p")}
        </p>
      </div>

      <ul className="max-w-[800px] mx-auto mt-8 space-y-4">
        <AnimatePresence>
          {data.map((cat) => (
            <motion.li
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <StoneCategory
                {...cat}
                isActive={activeId === cat.id}
                onClick={() => setActiveId(activeId === cat.id ? null : cat.id)}
                onImageClick={(src) => setModalImage(src)}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {modalImage && (
        <ImageModal src={modalImage} onClose={() => setModalImage(null)} />
      )}
    </div>
  );
};

export default Stone;
