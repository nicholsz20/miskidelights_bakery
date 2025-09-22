import { createContext, useContext, useState } from "react";

// Translation dictionary
const translations = {
  en: {
    contactTitle: "Contact Us",
    contactDescription:
      "We'd love to hear from you! Reach out with any questions or to place an order.",
    toggleLanguage: "Español",
    currentLanguage: "English",
    menu: "Menu",
    contact: "Contact",
    about: "About",
    aboutTitle: "About Misk'i Delights",
    aboutSubtitle:
      "Bringing authentic Peruvian flavors and traditional recipes to life with love and passion.",
    ourStoryTitle: "Our Story",
    ourStoryText:
      'Misk’i Delights was born from my love for baking and my passion for sharing the authentic flavors of Perú. Growing up, I cherished the traditional homemade desserts that connected me to my heritage. Inspired by those memories, I wanted to bring the taste of Perú to my community. Misk’i means “sweet” in Quechua, the ancient language of the Inca. Each treat is crafted with love to share a little sweetness from Perú with you.',
    ourMissionTitle: "Our Mission",
    ourMissionText:
      "At Misk’i Delights, we believe food is more than something you eat—it’s a way to share culture, honor traditions, and create sweet memories together. Our mission is to bring the authentic flavors of Peruvian desserts to your table, made with the same care and quality that makes them so special.",
    aboutClosing:
      "Whether it’s for a celebration or just because you’re craving something sweet, we’re here to add a little taste of Perú to your day.",
    ogFlavor: "A vanilla alfajor with manjar blanco",
    cocoFlavor: "A chocolate alfajor with chocolate fudge",
    vanillaFlavor:
      "At original alfajor with manjar blanco and dipped in white chocolate",
    chocochipFlavor: "A vanilla and chocolate chip alfaion with manjar blanco",
  },
  es: {
    contactTitle: "Contáctanos",
    contactDescription:
      "¡Nos encantaría saber de ti! Comunícate con nosotros si tienes preguntas o para realizar un pedido.",
    toggleLanguage: "English",
    currentLanguage: "Español",
    menu: "Menú",
    contact: "Contacto",
    about: "Acerca de",
    aboutTitle: "Acerca de Misk'i Delights",
    aboutSubtitle:
      "Llevando sabores peruanos auténticos y recetas tradicionales a la vida con amor y pasión.",
    ourStoryTitle: "Nuestra Historia",
    ourStoryText:
      'Misk\'i Delights nació de un profundo amor por las tradiciones culinarias peruanas y el deseo de compartir los sabores auténticos del Perú con nuestra comunidad. "Misk\'i" significa "dulce" en quechua, el idioma ancestral de los incas, y captura perfectamente la esencia de lo que hacemos.',
    ourMissionTitle: "Nuestra Misión",
    ourMissionText:
      "En Misk'i Delights, creemos que la comida es más que algo que comes—es una manera de compartir cultura, honrar tradiciones y crear dulces recuerdos juntos. Nuestra misión es llevar los auténticos sabores de los postres peruanos a tu mesa, hechos con el mismo cuidado y calidad que los hace tan especiales.",
    aboutClosing:
    "Ya sea para una celebración o simplemente porque se te antoja algo dulce, estamos aquí para añadir un pequeño sabor del Perú a tu día.",
    ogFlavor: "Alfajor de vainilla con manjar blanco",
    cocoFlavor: "Alfajor de chocolate con fudge",
    vanillaFlavor:
      "Alfajor de vainilla con manjar blanco y bañado en chocolate blanco",
    chocochipFlavor: "Alfajor de vainilla y chocolate-chips con manjar blanco",
  },
};

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState("en");

  const toggleLanguage = () => {
    setCurrentLanguage((prev) => (prev === "en" ? "es" : "en"));
  };

  const translate = (key) => {
    return translations[currentLanguage][key] || key;
  };

  const value = {
    currentLanguage,
    toggleLanguage,
    translate,
    isSpanish: currentLanguage === "es",
    isEnglish: currentLanguage === "en",
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
