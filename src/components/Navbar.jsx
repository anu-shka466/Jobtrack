import { Search, Bell, Menu } from 'lucide-react'

function Navbar({ pageTitle, onMenuClick }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="navbar-menu-btn"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={22} />
        </button>
        <h1 className="navbar-title">{pageTitle}</h1>
      </div>

      <div className="navbar-right">
        <button className="navbar-icon-btn" aria-label="Search">
          <Search size={19} />
        </button>
        <button className="navbar-icon-btn" aria-label="Notifications">
          <Bell size={19} />
          <span className="navbar-notification-dot" />
        </button>
        <div className="navbar-user">
          <div className="navbar-avatar">A</div>
          <span className="navbar-username">Anushka</span>
        </div>
      </div>
    </header>
  )
}

export default Navbar
