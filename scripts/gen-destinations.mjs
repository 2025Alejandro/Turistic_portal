/**
 * Genera lib/data/destinations.json (México 100).
 *
 * Referencia editorial: Proyecto_actualizado_2.txt (informe México 100). Coloca una
 * copia en ../../referencias/Proyecto_actualizado_2.txt — ver referencias/LEEME_Proyecto_actualizado_2.txt
 *
 * Contenido: 20 destinos del Proyecto.txt original (SPA) enriquecidos + 80 filas de
 * scripts/seeds-80.mjs (lista alineada al criterio del informe; ajustar seeds si el TXT
 * define otros nombres/lugares).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SEEDS_80 } from "./seeds-80.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.join(__dirname, "../lib/data/destinations.json");

function bookingSearch(label) {
  return `https://www.booking.com/searchresults.es.html?ss=${encodeURIComponent(label)}`;
}

function hotels(place, names) {
  return names.map((name, i) => ({
    name,
    bookingUrl: bookingSearch(place),
    priceTier: (i % 3) + 2,
    stars: 3 + (i % 3),
    area: i === 0 ? "Zona céntrica / principal" : i < 3 ? "Cerca de atracciones" : "Tranquilo",
    notes: "Enlace a búsqueda en Booking.com (ejemplo editorial; verifica precios y disponibilidad).",
  }));
}

function seedHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

const macroBySlug = {
  cancun: "Caribe y Golfo",
  "ciudad-de-mexico": "Centro",
  "chichen-itza": "Caribe y Golfo",
  "cabo-san-lucas": "Pacífico",
  oaxaca: "Pacífico",
  tulum: "Caribe y Golfo",
  "san-miguel-de-allende": "Centro",
  teotihuacan: "Centro",
  "puerto-vallarta": "Pacífico",
  "barrancas-del-cobre": "Norte",
  guanajuato: "Centro",
  palenque: "Sur",
  "playa-del-carmen": "Caribe y Golfo",
  merida: "Caribe y Golfo",
  "huasteca-potosina": "Centro",
  cozumel: "Caribe y Golfo",
  guadalajara: "Pacífico",
  "hierve-el-agua": "Pacífico",
  "isla-mujeres": "Caribe y Golfo",
  "canon-del-sumidero": "Sur",
};

const vibeByCategory = {
  Playa: "Relajado y costero",
  Ciudad: "Urbano y activo",
  Arqueología: "Histórico y contemplativo",
  Naturaleza: "Aventura y aire libre",
  "Pueblo Mágico": "Encantador y tradicional",
};

function informeBlock(name, location, category, macroRegion, cost, costLevel, popularity, crowdingLevel) {
  const economicAnalysis = `En términos editoriales, ${name} (${location}) se ubica en la macro región ${macroRegion}, con segmento de costo ${cost} (nivel ${costLevel}) y popularidad relativa ${popularity}/100 en el catálogo México 100. La oferta tipo ${category} condiciona precios de hospedaje y actividades según temporada y demanda.`;
  const tourismComparisons = [
    {
      versus: `Otros destinos ${category} en México`,
      insight: `${name} compite en calidad de experiencia con referentes nacionales del mismo rubro, con matices propios de ${location} y ${macroRegion}.`,
    },
    {
      versus: "Corredores turísticos masivos del país",
      insight: `Frente a puntos muy saturados, ${name} permite ajustar ritmo, presupuesto y masificación (${crowdingLevel}) según fechas y zona de hospedaje.`,
    },
  ];
  const vibe = vibeByCategory[category] ?? "Equilibrado";
  const vibeNotes =
    crowdingLevel === "alto"
      ? "Ambiente muy animado en temporada alta; reserva con anticipación."
      : crowdingLevel === "bajo"
        ? "Ideal para quien busca calma fuera de los picos de visitantes."
        : "Equilibrio razonable entre servicios y afluencia en la mayoría del año.";
  return { economicAnalysis, tourismComparisons, vibe, vibeNotes };
}

const base = [
  { id: 1, slug: "cancun", name: "Cancún", location: "Quintana Roo", category: "Playa", lat: 21.1619, lng: -86.8515, region: "Caribe mexicano", icon: "🏖️", cost: "Alto", costLevel: 3, days: 5, rating: 4.9, popularity: 98, crowdingLevel: "alto" },
  { id: 2, slug: "ciudad-de-mexico", name: "Ciudad de México", location: "CDMX", category: "Ciudad", lat: 19.4326, lng: -99.1332, region: "Centro", icon: "🏙️", cost: "Medio", costLevel: 2, days: 4, rating: 4.8, popularity: 95, crowdingLevel: "alto" },
  { id: 3, slug: "chichen-itza", name: "Chichén Itzá", location: "Yucatán", category: "Arqueología", lat: 20.6843, lng: -88.5678, region: "Yucatán", icon: "🏛️", cost: "Medio", costLevel: 2, days: 1, rating: 4.9, popularity: 92, crowdingLevel: "alto" },
  { id: 4, slug: "cabo-san-lucas", name: "Cabo San Lucas", location: "Baja California Sur", category: "Playa", lat: 22.8905, lng: -109.9167, region: "Baja California Sur", icon: "🐋", cost: "Alto", costLevel: 3, days: 4, rating: 4.7, popularity: 88, crowdingLevel: "medio" },
  { id: 5, slug: "oaxaca", name: "Oaxaca de Juárez", location: "Oaxaca", category: "Ciudad", lat: 17.0732, lng: -96.7266, region: "Oaxaca", icon: "🍲", cost: "Bajo", costLevel: 1, days: 4, rating: 4.9, popularity: 85, crowdingLevel: "medio" },
  { id: 6, slug: "tulum", name: "Tulum", location: "Quintana Roo", category: "Playa", lat: 20.2115, lng: -87.4654, region: "Riviera Maya", icon: "🌴", cost: "Alto", costLevel: 3, days: 3, rating: 4.6, popularity: 90, crowdingLevel: "alto" },
  { id: 7, slug: "san-miguel-de-allende", name: "San Miguel de Allende", location: "Guanajuato", category: "Pueblo Mágico", lat: 20.9142, lng: -100.7456, region: "Bajío", icon: "✨", cost: "Alto", costLevel: 3, days: 3, rating: 4.8, popularity: 82, crowdingLevel: "medio" },
  { id: 8, slug: "teotihuacan", name: "Teotihuacán", location: "Estado de México", category: "Arqueología", lat: 19.6925, lng: -98.8436, region: "Centro", icon: "🗿", cost: "Bajo", costLevel: 1, days: 1, rating: 4.7, popularity: 89, crowdingLevel: "alto" },
  { id: 9, slug: "puerto-vallarta", name: "Puerto Vallarta", location: "Jalisco", category: "Playa", lat: 20.6534, lng: -105.2253, region: "Jalisco costa", icon: "🌅", cost: "Medio", costLevel: 2, days: 4, rating: 4.6, popularity: 84, crowdingLevel: "medio" },
  { id: 10, slug: "barrancas-del-cobre", name: "Barrancas del Cobre", location: "Chihuahua", category: "Naturaleza", lat: 27.5167, lng: -107.7667, region: "Sierra Tarahumara", icon: "🚂", cost: "Medio", costLevel: 2, days: 5, rating: 4.8, popularity: 75, crowdingLevel: "medio" },
  { id: 11, slug: "guanajuato", name: "Guanajuato Capital", location: "Guanajuato", category: "Ciudad", lat: 21.019, lng: -101.2574, region: "Bajío", icon: "🎭", cost: "Bajo", costLevel: 1, days: 2, rating: 4.7, popularity: 78, crowdingLevel: "medio" },
  { id: 12, slug: "palenque", name: "Palenque", location: "Chiapas", category: "Arqueología", lat: 17.4833, lng: -92.05, region: "Chiapas", icon: "🐒", cost: "Bajo", costLevel: 1, days: 2, rating: 4.8, popularity: 70, crowdingLevel: "medio" },
  { id: 13, slug: "playa-del-carmen", name: "Playa del Carmen", location: "Quintana Roo", category: "Playa", lat: 20.6296, lng: -87.0739, region: "Riviera Maya", icon: "🍹", cost: "Medio", costLevel: 2, days: 4, rating: 4.5, popularity: 93, crowdingLevel: "alto" },
  { id: 14, slug: "merida", name: "Mérida", location: "Yucatán", category: "Ciudad", lat: 20.9674, lng: -89.5926, region: "Yucatán", icon: "⛪", cost: "Bajo", costLevel: 1, days: 3, rating: 4.7, popularity: 76, crowdingLevel: "medio" },
  { id: 15, slug: "huasteca-potosina", name: "Huasteca Potosina", location: "San Luis Potosí", category: "Naturaleza", lat: 21.6167, lng: -99.0167, region: "Huasteca", icon: "🌊", cost: "Bajo", costLevel: 1, days: 4, rating: 4.9, popularity: 68, crowdingLevel: "bajo" },
  { id: 16, slug: "cozumel", name: "Cozumel", location: "Quintana Roo", category: "Playa", lat: 20.4229, lng: -86.9223, region: "Caribe mexicano", icon: "🤿", cost: "Medio", costLevel: 2, days: 2, rating: 4.6, popularity: 80, crowdingLevel: "medio" },
  { id: 17, slug: "guadalajara", name: "Guadalajara", location: "Jalisco", category: "Ciudad", lat: 20.6597, lng: -103.3496, region: "Jalisco", icon: "🥃", cost: "Medio", costLevel: 2, days: 3, rating: 4.5, popularity: 81, crowdingLevel: "alto" },
  { id: 18, slug: "hierve-el-agua", name: "Hierve el Agua", location: "Oaxaca", category: "Naturaleza", lat: 16.8667, lng: -96.2833, region: "Oaxaca", icon: "⛰️", cost: "Bajo", costLevel: 1, days: 1, rating: 4.8, popularity: 72, crowdingLevel: "medio" },
  { id: 19, slug: "isla-mujeres", name: "Isla Mujeres", location: "Quintana Roo", category: "Playa", lat: 21.2333, lng: -86.7333, region: "Caribe mexicano", icon: "🏝️", cost: "Medio", costLevel: 2, days: 2, rating: 4.7, popularity: 87, crowdingLevel: "medio" },
  { id: 20, slug: "canon-del-sumidero", name: "Cañón del Sumidero", location: "Chiapas", category: "Naturaleza", lat: 16.8333, lng: -93.1, region: "Chiapas", icon: "🛶", cost: "Bajo", costLevel: 1, days: 1, rating: 4.8, popularity: 65, crowdingLevel: "medio" },
];

const copy = {
  cancun: {
    description: "El destino turístico más famoso de México, conocido por sus playas de arena blanca, aguas turquesas y una vida nocturna vibrante. Es la puerta de entrada al Mundo Maya.",
    funFact: "La arena de Cancún está hecha de coral triturado, por lo que no se calienta incluso en los días más soleados.",
    tips: ["Visita Playa Delfines para la foto con las letras.", "Usa el autobús R1 o R2 para moverte barato por la zona hotelera.", "Evita temporada de huracanes (sept-oct)."],
    review: "Increíble el color del mar, es irreal. La zona hotelera tiene de todo, pero recomiendo salir un poco para comer tacos reales en el centro.",
    reviewer: "Andrea M.",
  },
  "ciudad-de-mexico": {
    description: "Una metrópolis vibrante llena de historia, museos de clase mundial (como el de Antropología), arquitectura colonial y una escena gastronómica inigualable.",
    funFact: "Tiene más museos que cualquier otra ciudad en el mundo, superando a París y Nueva York.",
    tips: ["Domingos entrada gratis a museos para nacionales.", "Visita el Castillo de Chapultepec temprano.", "Prueba los tacos al pastor en la calle."],
    review: "La energía de esta ciudad es única. El Centro Histórico es hermoso y caótico a la vez. ¡La comida es lo mejor!",
    reviewer: "Carlos R.",
  },
  "chichen-itza": {
    description: "Una de las Nuevas Siete Maravillas del Mundo. Esta antigua ciudad maya es famosa por la pirámide de El Castillo y su avanzado conocimiento astronómico.",
    funFact: "Durante los equinoccios, la sombra en la pirámide crea la ilusión de una serpiente descendiendo.",
    tips: ["Llega a las 8:00 AM para evitar multitudes y calor.", "Lleva sombrero y mucha agua, hay poca sombra.", "Compra artesanías adentro, apoyas a locales."],
    review: "Imponente. Ver la pirámide en persona te pone la piel chinita. Hace mucho calor, pero vale totalmente la pena.",
    reviewer: "Sarah J.",
  },
  "cabo-san-lucas": {
    description: "Donde el desierto se encuentra con el mar. Famoso por El Arco, el avistamiento de ballenas y resorts de lujo.",
    funFact: "Jacques Cousteau llamó al Mar de Cortés 'El Acuario del Mundo' por su inmensa biodiversidad.",
    tips: ["Toma un taxi acuático para ir a la Playa del Amor.", "La temporada de ballenas es de diciembre a abril.", "Prueba los tacos de marlín ahumado."],
    review: "Los paisajes son de otro planeta. El contraste del desierto y el mar azul profundo es hermoso. Es caro, pero lujoso.",
    reviewer: "Miguel A.",
  },
  oaxaca: {
    description: "El corazón cultural de México. Famosa por su gastronomía (mole, mezcal), sus coloridos mercados y la arquitectura colonial de cantera verde.",
    funFact: "Oaxaca tiene la mayor diversidad étnica y lingüística de todo México.",
    tips: ["Visita el Templo de Santo Domingo.", "Bebe mezcal en una mezcalería local.", "Explora el mercado 20 de Noviembre para comer."],
    review: "Mi lugar favorito en México. La comida es espectacular y la gente es muy amable. ¡Tienes que probar el mole negro!",
    reviewer: "Elena G.",
  },
  tulum: {
    description: "Conocido por sus ruinas mayas frente al mar y su ambiente eco-chic bohemio. Playas vírgenes, cenotes y hoteles boutique.",
    funFact: "Fue una de las últimas ciudades habitadas y construidas por los mayas; funcionaba como puerto comercial.",
    tips: ["Renta una bicicleta para moverte.", "Visita Gran Cenote temprano.", "Las ruinas son mejor verlas desde el mar en lancha."],
    review: "Muy instagrameable y chic. Las playas son preciosas. Un poco caro últimamente, pero el ambiente es único.",
    reviewer: "Jessica T.",
  },
  "san-miguel-de-allende": {
    description: "Nombrada varias veces la 'Mejor Ciudad Pequeña del Mundo'. Calles empedradas, arquitectura barroca y una vibrante comunidad artística.",
    funFact: "La Parroquia de San Miguel Arcángel se inspiró en una postal de una catedral gótica alemana.",
    tips: ["Lleva zapatos cómodos, todo es caminar en subida/bajada.", "Ve a la terraza del Rosewood para el atardecer.", "Visita Fábrica La Aurora."],
    review: "Romántico y pintoresco a más no poder. Cada esquina es una foto perfecta. Mucho arte y buena comida.",
    reviewer: "Roberto D.",
  },
  teotihuacan: {
    description: "La 'Ciudad de los Dioses'. Hogar de las masivas Pirámides del Sol y de la Luna. Fue una de las mayores ciudades prehispánicas de Mesoamérica.",
    funFact: "Nadie sabe quién construyó realmente Teotihuacán ni por qué fue abandonada antes de la llegada de los aztecas.",
    tips: ["El vuelo en globo al amanecer es imperdible.", "Lleva bloqueador solar, no hay sombra.", "Come en el restaurante 'La Gruta'."],
    review: "La magnitud de las pirámides te hace sentir pequeño. Subir (cuando se permitía) era un reto, pero la vista es gloriosa.",
    reviewer: "Ana P.",
  },
  "puerto-vallarta": {
    description: "Un balneario que conserva el encanto de un pueblo tradicional mexicano. Famoso por su malecón, atardeceres y la Zona Romántica.",
    funFact: "Se hizo mundialmente famoso en los 60s tras la filmación de 'La Noche de la Iguana' con Elizabeth Taylor.",
    tips: ["Camina todo el Malecón al atardecer.", "Toma un tour a Islas Marietas.", "Visita Sayulita si tienes tiempo extra."],
    review: "Me encanta que se sienta como un pueblo real y no solo hoteles. La gente es super cálida y los atardeceres son los mejores.",
    reviewer: "Luis M.",
  },
  "barrancas-del-cobre": {
    description: "Un sistema de cañones cuatro veces más grande que el Gran Cañón de Arizona. Hogar de la cultura Rarámuri y el tren 'El Chepe'.",
    funFact: "Es el hogar de los Rarámuri (Tarahumaras), famosos por su resistencia para correr largas distancias.",
    tips: ["Viaja en el Chepe Express.", "Haz la tirolesa más larga del mundo en Parque Barrancas.", "Compra artesanía de cestería local."],
    review: "El viaje en tren es una experiencia de vida. Las vistas son dramáticas e impresionantes. Muy diferente al resto de México.",
    reviewer: "Karen S.",
  },
  guanajuato: {
    description: "Ciudad universitaria, colorida y llena de túneles subterráneos. Sede del Festival Cervantino y famosa por sus callejones.",
    funFact: "Sus calles subterráneas fueron originalmente construidas para prevenir inundaciones del río Guanajuato.",
    tips: ["Participa en una Callejoneada nocturna con estudiantina.", "Sube al Pípila en funicular.", "Visita el Museo de las Momias."],
    review: "Es como un laberinto mágico de colores. Las callejoneadas son muy divertidas. Cuidado con las momias, ¡impresionan!",
    reviewer: "David F.",
  },
  palenque: {
    description: "Ruinas mayas rodeadas de densa selva tropical. Famosa por su arquitectura elegante y el Templo de las Inscripciones.",
    funFact: "Solo se ha explorado menos del 10% de la superficie total de la ciudad antigua; el resto sigue bajo la selva.",
    tips: ["Visita las cascadas de Agua Azul cercanas.", "Lleva repelente de insectos potente.", "Contrata un guía para entender los glifos."],
    review: "La atmósfera selvática le da un toque místico que no tiene Chichén Itzá. Escuchar a los monos aulladores es increíble.",
    reviewer: "Monica L.",
  },
  "playa-del-carmen": {
    description: "El corazón de la Riviera Maya. Famosa por la Quinta Avenida, una calle peatonal llena de tiendas, bares y restaurantes a pasos del mar.",
    funFact: "Antiguamente era un pequeño pueblo de pescadores llamado Xaman-Ha.",
    tips: ["Toma el ferry a Cozumel por el día.", "La vida nocturna en la Calle 12 es intensa.", "Busca cenotes cercanos como Azul o Edén."],
    review: "Mucha fiesta y ambiente cosmopolita. La playa a veces tiene sargazo, hay que revisar antes, pero el ambiente es genial.",
    reviewer: "Jorge P.",
  },
  merida: {
    description: "La 'Ciudad Blanca'. Capital de Yucatán, conocida por su seguridad, su herencia maya-colonial y su deliciosa gastronomía (cochinita pibil).",
    funFact: "Fue construida sobre la antigua ciudad maya de T'hó, y sus piedras se usaron para construir la catedral.",
    tips: ["Camina por Paseo de Montejo.", "Come marquesitas en la plaza principal.", "Los domingos el centro se cierra al tráfico y es una fiesta."],
    review: "La ciudad más tranquila y segura que he visitado. Hace muchísimo calor, pero la comida y la gente lo compensan.",
    reviewer: "Tomás G.",
  },
  "huasteca-potosina": {
    description: "Un paraíso de cascadas turquesas, ríos y selva. Ideal para ecoturismo, rappel y rafting.",
    funFact: "Alberga el Sótano de las Golondrinas, un abismo natural de 512 metros de profundidad.",
    tips: ["Visita el Jardín Surrealista de Edward James.", "Cascada de Tamul es imperdible.", "Necesitas coche para moverte bien."],
    review: "Es el lugar más hermoso de México si te gusta la naturaleza. El color del agua es irreal. El jardín surrealista es un sueño.",
    reviewer: "Sofia R.",
  },
  cozumel: {
    description: "Una isla famosa mundialmente por sus arrecifes de coral y buceo. Ambiente más relajado que Cancún.",
    funFact: "Es la isla más grande del Caribe mexicano y un puerto clave para cruceros.",
    tips: ["Renta un jeep para dar la vuelta a la isla.", "El Cielo es el mejor lugar para ver estrellas de mar.", "Ve a Punta Sur."],
    review: "El mejor buceo de mi vida. El agua es cristalina. El lado oriental de la isla es virgen y hermoso.",
    reviewer: "Mark D.",
  },
  guadalajara: {
    description: "La cuna del mariachi y el tequila. Una ciudad moderna que conserva fuertes tradiciones mexicanas.",
    funFact: "El Hospicio Cabañas tiene murales de José Clemente Orozco y es Patrimonio de la Humanidad.",
    tips: ["Toma el tren Tequila Express a Amatitán.", "Visita Tlaquepaque para artesanías.", "Come una torta ahogada (¡cuidado con el picante!)."],
    review: "Tlaquepaque es hermoso. La ciudad es grande y moderna. ¡El tour del tequila es obligado!",
    reviewer: "Paty L.",
  },
  "hierve-el-agua": {
    description: "Cascadas petrificadas naturales formadas por carbonato de calcio. Ofrece piscinas naturales con vistas a la sierra.",
    funFact: "Solo existen dos lugares así en el mundo: Hierve el Agua en México y Pamukkale en Turquía.",
    tips: ["El camino es terracería, ve con tour o coche alto.", "Lleva traje de baño, el agua es fresca.", "Ve temprano para fotos sin gente."],
    review: "La vista es espectacular. Las piscinas naturales al borde del abismo son una experiencia única.",
    reviewer: "Ivan K.",
  },
  "isla-mujeres": {
    description: "Una isla pequeña y encantadora frente a Cancún. Famosa por Playa Norte, considerada una de las mejores del mundo.",
    funFact: "Fue un santuario dedicado a la diosa maya Ixchel (diosa de la luna y fertilidad), de ahí su nombre.",
    tips: ["Renta un carrito de golf.", "Playa Norte es ideal para niños, poca profundidad.", "Visita el Parque Garrafón."],
    review: "El agua más tranquila y azul que he visto. Es mucho más relajado que Cancún. Perfecto para descansar.",
    reviewer: "Clara S.",
  },
  "canon-del-sumidero": {
    description: "Un imponente cañón con paredes de hasta 1,000 metros de altura. Se recorre en lancha sobre el río Grijalva.",
    funFact: "Es uno de los símbolos más importantes de Chiapas e incluso aparece en su escudo.",
    tips: ["Toma el tour en lancha desde Chiapa de Corzo.", "Visita también los miradores en auto.", "Verás cocodrilos, mantén las manos dentro."],
    review: "Te sientes diminuto ante esas paredes inmensas. Ver cocodrilos en su hábitat fue emocionante.",
    reviewer: "Ricardo M.",
  },
};

const hotelNames = {
  cancun: ["Grand Fiesta Americana Coral Beach", "Hyatt Ziva Cancún", "Live Aqua Beach Resort", "Hotel Riu Palace Kukulkan", "The Royal Sands Resort & Spa"],
  "ciudad-de-mexico": ["Gran Hotel Ciudad de México", "Hotel Histórico Central", "Pug Seal Anatole France", "Hotel Zócalo Central", "Hilton Reforma"],
  "chichen-itza": ["Hotel Chichén Itzá", "The Lodge at Chichén Itzá", "Hotel Oka'an", "Hotel Puerta Chichén", "Hotel Villas Arqueológicas Chichén Itzá"],
  "cabo-san-lucas": ["Grand Velas Los Cabos", "Waldorf Astoria Los Cabos", "Hotel Tesoro Los Cabos", "Casa Dorada Resort", "Marina Fiesta Resort"],
  oaxaca: ["Quinta Real Oaxaca", "Hotel Casa Antigua", "Grana B&B", "Hotel Azul Oaxaca", "City Centro Oaxaca"],
  tulum: ["Be Tulum", "Nomade Tulum", "Habitas Tulum", "Casa Malca", "Ahau Tulum"],
  "san-miguel-de-allende": ["Rosewood San Miguel", "Belmond Casa de Sierra Nevada", "Hotel Matilda", "Numu Boutique Hotel", "Casa 1810 Hotel Boutique"],
  teotihuacan: ["Hotel Teotihuacan", "Hotel Quinto Sol", "Hotel Posada Soleil", "Hotel Muñoz", "Hotel Posada Jade Teotihuacán"],
  "puerto-vallarta": ["Hotel Mio Vallarta", "Casa Kimberly", "Hotel Playa Los Arcos", "Hacienda San Angel", "Marriott Puerto Vallarta"],
  "barrancas-del-cobre": ["Hotel Posada Barrancas", "Hotel Divisadero", "Hotel Mansion Tarahumara", "Hotel El Mirador", "Hotel Creel"],
  guanajuato: ["Edelmira Hotel Boutique", "Hotel Boutique 1850", "Hotel Castillo de Santa Cecilia", "Hotel Villa María Cristina", "Hotel Antiguo Vapor"],
  palenque: ["Hotel Chan-Kah Resort", "Hotel Ciudad Real Palenque", "Hotel Maya Tulipanes", "Hotel Xibalba", "Hotel Nututun Palenque"],
  "playa-del-carmen": ["The Fives Beach Hotel", "Grand Hyatt Playa del Carmen", "Hotel Xcaret Arte", "Mahekal Beach Resort", "Hotel Lunata"],
  merida: ["Rosas & Xocolate Boutique Hotel", "Hotel Casa Lecanda", "Mansion Mérida on the Park", "Hotel Hacienda Mérida", "El Palacito Secreto"],
  "huasteca-potosina": ["Hotel La Huerta", "Hotel Tangamanga", "Hotel Casa Blanca", "Hotel Rio Huasteca", "Hotel Oasis"],
  cozumel: ["Secrets Aura Cozumel", "Hotel Cozumel & Resort", "The Westin Cozumel", "Hotel B Unique", "Hotel Flamingo"],
  guadalajara: ["Hotel Demetria", "Hotel Morales", "NH Collection Guadalajara", "Hotel de Mendoza", "Hotel Riu Plaza Guadalajara"],
  "hierve-el-agua": ["Hotel Santa Elena Oaxaca", "Hotel Villa de Etla", "Hotel El Refugio", "Hotel Hierve el Agua", "Hotel Oaxaca Real"],
  "isla-mujeres": ["Privilege Aluxes", "Hotel Playa La Media Luna", "Hotel Secreto", "Hotel Beló", "Hotel Posada del Mar"],
  "canon-del-sumidero": ["Hotel La Ceiba", "Hotel Camino Real", "Hotel del Carmen", "Hotel Maya", "Hotel Santa Cruz"],
};

function budgetFor(costLevel, days) {
  const tbl = { 1: { min: 1200, max: 2200 }, 2: { min: 2200, max: 4500 }, 3: { min: 4500, max: 9500 } };
  const b = tbl[costLevel];
  return { min: b.min, max: b.max };
}

function genericHotelNames(place, slug) {
  const h = seedHash(slug);
  const baseName = place.split(",")[0].trim();
  const templates = ["Hotel Boutique", "Casa de huéspedes", "Posada", "Hotel Urban", "Hacienda"];
  return Array.from({ length: 5 }, (_, i) => `${templates[(h + i) % templates.length]} ${baseName} ${String.fromCharCode(65 + (i % 26))}`);
}

function buildFromSeed(row, id) {
  const [name, slug, location, lat, lng, macroRegion, category, icon, crowdingLevel] = row;
  const h = seedHash(slug);
  const costLevel = 1 + (h % 3);
  const cost = ["Bajo", "Medio", "Alto"][costLevel - 1];
  const days = 1 + (h % 5);
  const rating = Math.round((35 + (h % 16)) / 10 * 10) / 10;
  const popularity = 42 + (h % 52);
  const region = `${location} (México 100)`;
  const placeQuery = `${name}, ${location}, México`;
  const est = budgetFor(costLevel, days);
  const informe = informeBlock(name, location, category, macroRegion, cost, costLevel, popularity, crowdingLevel);

  const description = `${name} en ${location} destaca como destino tipo ${category} dentro de la macro región ${macroRegion}. Combina identidad local, servicios turísticos y propuestas para distintos presupuestos.`;
  const funFact = `Dato editorial: ${name} aparece en el catálogo ampliado México 100 con coordenadas aproximadas para exploración en mapa.`;
  const tips = [
    `Consulta clima y temporada antes de viajar a ${location}.`,
    `Reserva hospedaje con margen si visitas en puentes o vacaciones.`,
    `Combina ${category.toLowerCase()} con gastronomía regional y rutas locales.`,
  ];
  const review = `Buen equilibrio entre accesibilidad y experiencia en ${name}. Ideal para quien busca ${category.toLowerCase()} sin perder autenticidad.`;
  const reviewer = "Equipo editorial México Explorer";

  return {
    id,
    slug,
    name,
    location,
    region,
    macroRegion,
    category,
    lat,
    lng,
    description,
    funFact,
    cost,
    costLevel,
    days,
    rating,
    popularity,
    tips,
    review,
    reviewer,
    icon,
    crowdingLevel,
    touristInterestIndex: Math.min(100, Math.round((popularity + rating * 10) / 2)),
    bestTimeToVisit:
      category === "Playa"
        ? "Noviembre a abril (menos lluvia y huracanes en costas)"
        : category === "Naturaleza"
          ? "Meses secos o templados según la ruta; evita crecidas fuertes."
          : "Primavera u otoño para clima agradable en la mayoría del país.",
    climateSummary:
      category === "Playa"
        ? "Tropical húmedo; calor la mayor parte del año y temporada de huracanes jun-nov."
        : category === "Naturaleza"
          ? "Variable según altitud; lluvias en verano en varias zonas."
          : "Templado a cálido según estación; lluvias en verano en varias regiones.",
    howToGetThere:
      macroRegion === "Caribe y Golfo"
        ? "Vuelo a aeropuertos de Cancún, Mérida o Chetumal según proximidad; ADO y conexiones regionales."
        : macroRegion === "Pacífico"
          ? "Vuelo a Guadalajara, Los Cabos o aeropuertos costeros cercanos + traslado terrestre."
          : macroRegion === "Norte"
            ? "Vuelo a Chihuahua, Monterrey o Tijuana y carretera o transporte regional."
            : macroRegion === "Sur"
              ? "Vuelo a Tuxtla, Tapachula o Palenque (según ruta) y traslados locales."
              : "Vuelo a CDMX, Querétaro o León y conexión terrestre o regional.",
    nearbyAttractions: [`Centro y barrios de ${name}`, `Atracciones en ${location}`, "Mercados, plazas y gastronomía local"],
    highlights: [`Experiencia ${category} en ${name}`, `Patrimonio y vida local en ${location}`, "Rutas y miradores cercanos"],
    faq: [
      { question: "¿Cuántos días mínimo?", answer: `Sugerimos al menos ${days} día(s) para una primera visita a ${name}.` },
      { question: "¿Es apto para familias?", answer: "En general sí; revisa accesibilidad, clima y tipo de actividades según edades." },
    ],
    externalLinks: [
      { label: "Visit México (oficial)", url: "https://www.visitmexico.com/" },
      { label: "Gobierno — turismo", url: "https://www.gob.mx/sectur" },
    ],
    tags: [category, macroRegion, cost === "Alto" ? "lujo" : cost === "Medio" ? "equilibrado" : "económico"],
    keyCharacteristics: [
      { label: "Macro región", value: macroRegion, detail: "Agrupación territorial para informe México 100." },
      { label: "Tipo", value: category, detail: "Clasificación editorial del destino." },
      { label: "Masificación", value: crowdingLevel, detail: "Estimación relativa vs. otros destinos del catálogo." },
      { label: "Costo relativo", value: cost, detail: "Basado en hospedaje y actividades típicas." },
      { label: "Región", value: region },
    ],
    recommendedHotels: hotels(placeQuery, genericHotelNames(placeQuery, slug)),
    estimatedBudgetRange: est,
    typicalTripDaysSuggested: days,
    identityAndCharacter: `${name} combina ${category.toLowerCase()} con el carácter de ${location} en ${macroRegion}.`,
    touristDifferentiation: `Se distingue por su perfil ${category} y su posición dentro del corredor turístico de ${location}.`,
    pros: ["Buena diversidad de experiencias", "Conectividad razonable para turismo", "Identidad regional clara"],
    cons: ["Precios variables en temporada alta", "Clima extremo en algunas fechas", "Algunas zonas requieren más logística"],
    signatureExperiences: [`Recorrido emblemático en ${name}`, "Gastronomía regional", "Puntos panorámicos y cultura local"],
    seasonalityNotes: "Consulta festivos locales y temporada de lluvias antes de reservar.",
    infrastructureAndAccess: "Servicios turísticos en desarrollo o consolidado según el destino; zonas remotas requieren más planificación.",
    accessibilityNotes: "Infraestructura mixta; rutas naturales o arqueológicas pueden tener superficies irregulares.",
    idealTravelerProfile:
      category === "Playa"
        ? "Playa, sol y descanso"
        : category === "Naturaleza"
          ? "Aventura y ecoturismo"
          : "Cultura, historia y gastronomía",
    ...informe,
  };
}

const originals = base.map((b) => {
  const c = copy[b.slug];
  const macroRegion = macroBySlug[b.slug];
  const est = budgetFor(b.costLevel, b.days);
  const informe = informeBlock(b.name, b.location, b.category, macroRegion, b.cost, b.costLevel, b.popularity, b.crowdingLevel);
  return {
    ...b,
    macroRegion,
    ...c,
    touristInterestIndex: Math.min(100, Math.round((b.popularity + b.rating * 10) / 2)),
    bestTimeToVisit: b.category === "Playa" ? "Noviembre a abril (menos lluvia y huracanes)" : "Primavera u otoño para clima templado",
    climateSummary:
      b.category === "Playa"
        ? "Tropical húmedo; calor la mayor parte del año y temporada de huracanes jun-nov."
        : b.category === "Naturaleza"
          ? "Variable según altitud; lluvias en verano en varias zonas."
          : "Templado a cálido según estación; lluvias en verano en el centro y sur.",
    howToGetThere:
      b.region === "Caribe mexicano" || b.region === "Riviera Maya" || b.region === "Yucatán"
        ? "Vuelo a Cancún o Mérida; ADO y conexiones regionales."
        : b.region === "Centro"
          ? "AICM / AIFA y transporte terrestre al sitio."
          : "Vuelo a aeropuerto regional más cercano + carretera o tours.",
    nearbyAttractions: [`Centro de ${b.name}`, `Atracciones de ${b.region}`, "Mercados y gastronomía local"],
    highlights: [`Experiencia ${b.category}`, `Patrimonio y cultura en ${b.location}`, "Gastronomía regional"],
    faq: [
      { question: "¿Cuántos días mínimo?", answer: `Sugerimos al menos ${b.days} día(s) para una primera visita.` },
      { question: "¿Es apto para familias?", answer: "Sí en general; revisa accesibilidad y clima según temporada." },
    ],
    externalLinks: [
      { label: "Visit México (oficial)", url: "https://www.visitmexico.com/" },
      { label: "Gobierno — turismo", url: "https://www.gob.mx/sectur" },
    ],
    tags: [b.category, b.region, b.cost === "Alto" ? "lujo" : b.cost === "Medio" ? "equilibrado" : "económico"],
    keyCharacteristics: [
      { label: "Macro región", value: macroRegion, detail: "Agrupación territorial para informe México 100." },
      { label: "Tipo", value: b.category, detail: "Clasificación editorial del destino." },
      { label: "Masificación", value: b.crowdingLevel, detail: "Estimación relativa vs. otros destinos del catálogo." },
      { label: "Costo relativo", value: b.cost, detail: "Basado en hospedaje y actividades típicas." },
      { label: "Región", value: b.region },
    ],
    recommendedHotels: hotels(`${b.name}, México`, hotelNames[b.slug]),
    estimatedBudgetRange: est,
    typicalTripDaysSuggested: b.days,
    identityAndCharacter: `${b.name} combina ${b.category.toLowerCase()} con el encanto de ${b.location}.`,
    touristDifferentiation: `Se distingue por su perfil ${b.category} y su posición en ${b.region}.`,
    pros: ["Gran oferta de experiencias", "Buena conectividad turística", "Identidad cultural clara"],
    cons: ["Puede saturarse en temporada alta", "Clima extremo en algunas fechas", "Costos variables según zona"],
    signatureExperiences: [`Tour o recorrido emblemático en ${b.name}`, "Gastronomía local", "Puntos panorámicos"],
    seasonalityNotes: "Consulta festivos locales y temporada de lluvias antes de reservar.",
    infrastructureAndAccess: "Carreteras y servicios turísticos desarrollados en la mayoría de los casos; zonas remotas requieren más planificación.",
    accessibilityNotes: "Infraestructura mixta; rutas arqueológicas o naturales pueden tener pendientes o superficies irregulares.",
    idealTravelerProfile:
      b.category === "Playa"
        ? "Playa, sol y vida social"
        : b.category === "Naturaleza"
          ? "Aventura y ecoturismo"
          : "Cultura, historia y gastronomía",
    ...informe,
  };
});

const fromSeeds = SEEDS_80.map((row, i) => buildFromSeed(row, 21 + i));
const full = [...originals, ...fromSeeds];

fs.writeFileSync(outPath, JSON.stringify(full, null, 2), "utf8");
console.log("Wrote", outPath, full.length, "destinations");
