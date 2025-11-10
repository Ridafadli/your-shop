import "./Navbar.css";
import { ShoppingCart } from "phosphor-react";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav>
            <div className="links">
                <Link to="/">Shop</Link>
                <Link to="/categories">Categories</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/cart">
                <ShoppingCart size={28} />
                </Link>
            </div>
        </nav>
    )
}