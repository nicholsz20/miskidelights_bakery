import HeaderImg from '../assets/header/miski_delights_header.webp'
import '../styles/Header.css'
import { useLanguage } from '../components/LanguageContext';

const CustomLanguageToggle = () => {
  //used to keep track of the language
  const { toggleLanguage, currentLanguage } = useLanguage();
  
  return (
    // Button containing the spanish vs english translation 
    <button 
      onClick={toggleLanguage}
      className="language-toggle"
      aria-label={`Switch to ${currentLanguage === 'en' ? 'Spanish' : 'English'}`}
    >
      <span role="img" aria-label={currentLanguage === 'en' ? 'Spanish flag' : 'US flag'}>
        {currentLanguage === 'en' ? '🇪🇸' : '🇺🇸'}
      </span>
      {currentLanguage === 'en' ? 'ES' : 'EN'}
    </button>
  );
};

// function used for the header containing the translation button & Miski Delights image
export default function Header() {
  return (
    <header>
      <CustomLanguageToggle />
      <img src={HeaderImg} alt="Miski Delights" id="header-img"/>
    </header>
  )
}