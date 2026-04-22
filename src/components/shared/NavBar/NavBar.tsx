import { useState } from "react"
import { NavLink } from "react-router-dom"
import "./NavBar.css"

const navLinks = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Academics", path: "/academics" },
    { label: "Admissions", path: "/admissions" },
    { label: "Student Life", path: "/student-life" },
    { label: "Contact", path: "/contact" },
]

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav className="navbar nav-margin">
            
            {/* Logo */}
            <div className="navbar__logo">
                <img src="/assets/icons/logo.svg" alt="Little Learners Logo" />
                <span className="navbar__logo-text">Little Learners</span>
            </div>

            <ul className="navbar__links">
                {navLinks.map((link) => (
                    <li key={link.path}>
                        <NavLink
                            to={link.path}
                            className={({ isActive }) =>
                                isActive ? "navbar__link navbar__link--active" : "navbar__link"
                            }
                        >
                            {link.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
            
            <button
                className="navbar__burger"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle Menu"
            >
                <img src="/public/assets/icons/toggle.svg" alt="menu" />
            </button>
            
            {/* Mobile Menu */}
            {menuOpen && (
                <ul className="navbar__mobile-menu">
                    {navLinks.map((link) => (
                        <li key={link.path}>
                            <NavLink
                                to={link.path}
                                className={({ isActive }) =>
                                    isActive ? "navbar__link navbar__link--active" : "navbar__link"
                                }
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            )}

        </nav>
    )
}

export default Navbar