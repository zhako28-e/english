import { Link } from "react-router-dom";

function Card({ title, text, link, icon, color }) {
  return (
    <Link to={link} style={{ textDecoration: "none" }}>
      <div className="card" style={{ borderTop: `4px solid ${color}` }}>
        <div className="card-icon" style={{ backgroundColor: `${color}20`, color: color }}>
          {icon}
        </div>
        <div className="card-content">
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
      </div>
    </Link>
  );
}

export default Card;