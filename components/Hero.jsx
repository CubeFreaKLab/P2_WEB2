import React from "react";
import Personaje from "../assets/Personaje.png";
import Logo from "../assets/Logo.png";

const Hero = () => {
    return (
        <section className="flex justify-center mt-36 md:mt-20">
            <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Descripción */}
                <div className="p-10 sm:p-10 md:p-15 lg:p-30 xl:p-36">
                    <img
                        src={Logo}
                        alt="Logo de Pokémon Adventure"
                    />
                    <p className="py-12 text-white text-lg">
                        ¡Bienvenido a Pokémon Adventure! Embárcate en una increíble 
                        aventura para convertirte en el mejor entrenador Pokémon. 
                        Captura, entrena y batalla con más de 150 especies diferentes. 
                        Explora regiones únicas, enfrenta líderes de gimnasio y 
                        conviértete en el Campeón de la Liga Pokémon. ¡La aventura 
                        de tu vida te está esperando!
                    </p>
                    <div className="flex justify-center gap-4">
                        {/* Botón principal */}
                        <button className="bg-blue-600 hover:bg-blue-700 py-3 px-8 rounded text-white font-bold flex items-center">
                            ¡Comenzar Aventura!
                            <i className="ml-2 bi bi-controller text-xl"></i>
                        </button>

                        {/* Botón secundario */}
                        <button className="text-white border-2 border-white hover:bg-white hover:text-black py-3 px-6 rounded flex items-center">
                            Ver Gameplay
                            <i className="ml-2 bi bi-play-circle text-xl"></i>
                        </button>
                    </div>
                </div>

                {/* Imagen */}
                <div className="p-10 sm:p-10 md:p-15 lg:p-30 xl:p-36 flex items-end justify-center relative">
                    {/* Base para que no se vea flotando */}
                    <div className="absolute bottom-10 w-32 h-8 bg-black bg-opacity-20 rounded-full blur-sm"></div>
                    <img 
                        src={Personaje} 
                        alt="Entrenador Pokémon" 
                        className="relative z-10"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;