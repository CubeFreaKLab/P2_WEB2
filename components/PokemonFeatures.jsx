import React from "react";

const PokemonFeatures = () => {
    const features = [
        {
            id: 1,
            title: "Más de 150 Pokémon",
            description: "Captura, entrena y colecciona Pokémon de todos los tipos. Desde los clásicos de Kanto hasta los más raros y legendarios.",
            color: "bg-red-500"
        },
        {
            id: 2,
            title: "Batallas Épicas",
            description: "Combate en tiempo real con efectos visuales espectaculares. Usa estrategias avanzadas y movimientos únicos.",
            color: "bg-purple-500"
        },
        {
            id: 3,
            title: "Mundo Abierto",
            description: "Explora la región de Kanto completamente renovada. Ciudades vibrantes, rutas misteriosas y dungeons secretos.",
            color: "bg-green-500"
        },
        {
            id: 4,
            title: "Multijugador",
            description: "Intercambia Pokémon con amigos, participa en torneos online y forma tu propia liga de entrenadores.",
            color: "bg-blue-500"
        },
        {
            id: 5,
            title: "Liga Pokémon",
            description: "Desafía a los 8 líderes de gimnasio y enfrenta a la Elite Four para convertirte en el Campeón definitivo.",
            color: "bg-yellow-500"
        },
        {
            id: 6,
            title: "Pokédex Completa",
            description: "Registra todos los Pokémon que encuentres. Información detallada, evoluciones y datos de combate.",
            color: "bg-indigo-500"
        }
    ];

    const stats = [
        { number: "150+", label: "Pokémon" },
        { number: "8", label: "Gimnasios" },
        { number: "15+", label: "Ciudades" },
        { number: "50+", label: "Horas de Juego" }
    ];

    return (
        <section className="py-20 px-4" id="caracteristicas">
            <div className="max-w-7xl mx-auto">
                {/* Encabezado de la sección */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">
                        ¿Por qué Pokémon Adventure?
                    </h2>
                    <p className="text-gray-300 text-lg max-w-3xl mx-auto">
                        Sumérgete en la aventura Pokémon más completa y emocionante jamás creada. 
                        Características innovadoras te esperan en cada rincón de Kanto.
                    </p>
                    <div className="w-24 h-1 bg-blue-500 mx-auto mt-6"></div>
                </div>

                {/* Grid de características */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {features.map((feature) => (
                        <div 
                            key={feature.id}
                            className="bg-gray-800 bg-opacity-40 rounded-lg p-6"
                        >
                            {/* Ícono con color */}
                            <div className={`w-16 h-16 ${feature.color} rounded-lg flex items-center justify-center text-white font-bold text-xl mb-6`}>
                                {feature.id}
                            </div>
                            
                            {/* Contenido */}
                            <h3 className="text-xl font-bold text-white mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-gray-300 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Estadísticas */}
                <div className="bg-blue-600 rounded-lg p-8 text-center">
                    <h3 className="text-2xl font-bold text-white mb-8">Aventura por Números</h3>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((stat, index) => (
                            <div key={index}>
                                <div className="text-4xl font-bold text-white mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-blue-100 font-semibold text-sm uppercase tracking-wide">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Call to action */}
                <div className="mt-16 text-center">
                    <div className="bg-gray-800 bg-opacity-60 rounded-lg p-8 max-w-2xl mx-auto">
                        <h3 className="text-2xl font-bold text-white mb-4">
                            ¿Listo para comenzar tu aventura?
                        </h3>
                        <p className="text-gray-200 mb-6">
                            Únete a millones de entrenadores en todo el mundo y conviértete en el mejor.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded">
                                Descargar Ahora
                            </button>
                            <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold py-3 px-8 rounded">
                                Ver Tráiler
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PokemonFeatures;