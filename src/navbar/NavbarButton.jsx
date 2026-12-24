import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import "./Navbar.css";

function NavbarButton({ pageTitle, link, scrollTo }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (e) => {
    if (!scrollTo) return; // Normal route navigation

    e.preventDefault();

    const scroll = () => {
      const element = document.getElementById(scrollTo);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    };

    if (location.pathname !== link) {
      navigate(link);
      // Wait briefly for the target page to render before scrolling
      setTimeout(scroll, 100);
    } else {
      scroll();
    }
  };

  return (
    <li>
      <div className="navbarContainerDiv">
        <NavLink to={link} onClick={handleClick}>
          {({ isActive }) => {
            // Avoid keeping "Projects" highlighted as active if it's just a scroll link on "/"
            const active = isActive && !scrollTo;
            return (
              <>
                <p className={"navbarButtonText " + (active ? "activePage" : "")}>
                  {pageTitle}
                </p>
                <div className={active ? "activeUnderlineDiv" : "underlineDiv"}></div>
              </>
            );
          }}
        </NavLink>
      </div>
    </li>
  );
}

export default NavbarButton;
