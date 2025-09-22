// Nav Menu providing navigation to other pages

import { useLocation, Link } from 'react-router-dom';
import { useLanguage } from './LanguageContext';
import '../styles/NavMenu.css'

export default function NavMenu() {
  const location = useLocation();
  const { translate } = useLanguage();

  return (
    <div id="nav-menu">
      <Link 
        to="/menu" 
        className={`link ${location.pathname === '/menu' ? 'active' : ''}`}
      >
        <h1>{translate('menu')}</h1>
      </Link>
      
      <Link 
        to="/contact" 
        className={`link ${location.pathname === '/contact' ? 'active' : ''}`}
      >
        <h1>{translate('contact')}</h1>
      </Link>
      
      <Link 
        to="/about" 
        className={`link ${location.pathname === '/about' ? 'active' : ''}`}
      >
        <h1>{translate('about')}</h1>
      </Link>
    </div>
  );
}