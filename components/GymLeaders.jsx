import React from "react";
import PokemonCard from "./PokemonCard";

const GymLeaders = () => {
    const gymLeaders = [
        {
            id: 1,
            name: "Brock",
            type: "Roca",
            city: "Ciudad Plateada",
            pokemon: {
                name: "Onix",
                type: "Roca/Tierra",
                level: 14,
                hp: 85,
                attack: 45,
                defense: 95
            },
            backgroundColor: "bg-gray-600",
            badge: "Medalla Roca"
        },
        {
            id: 2,
            name: "Misty",
            type: "Agua",
            city: "Ciudad Celeste",
            pokemon: {
                name: "Starmie",
                type: "Agua/Psíquico",
                level: 21,
                hp: 60,
                attack: 75,
                defense: 85
            },
            backgroundColor: "bg-blue-500",
            badge: "Medalla Cascada"
        },
        {
            id: 3,
            name: "Lt. Surge",
            type: "Eléctrico",
            city: "Ciudad Carmín",
            pokemon: {
                name: "Raichu",
                type: "Eléctrico",
                level: 28,
                hp: 60,
                attack: 90,
                defense: 55
            },
            backgroundColor: "bg-yellow-500",
            badge: "Medalla Trueno"
        },
        {
            id: 4,
            name: "Erika",
            type: "Planta",
            city: "Ciudad Azafrán",
            pokemon: {
                name: "Vileplume",
                type: "Planta/Veneno",
                level: 32,
                hp: 75,
                attack: 80,
                defense: 85
            },
            backgroundColor: "bg-green-500",
            badge: "Medalla Arcoíris"
        }
    ];

    return (
        <section className="py-20 px-4" id="gimnasios">
            <div className="max-w-7xl mx-auto">
                {/* Título de la sección */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">
                        Líderes de Gimnasio
                    </h2>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                        Desafía a los poderosos Líderes de Gimnasio de Kanto. Cada uno es especialista 
                        en un tipo diferente de Pokémon. ¡Derrota a todos para convertirte en campeón!
                    </p>
                    <div className="w-24 h-1 bg-blue-500 mx-auto mt-6"></div>
                </div>

                {/* Grid de líderes */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {gymLeaders.map((leader) => (
                        <div key={leader.id}>
                            {/* Información del líder */}
                            <div className="bg-gray-800 rounded-t-lg p-4 text-center border-b-4 border-blue-400">
                                <h3 className="text-white font-bold text-xl mb-1">{leader.name}</h3>
                                <p className="text-gray-300 text-sm mb-1">{leader.city}</p>
                                <div className="flex items-center justify-center gap-2">
                                    <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded font-semibold">
                                        {leader.badge}
                                    </span>
                                </div>
                            </div>

                            {/* Card del Pokémon del líder */}
                            <div>
                                <PokemonCard
                                    name={leader.pokemon.name}
                                    type={leader.pokemon.type}
                                    level={leader.pokemon.level}
                                    hp={leader.pokemon.hp}
                                    attack={leader.pokemon.attack}
                                    defense={leader.pokemon.defense}
                                    backgroundColor={leader.backgroundColor}
                                />
                            </div>

                            {/* Botón de desafío */}
                            <div className="bg-gray-800 rounded-b-lg p-4 text-center">
                                <button className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded">
                                    ¡Desafiar!
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Información adicional */}
                <div className="mt-16 bg-blue-600 bg-opacity-20 rounded-lg p-8 text-center">
                    <h3 className="text-2xl font-bold text-white mb-4">Liga Pokémon</h3>
                    <p className="text-gray-200 mb-6">
                        Recolecta las 8 medallas para desafiar a la Elite Four y al Campeón. 
                        Solo los entrenadores más fuertes pueden llegar hasta el final.
                    </p>
                    <div className="text-blue-200">
                        <span className="font-semibold">Medallas obtenidas: 0/8</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GymLeaders;