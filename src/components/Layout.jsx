import { NavLink, Outlet } from "react-router-dom";
import { siteData } from "../data/siteData";

function Layout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="nav-bar">
          <NavLink className="brand-lockup" to="/">
            <strong>{siteData.profile.name}</strong>
            <span>{siteData.profile.role}</span>
          </NavLink>
          <div className="nav-actions">
            <nav className="nav-links" aria-label="Primary navigation">
              {siteData.navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <NavLink className="button nav-cta" to="/contact">
              Hire me
            </NavLink>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-shell">
          <div>
            <strong>{siteData.profile.name}</strong>
            <p>{siteData.profile.shortBio}</p>
          </div>
          <div className="footer-links">
            <a href={`mailto:${siteData.profile.email}`}>{siteData.profile.email}</a>
            <a href={siteData.profile.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={siteData.profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
