import Logo from "../assets/logo.jpg";
import {Link} from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="sticky top-4 z-50 hidden h-15 w-[65%] md:flex justify-between items-center border-2 border-slate-300 px-4 bg-gray-300 rounded-full shadow-xl">
            <section className="BrandName">
                    <span className="text-xl px-3 font-bold text-slate-700">Magic Guards</span>
            
            </section>
            <section className="navbar-links">
                <div className="hidden md:flex gap-10 font-semibold text-slate-700  text-sm">
                    <ul className="flex gap-10 rounded-2xl px-4 py-2 hover:bg-slate-100 transition duration-300 ease-in-out">
                        <li className="hover:text-blue-500"><Link to="/">Home</Link></li>
                        <li className="hover:text-blue-500"><Link to="/about">About Us</Link></li>
                        <li className="hover:text-blue-500"><Link to="/services">Services</Link></li>
                        <li className="hover:text-blue-500"><Link to="/performances">Performances</Link></li>
                        <li className="hover:text-blue-500"><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>
                
            </section>
            <section className="navbar-logo px-3">
                    <img src={Logo} alt="Logo" className="w-10 h-10 rounded-full ml-2" />
                
            </section>
        </nav>
    )
        
}