import { useState } from "react";
import { Menu, X } from "lucide-react";

import Logo from "../assets/logo.jpg";
import {Link} from "react-router-dom";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="sticky top-4 z-50 flex h-15 w-[92%] sm:w-[80%] md:w-[65%] md:flex justify-between items-center border-2 border-slate-300 px-4 bg-gray-300 rounded-full shadow-xl">
            <section className="BrandName">
                    <span className="text-base sm:text-lg md:text-xl px-2 sm:px-3 font-bold text-slate-800">Magic Guards</span>
            
            </section>
            <section className="navbar-links">
                <div className="hidden md:flex gap-10 font-semibold text-slate-700  text-sm">
                    <ul className="flex gap-4 lg:gap-10 rounded-2xl px-4 py-2 hover:bg-slate-100 transition duration-300 ease-in-out">
                        <li className="hover:text-blue-500"><Link to="/">Home</Link></li>
                        <li className="hover:text-blue-500"><Link to="/about">About Us</Link></li>
                        <li className="hover:text-blue-500"><Link to="/services">Services</Link></li>
                        <li className="hover:text-blue-500"><Link to="/performances">Performances</Link></li>
                        <li className="hover:text-blue-500"><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>
                <div className="flex md:hidden items-center">
                    <button
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        className="p-2 rounded-full text-slate-800 hover:bg-slate-200 transition ease-in-out flex items-center justify-center"
                    >
                        {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </section>
            <section className="navbar-logo px-1 sm:px-3">
                    <img src={Logo} alt="Logo" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full ml-1 sm:ml-2" />
                
            </section>
            {menuOpen && (
                <div className="absolute top-16 left-0 right-0 md:hidden bg-gray-300 border-2 border-slate-300 rounded-3xl shadow-xl px-4 py-3">
                    <ul className="flex flex-col gap-2 font-semibold text-slate-700 text-sm">
                        <li className="hover:text-blue-500"><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
                        <li className="hover:text-blue-500"><Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link></li>
                        <li className="hover:text-blue-500"><Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link></li>
                        <li className="hover:text-blue-500"><Link to="/performances" onClick={() => setMenuOpen(false)}>Performances</Link></li>
                        <li className="hover:text-blue-500"><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
                    </ul>
                </div>
            )}
        </nav>
    )
        
}