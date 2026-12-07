const LOCATIONS = [
    {
        id: "caballito", name: "Caballito de Mar",
        lat: 20.6103, lng: -105.2327, emoji: "🐴",
        category: "COMUN", xp: 50, tmClassName: "Caballito de Mar",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Caballito_de_mar%2C_Puerto_Vallarta.jpg/320px-Caballito_de_mar%2C_Puerto_Vallarta.jpg",
        description: "Escultura de 4.5 metros creada por Alejandro Colunga en 1976.",
        importance: "Símbolo oficial de la ciudad, en el Malecón.",
        fact: "Originalmente fue pintada de colores brillantes."
    },
    {
        id: "arcos", name: "Arcos del Malecón",
        lat: 20.6089, lng: -105.2334, emoji: "🏛️",
        category: "COMUN", xp: 50, tmClassName: "Arcos del Malecon",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Arcos_del_Malec%C3%B3n.jpg/320px-Arcos_del_Malec%C3%B3n.jpg",
        description: "Conjunto de arcos de ladrillo a la entrada de la ciudad.",
        importance: "Homenaje a la arquitectura colonial.",
        fact: "Fueron restaurados en 2016."
    },
    {
        id: "parroquia", name: "Parroquia de Nuestra Señora de Guadalupe",
        lat: 20.6113, lng: -105.2329, emoji: "⛪",
        category: "COMUN", xp: 75, tmClassName: "Parroquia",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Parroquia_de_Nuestra_Se%C3%B1ora_de_Guadalupe%2C_Puerto_Vallarta.jpg/320px-Parroquia_de_Nuestra_Se%C3%B1ora_de_Guadalupe%2C_Puerto_Vallarta.jpg",
        description: "Templo construido entre 1903 y 1951 con corona en su torre.",
        importance: "Centro espiritual y arquitectónico de la ciudad.",
        fact: "La corona es de acero inoxidable, añadida en 1951."
    },
    {
        id: "muelle", name: "Muelle de los Muertos",
        lat: 20.6031, lng: -105.2343, emoji: "⚓",
        category: "COMUN", xp: 50, tmClassName: "Muelle",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Muelle_de_los_Muertos_Puerto_Vallarta.jpg/320px-Muelle_de_los_Muertos_Puerto_Vallarta.jpg",
        description: "Embarcadero histórico en la Zona Romántica.",
        importance: "Antiguo punto de llegada de marineros.",
        fact: "Su nombre viene de una leyenda sobre un cementerio indígena."
    },
    {
        id: "cuale", name: "Isla del Río Cuale",
        lat: 20.6062, lng: -105.2342, emoji: "🏝️",
        category: "COMUN", xp: 60, tmClassName: "Isla Cuale",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Isla_del_Rio_Cuale.jpg/320px-Isla_del_Rio_Cuale.jpg",
        description: "Isla con mercado de artesanías y la torre del reloj.",
        importance: "Pulso cultural entre el centro y la Zona Romántica.",
        fact: "La Torre del Reloj fue regalo de la comunidad alemana."
    },
    {
        id: "malecon", name: "Malecón de Puerto Vallarta",
        lat: 20.6100, lng: -105.2330, emoji: "🌅",
        category: "COMUN", xp: 40, tmClassName: "Malecon",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Malecon_Puerto_Vallarta.jpg/320px-Malecon_Puerto_Vallarta.jpg",
        description: "Paseo marítimo de 4 km con esculturas y vistas al océano.",
        importance: "Columna vertebral del turismo.",
        fact: "Se construyó en los años 30 como muro de contención."
    }
];

const DEFAULT_STATE = {
    xp: 0, level: 1, discovered: [], soundEnabled: true,
    lastPlayed: new Date().toISOString()
};
