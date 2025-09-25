import React from "react";

const PokemonCard = ({ 
    name, 
    type, 
    image, 
    level, 
    hp, 
    attack, 
    defense, 
    backgroundColor = "bg-blue-600",
    textColor = "text-white"
}) => {
    return (
        <div className={`${backgroundColor} ${textColor} rounded-lg p-6 shadow-lg`}>
            <div className="text-center">
                {/* Imagen del Pokémon */}
                <div className="w-24 h-24 mx-auto mb-4 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    {image ? (
                        <img src={image} alt={name} className="w-16 h-16 object-cover" />
                    ) : (
                        <div className="w-16 h-16 bg-gray-300 rounded-full"></div>
                    )}
                </div>

                {/* Nombre y nivel */}
                <h3 className="font-bold text-xl mb-2 capitalize">{name || "Pokémon"}</h3>
                <div className="flex justify-center items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded text-xs font-semibold bg-white bg-opacity-30">
                        {type || "Normal"}
                    </span>
                    <span className="text-sm font-medium">Lv. {level || 1}</span>
                </div>

                {/* Estadísticas */}
                <div className="space-y-2 text-left">
                    <div className="flex justify-between items-center">
                        <span className="text-sm">HP:</span>
                        <span className="text-sm font-bold">{hp || 50}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                        <span className="text-sm">ATK:</span>
                        <span className="text-sm font-bold">{attack || 40}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                        <span className="text-sm">DEF:</span>
                        <span className="text-sm font-bold">{defense || 35}</span>
                    </div>
                </div>

                {/* Botón de acción */}
                <button className="w-full mt-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-semibold py-2 px-4 rounded">
                    Ver Detalles
                </button>
            </div>
        </div>
    );
};

export default PokemonCard;