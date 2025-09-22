// About page displaying our story + instagram
import InstagramEmbed from "../components/InstagramEmbed";
import { useLanguage } from "../components/LanguageContext";
import "../styles/About.css";

export default function About() {
  const { translate } = useLanguage();
  
  return (
    <div>
      <div className="about-header">
        <h2>{translate('aboutTitle')}</h2>
        <p>
          {translate('aboutSubtitle')}
        </p>
      </div>
      
      <div className="about-container">
        <div className="about-content">
          <div className="about-story">
            <h3>{translate('ourStoryTitle')}</h3>
            <p>
              {translate('ourStoryText')}
            </p>
            
            <h3>{translate('ourMissionTitle')}</h3>
            <p>
              {translate('ourMissionText')}
            </p>
            
            <p>
              {translate('aboutClosing')}
            </p>
          </div>
        </div>
        
        <div className="about-instagram">
          <InstagramEmbed />
        </div>
      </div>
    </div>
  );
}