// Contact Page containing all social media contact info + embedded Instagram

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faFacebook,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { useLanguage } from "../components/LanguageContext";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

import "../styles/Contact.css";
import InstagramEmbed from "../components/InstagramEmbed";

export default function Contact() {
  const { translate } = useLanguage();
  const SocialInfo = [
    {
      icon: faInstagram,
      handle: "@miskidelights",
    },
    {
      icon: faEnvelope,
      handle: "miskidelights@gmail.com",
    },
    {
      icon: faFacebook,
      handle: "Misk'i Delights",
    },
    {
      icon: faWhatsapp,
      handle: "+1 (919)539 - 9002",
    },
  ];
  return (
    <div>
      <div className="contact-header">
        <h2>{translate('contactTitle')}</h2>
        <p>
          {translate('contactDescription')}
        </p>
      </div>
      <div className="contact-container">
        <div className="contact-info-container">
          {SocialInfo.map((social) => {
            return (
              <div className="contact-info">
                <span className="social-icon">
                  <FontAwesomeIcon icon={social.icon} />
                </span>
                <h3 className="social-username">{social.handle}</h3>
              </div>
            );
          })}
        </div>
        <div className="insta-container">
          <InstagramEmbed />
        </div>
      </div>
    </div>
  );
}
