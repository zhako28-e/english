import { NavLink } from "react-router-dom";
import { FaBrain, FaBookOpen, FaStar, FaChartLine, FaHome, FaGlobe } from "react-icons/fa";
import { useGame } from "../context/GameContext";
import "./Sidebar.css";

function Sidebar() {
  const year = new Date().getFullYear();
  const { t, lang, setLang } = useGame();

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'ru' : 'en');
  };

  return (
    <aside className="sidebar">
      <div className="logo">
        <h1>Eolingo</h1>
      </div>

      <nav className="nav-menu">
        <NavLink to="/" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          <FaHome className="nav-icon" />
          <span>{t('dashboard')}</span>
        </NavLink>

        <NavLink to="/vocabulary" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          <FaBrain className="nav-icon" />
          <span>{t('vocabulary')}</span>
        </NavLink>

        <NavLink to="/reading" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          <FaBookOpen className="nav-icon" />
          <span>{t('reading')}</span>
        </NavLink>

        <NavLink to="/notes" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          <FaStar className="nav-icon" />
          <span>{t('notes')}</span>
        </NavLink>

        <NavLink to="/progress" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
          <FaChartLine className="nav-icon" />
          <span>{t('progress')}</span>
        </NavLink>
      </nav>
      
      <div style={{ padding: "0 20px", marginBottom: "20px" }}>
        <button 
          onClick={toggleLanguage}
          className="lang-btn"
          style={{
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "white",
            padding: "10px",
            borderRadius: "12px",
            width: "100%",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            fontFamily: "var(--font-display)",
            fontSize: "1.1rem"
          }}
        >
          <FaGlobe />
          {lang === 'en' ? "English" : "Русский"}
        </button>
      </div>

      <div className="sidebar-footer">
        <p className="footer-brand">{t('footer_brand')}</p>
        <p className="footer-copy">© {year} {t('footer_rights')}</p>
        <div className="footer-links">
           <span style={{cursor: "pointer"}}>{t('about')}</span> • <span style={{cursor: "pointer"}}>{t('contact')}</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;