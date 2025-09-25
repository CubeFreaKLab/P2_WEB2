import React from "react";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { icon: "bi bi-instagram", href: "#", label: "Instagram" },
        { icon: "bi bi-twitter", href: "#", label: "Twitter" },
        { icon: "bi bi-youtube", href: "#", label: "YouTube" },
        { icon: "bi bi-discord", href: "#", label: "Discord" }
    ];

    const quickLinks = [
        { title: "Inicio", href: "#" },
        { title: "Pokédex", href: "#pokedex" },
        { title: "Gimnasios", href: "#gimnasios" },
        { title: "Tienda", href: "#tienda" }
    ];

    const supportLinks = [
        { title: "Ayuda", href: "#" },
        { title: "Contacto", href: "#contacto" },
        { title: "Reportar Bug", href: "#" },
        { title: "Términos", href: "#" }
    ];

    return (
        <footer className="bg-gradient-to-r from-gray-900 to-black text-white py-16">
            <div className="max-w-7xl mx-auto px-4">
                {/* Contenido principal del footer */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Logo y descripción */}
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-2xl font-bold text-blue-300 mb-4">
                            Pokémon Adventure
                        </h3>
                        <p className="text-gray-300 mb-6 max-w-md">
                            La aventura Pokémon definitiva te espera. Captura, entrena y 
                            combate con más de 150 Pokémon en un mundo completamente nuevo.
                        </p>
                        <div className="flex space-x-4">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    aria-label={social.label}
                                    className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 text-white"
                                >
                                    <i className={social.icon}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Enlaces rápidos */}
                    <div>
                        <h4 className="text-lg font-semibold text-blue-300 mb-4">
                            Enlaces Rápidos
                        </h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        className="text-gray-300 hover:text-blue-300"
                                    >
                                        {link.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Soporte */}
                    <div>
                        <h4 className="text-lg font-semibold text-blue-300 mb-4">
                            Soporte
                        </h4>
                        <ul className="space-y-2">
                            {supportLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        className="text-gray-300 hover:text-blue-300"
                                    >
                                        {link.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Newsletter */}
                <div className="bg-blue-600 bg-opacity-20 rounded-lg p-6 mb-8">
                    <div className="text-center">
                        <h4 className="text-xl font-bold text-white mb-2">
                            ¡Mantente al día!
                        </h4>
                        <p className="text-gray-200 mb-4">
                            Recibe noticias sobre nuevos Pokémon, eventos y actualizaciones.
                        </p>
                        <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-3">
                            <input
                                type="email"
                                placeholder="tu@email.com"
                                className="flex-1 px-4 py-2 rounded bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30"
                            />
                            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded">
                                Suscribirse
                            </button>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-700 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="text-gray-400 text-sm">
                            © {currentYear} Pokémon Adventure. Todos los derechos reservados.
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;