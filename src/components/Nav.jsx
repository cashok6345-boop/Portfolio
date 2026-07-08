import profileImg from '../assets/profile.jpg'

export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="brand">
          <div className="brand-mark">
            <img src={profileImg} alt="Ashok Chippe" />
          </div>
          Ashok Chippe
        </div>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#journey">Journey</a>
          <a href="#skills">Skills</a>
          <a href="#about">Background</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="status-pill">
          <span className="dot"></span>Open to opportunities
        </div>
      </div>
    </nav>
  )
}
