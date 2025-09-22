// Menu file showcasing every product the bakery offers in english + spanish

import { useLanguage } from "../components/LanguageContext";


import "../styles/Menu.css";
import Chocolate from "../assets/menu/coco_flavor.webp";
import Vanilla from "../assets/menu/whitecoco_flavor.webp"
import Original from "../assets/menu/og_flavor.webp"
import Chocochip from "../assets/menu/cocochips.webp"



export default function Menu() {
  const { translate } = useLanguage();

  const item_menu = [
    {
      image: Original,
      title: "Original",
      desc: translate('ogFlavor')
    },
    {
      image: Chocolate,
      title: "Chocolate",
      desc: translate('cocoFlavor')
    },
    {
      image: Vanilla,
      title: "Vanilla",
      desc: translate('vanillaFlavor')
    },
    {
      image: Chocochip,
      title: "Choco-chip",
      desc: translate('chocochipFlavor')
    },
  ];

  return (
    <div>
      <h1 className="menu-title">Alfajores</h1>
      <div className="menu-container">
        {item_menu.map((item, index) => (
          <div key={index} className="menu-item">
            <img
              src={item.image}
              alt={item.title}
              className="menu-item-image"
            />
            <h3 className="menu-item-title">{item.title}</h3>
            <p className="menu-item-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
