import { CloudSun } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <CloudSun size={32} />
        <h2>WeatherNow</h2>
      </div>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">About</a>
      </div>

    </nav>
  );
}

export default Navbar;