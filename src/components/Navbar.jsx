
import { useState } from "react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const searchRecipe = () => {
        document.getElementById("recipes")?.scrollIntoView({
            behavior: "smooth"
        });
        setMenuOpen(false);
    };

    return (
        <header className="header">
            <nav className="nav">

                <div className="logo">
                    <i className="fa-solid fa-utensils"></i>
                    <span>Foodie</span>
                </div>

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ☰
                </button>

                <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
                    <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
                    <li><a href="#recipes" onClick={() => setMenuOpen(false)}>Recipes</a></li>
                    <li><a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a></li>
                    <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
                    <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
                </ul>

                <button className="search-recipe" onClick={searchRecipe}>
                    <i className="fas fa-search"></i>
                    Search Recipe
                </button>

            </nav>
        </header>
    );
}

export default Navbar;
