import React, { useState } from "react";
import Logo from "../assets/Logo.png";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const navbarRedes = [
        {
            id: 1,
            title: "Instagram",
            link: "https://www.instagram.com",
            icon: "bi bi-instagram",
        },
        {
            id: 2,
            title: "Twitter",
            link: "https://www.twitter.com",
            icon: "bi bi-twitter",
        },
        {
            id: 3,
            title: "YouTube",
            link: "https://www.youtube.com",
            icon: "bi bi-youtube",
        },
    ];

    const navbarLinks = [
        {
            id: 1,
            title: "Inicio",
            link: "#",
        },
        {
            id: 2,
            title: "Pokédex",
            link: "#pokedex",
        },
        {
            id: 3,
            title: "Gimnasios",
            link: "#gimnasios",
        },
        {
            id: 4,
            title: "Tienda",
            link: "#tienda",
        },
        {
            id: 5,
            title: "Contacto",
            link: "#contacto",
        },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full bg-blue-900 z-50 shadow-lg">
            <div className="flex justify-between items-center sm:px-12 sm:py-4 px-4 py-3">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <img src={Logo} alt="Pokémon Logo" className="w-[80px]" />
                    <span className="text-white font-bold text-xl hidden sm:block">Adventure</span>
                </div>

                {/* Botón hamburguesa */}
                <button
                    className="md:hidden text-white p-2 hover:bg-blue-800 rounded-lg"
                    onClick={toggleMenu}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>

                {/* Navegación desktop */}
                <div className="hidden md:block">
                    <ul className="flex space-x-6">
                        {navbarLinks.map((link) => (
                            <li key={link.id}>
                                <a
                                    href={link.link}
                                    className="text-white hover:text-blue-200 font-semibold"
                                >
                                    {link.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Redes sociales desktop */}
                <div className="hidden md:flex space-x-4">
                    {navbarRedes.map((link) => (
                        <a
                            key={link.id}
                            href={link.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-blue-200 text-xl"
                        >
                            <i className={link.icon}></i>
                        </a>
                    ))}
                </div>
            </div>

            {/* Menú móvil */}
            <div className={`md:hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-blue-800`}>
                <ul className="flex flex-col py-4">
                    {navbarLinks.map((link) => (
                        <li key={link.id}>
                            <a
                                href={link.link}
                                className="block px-6 py-3 text-white hover:bg-blue-700"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.title}
                            </a>
                        </li>
                    ))}
                </ul>
                
                <div className="flex justify-center space-x-6 pb-4 border-t border-blue-700 pt-4">
                    {navbarRedes.map((link) => (
                        <a
                            key={link.id}
                            href={link.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-blue-200 text-xl"
                            onClick={() => setIsOpen(false)}
                        >
                            <i className={link.icon}></i>
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;