// Built-in categories. Words are grouped by hint. Everything is [français, English, español].
//
// The hint is what the impostor sees in Classic mode: true, but vague.
// In "In the dark" mode, the impostor gets ANOTHER WORD FROM THE SAME GROUP,
// so every group needs at least 2 words that could be confused with each other.
//
// To add a word: add it to the group whose hint fits, or copy a { hint, words } block.
// To add a category: copy a whole block and give it a new unique id.
window.BUILTIN = [
  { id: "b-animals", fr: "Animaux", en: "Animals", es: "Animales", groups: [
    { hint: ["Vit avec des gens", "Lives with people", "Vive con la gente"], words: [
      ["Chat", "Cat", "Gato"], ["Chien", "Dog", "Perro"]] },
    { hint: ["Voyage en Afrique", "Trip to Africa", "Viaje a África"], words: [
      ["Éléphant", "Elephant", "Elefante"], ["Girafe", "Giraffe", "Jirafa"], ["Lion", "Lion", "León"]] },
    { hint: ["Aime le froid", "Likes the cold", "Le gusta el frío"], words: [
      ["Pingouin", "Penguin", "Pingüino"], ["Ours polaire", "Polar bear", "Oso polar"]] },
    { hint: ["Très canadien", "Very Canadian", "Muy canadiense"], words: [
      ["Castor", "Beaver", "Castor"], ["Orignal", "Moose", "Alce"]] },
    { hint: ["Bon nageur", "Good swimmer", "Buen nadador"], words: [
      ["Requin", "Shark", "Tiburón"], ["Dauphin", "Dolphin", "Delfín"], ["Pieuvre", "Octopus", "Pulpo"]] },
    { hint: ["Visiteur du quartier", "Neighbourhood visitor", "Visitante del barrio"], words: [
      ["Raton laveur", "Raccoon", "Mapache"], ["Mouffette", "Skunk", "Zorrillo"], ["Écureuil", "Squirrel", "Ardilla"]] },
    { hint: ["Sang froid", "Cold-blooded", "Sangre fría"], words: [
      ["Serpent", "Snake", "Serpiente"], ["Tortue", "Turtle", "Tortuga"], ["Crocodile", "Crocodile", "Cocodrilo"]] },
    { hint: ["Peut s'envoler", "Can take off", "Puede despegar"], words: [
      ["Hibou", "Owl", "Búho"], ["Abeille", "Bee", "Abeja"], ["Flamant rose", "Flamingo", "Flamenco"]] },
    { hint: ["Athlétique", "Athletic", "Atlético"], words: [
      ["Kangourou", "Kangaroo", "Canguro"], ["Singe", "Monkey", "Mono"], ["Cheval", "Horse", "Caballo"]] },
  ] },
  { id: "b-food", fr: "Nourriture", en: "Food", es: "Comida", groups: [
    { hint: ["Repas rapide", "Quick meal", "Comida rápida"], words: [
      ["Pizza", "Pizza", "Pizza"], ["Poutine", "Poutine", "Poutine"], ["Hamburger", "Hamburger", "Hamburguesa"], ["Taco", "Taco", "Taco"], ["Hot-dog", "Hot dog", "Perro caliente"], ["Frites", "Fries", "Papas fritas"]] },
    { hint: ["Populaire en Asie", "Popular in Asia", "Popular en Asia"], words: [
      ["Sushi", "Sushi", "Sushi"], ["Riz", "Rice", "Arroz"]] },
    { hint: ["Repas réconfortant", "Comfort meal", "Comida reconfortante"], words: [
      ["Spaghetti", "Spaghetti", "Espagueti"], ["Soupe", "Soup", "Sopa"]] },
    { hint: ["Bon le matin", "Good in the morning", "Bueno por la mañana"], words: [
      ["Crêpe", "Pancake", "Panqueque"], ["Croissant", "Croissant", "Croissant"], ["Œuf", "Egg", "Huevo"], ["Bagel", "Bagel", "Bagel"]] },
    { hint: ["Pousse au soleil", "Grows in the sun", "Crece al sol"], words: [
      ["Banane", "Banana", "Banana"], ["Ananas", "Pineapple", "Piña"], ["Pastèque", "Watermelon", "Sandía"]] },
    { hint: ["On adore ou on déteste", "Love it or hate it", "Lo amas o lo odias"], words: [
      ["Fromage", "Cheese", "Queso"], ["Brocoli", "Broccoli", "Brócoli"]] },
    { hint: ["Petite gâterie", "Little treat", "Un gustito"], words: [
      ["Popcorn", "Popcorn", "Palomitas"], ["Chocolat", "Chocolate", "Chocolate"], ["Beigne", "Donut", "Dona"]] },
    { hint: ["Sucré et local", "Sweet and local", "Dulce y local"], words: [
      ["Tarte au sucre", "Sugar pie", "Tarta de azúcar"], ["Sirop d'érable", "Maple syrup", "Jarabe de arce"]] },
  ] },
  { id: "b-jobs", fr: "Métiers", en: "Jobs", es: "Profesiones", groups: [
    { hint: ["Prend soin des autres", "Takes care of others", "Cuida a los demás"], words: [
      ["Médecin", "Doctor", "Médico"], ["Dentiste", "Dentist", "Dentista"], ["Vétérinaire", "Veterinarian", "Veterinario"], ["Infirmier", "Nurse", "Enfermero"]] },
    { hint: ["Arrive en urgence", "Arrives in a hurry", "Llega con prisa"], words: [
      ["Pompier", "Firefighter", "Bombero"], ["Policier", "Police officer", "Policía"]] },
    { hint: ["Loin du sol", "Far from the ground", "Lejos del suelo"], words: [
      ["Pilote", "Pilot", "Piloto"], ["Astronaute", "Astronaut", "Astronauta"]] },
    { hint: ["Parle beaucoup", "Talks a lot", "Habla mucho"], words: [
      ["Enseignant", "Teacher", "Profesor"], ["Avocat", "Lawyer", "Abogado"], ["Journaliste", "Journalist", "Periodista"]] },
    { hint: ["Nous nourrit", "Feeds us", "Nos alimenta"], words: [
      ["Chef cuisinier", "Chef", "Chef"], ["Agriculteur", "Farmer", "Agricultor"]] },
    { hint: ["Règle des problèmes", "Fixes problems", "Resuelve problemas"], words: [
      ["Programmeur", "Programmer", "Programador"], ["Plombier", "Plumber", "Plomero"], ["Électricien", "Electrician", "Electricista"], ["Mécanicien", "Mechanic", "Mecánico"]] },
    { hint: ["Métier créatif", "Creative job", "Trabajo creativo"], words: [
      ["Coiffeur", "Hairdresser", "Peluquero"], ["Photographe", "Photographer", "Fotógrafo"], ["Magicien", "Magician", "Mago"]] },
  ] },
  { id: "b-places", fr: "Lieux", en: "Places", es: "Lugares", groups: [
    { hint: ["Vacances", "Vacation", "Vacaciones"], words: [
      ["Plage", "Beach", "Playa"], ["Camping", "Campsite", "Campamento"], ["Station de ski", "Ski resort", "Estación de esquí"]] },
    { hint: ["Longs corridors", "Long hallways", "Pasillos largos"], words: [
      ["Hôpital", "Hospital", "Hospital"], ["École", "School", "Escuela"], ["Prison", "Prison", "Cárcel"]] },
    { hint: ["Gens pressés", "People in a rush", "Gente con prisa"], words: [
      ["Aéroport", "Airport", "Aeropuerto"], ["Métro", "Subway", "Metro"]] },
    { hint: ["Sortie en famille", "Family outing", "Salida en familia"], words: [
      ["Cinéma", "Movie theater", "Cine"], ["Zoo", "Zoo", "Zoológico"], ["Musée", "Museum", "Museo"], ["Parc d'attractions", "Amusement park", "Parque de diversiones"]] },
    { hint: ["Endroit calme", "Quiet place", "Lugar tranquilo"], words: [
      ["Bibliothèque", "Library", "Biblioteca"], ["Église", "Church", "Iglesia"]] },
    { hint: ["On en sort avec un sac", "You leave with a bag", "Sales con una bolsa"], words: [
      ["Supermarché", "Supermarket", "Supermercado"], ["Dépanneur", "Convenience store", "Tienda de la esquina"]] },
    { hint: ["On y transpire", "People sweat there", "La gente suda allí"], words: [
      ["Gym", "Gym", "Gimnasio"], ["Aréna", "Arena", "Pista de hielo"]] },
    { hint: ["Lié à la nourriture", "Related to food", "Relacionado con la comida"], words: [
      ["Restaurant", "Restaurant", "Restaurante"], ["Ferme", "Farm", "Granja"]] },
  ] },
  { id: "b-sports", fr: "Sports", en: "Sports", es: "Deportes", groups: [
    { hint: ["Jeu populaire", "Popular game", "Juego popular"], words: [
      ["Soccer", "Soccer", "Fútbol"], ["Basketball", "Basketball", "Baloncesto"], ["Baseball", "Baseball", "Béisbol"], ["Football", "Football", "Fútbol americano"]] },
    { hint: ["Il y a un filet", "There's a net", "Hay una red"], words: [
      ["Tennis", "Tennis", "Tenis"], ["Volleyball", "Volleyball", "Voleibol"], ["Badminton", "Badminton", "Bádminton"]] },
    { hint: ["Surface froide", "Cold surface", "Superficie fría"], words: [
      ["Hockey", "Hockey", "Hockey"], ["Curling", "Curling", "Curling"], ["Patinage artistique", "Figure skating", "Patinaje artístico"]] },
    { hint: ["On en sort mouillé", "You end up wet", "Terminas mojado"], words: [
      ["Natation", "Swimming", "Natación"], ["Surf", "Surfing", "Surf"]] },
    { hint: ["Ça descend", "It goes downhill", "Va cuesta abajo"], words: [
      ["Ski", "Skiing", "Esquí"], ["Planche à neige", "Snowboarding", "Snowboard"]] },
    { hint: ["Ça peut faire mal", "It can hurt", "Puede doler"], words: [
      ["Boxe", "Boxing", "Boxeo"], ["Karaté", "Karate", "Karate"]] },
    { hint: ["Question de précision", "All about precision", "Cuestión de precisión"], words: [
      ["Golf", "Golf", "Golf"], ["Bowling", "Bowling", "Boliche"]] },
    { hint: ["Bonnes jambes", "Strong legs", "Piernas fuertes"], words: [
      ["Escalade", "Climbing", "Escalada"], ["Cyclisme", "Cycling", "Ciclismo"]] },
  ] },
  { id: "b-home", fr: "Objets de la maison", en: "Household objects", es: "Objetos de la casa", groups: [
    { hint: ["Près de la nourriture", "Near the food", "Cerca de la comida"], words: [
      ["Frigo", "Fridge", "Refrigerador"], ["Micro-ondes", "Microwave", "Microondas"], ["Grille-pain", "Toaster", "Tostadora"], ["Cafetière", "Coffee maker", "Cafetera"]] },
    { hint: ["Tâche ménagère", "Chore", "Tarea del hogar"], words: [
      ["Aspirateur", "Vacuum", "Aspiradora"], ["Balai", "Broom", "Escoba"], ["Lave-vaisselle", "Dishwasher", "Lavavajillas"]] },
    { hint: ["Routine du matin", "Morning routine", "Rutina de la mañana"], words: [
      ["Brosse à dents", "Toothbrush", "Cepillo de dientes"], ["Miroir", "Mirror", "Espejo"], ["Douche", "Shower", "Ducha"]] },
    { hint: ["Confortable", "Comfortable", "Cómodo"], words: [
      ["Canapé", "Couch", "Sofá"], ["Oreiller", "Pillow", "Almohada"], ["Tapis", "Rug", "Alfombra"]] },
    { hint: ["Utile la nuit", "Useful at night", "Útil de noche"], words: [
      ["Lampe", "Lamp", "Lámpara"], ["Bougie", "Candle", "Vela"]] },
    { hint: ["S'ouvre et se ferme", "Opens and closes", "Se abre y se cierra"], words: [
      ["Parapluie", "Umbrella", "Paraguas"], ["Ciseaux", "Scissors", "Tijeras"], ["Rideau", "Curtain", "Cortina"]] },
    { hint: ["Souvent à piles", "Often needs batteries", "Suele llevar pilas"], words: [
      ["Horloge", "Clock", "Reloj"], ["Télécommande", "Remote", "Control remoto"]] },
  ] },
  { id: "b-countries", fr: "Pays", en: "Countries", es: "Países", groups: [
    { hint: ["Hivers froids", "Cold winters", "Inviernos fríos"], words: [
      ["Canada", "Canada", "Canadá"], ["Islande", "Iceland", "Islandia"], ["Russie", "Russia", "Rusia"]] },
    { hint: ["Voyage en Europe", "Trip to Europe", "Viaje a Europa"], words: [
      ["France", "France", "Francia"], ["Italie", "Italy", "Italia"], ["Espagne", "Spain", "España"], ["Allemagne", "Germany", "Alemania"], ["Grèce", "Greece", "Grecia"]] },
    { hint: ["Très loin à l'est", "Far to the east", "Muy al este"], words: [
      ["Japon", "Japan", "Japón"], ["Chine", "China", "China"], ["Inde", "India", "India"], ["Corée du Sud", "South Korea", "Corea del Sur"]] },
    { hint: ["Fou de soccer", "Crazy about soccer", "Loco por el fútbol"], words: [
      ["Brésil", "Brazil", "Brasil"], ["Colombie", "Colombia", "Colombia"], ["Argentine", "Argentina", "Argentina"]] },
    { hint: ["Soleil et musique", "Sun and music", "Sol y música"], words: [
      ["Mexique", "Mexico", "México"], ["Haïti", "Haiti", "Haití"]] },
    { hint: ["Il y a un désert", "There's a desert", "Hay un desierto"], words: [
      ["Égypte", "Egypt", "Egipto"], ["Australie", "Australia", "Australia"], ["Maroc", "Morocco", "Marruecos"]] },
  ] },
  { id: "b-transport", fr: "Transport", en: "Transport", es: "Transporte", groups: [
    { hint: ["Belle vue", "Nice view", "Buena vista"], words: [
      ["Avion", "Airplane", "Avión"], ["Hélicoptère", "Helicopter", "Helicóptero"], ["Fusée", "Rocket", "Cohete"], ["Montgolfière", "Hot-air balloon", "Globo aerostático"], ["Téléphérique", "Cable car", "Teleférico"]] },
    { hint: ["Question d'équilibre", "All about balance", "Cuestión de equilibrio"], words: [
      ["Vélo", "Bicycle", "Bicicleta"], ["Trottinette", "Scooter", "Scooter"], ["Planche à roulettes", "Skateboard", "Patineta"]] },
    { hint: ["On paie pour monter", "You pay to ride", "Pagas para subir"], words: [
      ["Autobus", "Bus", "Autobús"], ["Train", "Train", "Tren"], ["Taxi", "Taxi", "Taxi"]] },
    { hint: ["Ça peut couler", "It can sink", "Se puede hundir"], words: [
      ["Bateau", "Boat", "Barco"], ["Sous-marin", "Submarine", "Submarino"], ["Canot", "Canoe", "Canoa"], ["Traversier", "Ferry", "Ferry"]] },
    { hint: ["Bruyant et rapide", "Loud and fast", "Ruidoso y rápido"], words: [
      ["Motoneige", "Snowmobile", "Moto de nieve"], ["Moto", "Motorcycle", "Motocicleta"]] },
    { hint: ["Sert au travail", "Used for work", "Sirve para trabajar"], words: [
      ["Ambulance", "Ambulance", "Ambulancia"], ["Camion", "Truck", "Camión"], ["Tracteur", "Tractor", "Tractor"]] },
  ] },
  { id: "b-clothes", fr: "Vêtements", en: "Clothing", es: "Ropa", groups: [
    { hint: ["Journée froide", "Cold day", "Día frío"], words: [
      ["Tuque", "Beanie", "Gorro de lana"], ["Mitaines", "Mittens", "Mitones"], ["Bottes", "Boots", "Botas"], ["Écharpe", "Scarf", "Bufanda"], ["Manteau", "Coat", "Abrigo"], ["Gants", "Gloves", "Guantes"]] },
    { hint: ["Confortable", "Comfortable", "Cómodo"], words: [
      ["Pyjama", "Pajamas", "Pijama"], ["Chaussettes", "Socks", "Calcetines"], ["Kangourou (hoodie)", "Hoodie", "Sudadera con capucha"]] },
    { hint: ["Grande occasion", "Special occasion", "Ocasión especial"], words: [
      ["Cravate", "Tie", "Corbata"], ["Robe", "Dress", "Vestido"], ["Costume", "Suit", "Traje"]] },
    { hint: ["Autour de la taille", "Around the waist", "En la cintura"], words: [
      ["Jeans", "Jeans", "Jeans"], ["Ceinture", "Belt", "Cinturón"]] },
    { hint: ["Journée ensoleillée", "Sunny day", "Día soleado"], words: [
      ["Casquette", "Cap", "Gorra"], ["Maillot de bain", "Swimsuit", "Traje de baño"], ["Lunettes de soleil", "Sunglasses", "Gafas de sol"], ["Sandales", "Sandals", "Sandalias"]] },
    { hint: ["Pour le travail", "For work", "Para el trabajo"], words: [
      ["Tablier", "Apron", "Delantal"], ["Uniforme", "Uniform", "Uniforme"]] },
  ] },
  { id: "b-music", fr: "Instruments de musique", en: "Musical instruments", es: "Instrumentos musicales", groups: [
    { hint: ["Autour du feu", "Around a campfire", "Alrededor de la fogata"], words: [
      ["Guitare", "Guitar", "Guitarra"], ["Ukulélé", "Ukulele", "Ukelele"], ["Harmonica", "Harmonica", "Armónica"], ["Banjo", "Banjo", "Banjo"]] },
    { hint: ["Doigts agiles", "Fast fingers", "Dedos ágiles"], words: [
      ["Piano", "Piano", "Piano"], ["Accordéon", "Accordion", "Acordeón"], ["Synthétiseur", "Synthesizer", "Sintetizador"]] },
    { hint: ["Donne le rythme", "Keeps the rhythm", "Marca el ritmo"], words: [
      ["Batterie", "Drums", "Batería"], ["Tambourin", "Tambourine", "Pandereta"], ["Xylophone", "Xylophone", "Xilófono"], ["Cuillères", "Spoons", "Cucharas"]] },
    { hint: ["Soirée élégante", "Elegant evening", "Noche elegante"], words: [
      ["Violon", "Violin", "Violín"], ["Harpe", "Harp", "Arpa"], ["Violoncelle", "Cello", "Violonchelo"]] },
    { hint: ["Bons poumons", "Good lungs", "Buenos pulmones"], words: [
      ["Trompette", "Trumpet", "Trompeta"], ["Flûte", "Flute", "Flauta"], ["Saxophone", "Saxophone", "Saxofón"], ["Clarinette", "Clarinet", "Clarinete"], ["Trombone", "Trombone", "Trombón"], ["Cornemuse", "Bagpipes", "Gaita"]] },
  ] },
  { id: "b-tech", fr: "Informatique", en: "Tech", es: "Informática", groups: [
    { hint: ["Sur un bureau", "On a desk", "En un escritorio"], words: [
      ["Clavier", "Keyboard", "Teclado"], ["Souris", "Mouse", "Ratón"], ["Imprimante", "Printer", "Impresora"], ["Écran", "Monitor", "Monitor"]] },
    { hint: ["Connexion", "Connection", "Conexión"], words: [
      ["Routeur", "Router", "Router"], ["Wi-Fi", "Wi-Fi", "Wi-Fi"], ["Câble", "Cable", "Cable"]] },
    { hint: ["Protection", "Protection", "Protección"], words: [
      ["Mot de passe", "Password", "Contraseña"], ["Pare-feu", "Firewall", "Cortafuegos"]] },
    { hint: ["Mauvaise nouvelle", "Bad news", "Mala noticia"], words: [
      ["Virus", "Virus", "Virus"], ["Bogue", "Bug", "Error (bug)"]] },
    { hint: ["Garde des choses", "Keeps things", "Guarda cosas"], words: [
      ["Base de données", "Database", "Base de datos"], ["Serveur", "Server", "Servidor"], ["Clé USB", "USB stick", "Memoria USB"], ["Nuage (cloud)", "Cloud", "Nube"], ["Disque dur", "Hard drive", "Disco duro"]] },
    { hint: ["Trop de notifications", "Too many notifications", "Demasiadas notificaciones"], words: [
      ["Courriel", "Email", "Correo electrónico"], ["Téléphone intelligent", "Smartphone", "Teléfono inteligente"]] },
    { hint: ["Technologie chère", "Expensive technology", "Tecnología cara"], words: [
      ["Carte graphique", "Graphics card", "Tarjeta gráfica"], ["Robot", "Robot", "Robot"]] },
  ] },
  { id: "b-quebec", fr: "Québec", en: "Quebec", es: "Quebec", groups: [
    { hint: ["Tradition du printemps", "Spring tradition", "Tradición de primavera"], words: [
      ["Cabane à sucre", "Sugar shack", "Cabaña de azúcar"], ["Tire sur la neige", "Maple taffy", "Caramelo de arce en la nieve"]] },
    { hint: ["Édifice célèbre", "Famous building", "Edificio famoso"], words: [
      ["Château Frontenac", "Château Frontenac", "Château Frontenac"], ["Stade olympique", "Olympic Stadium", "Estadio Olímpico"]] },
    { hint: ["Hiver", "Winter", "Invierno"], words: [
      ["Bonhomme Carnaval", "Bonhomme Carnaval", "Bonhomme Carnaval"], ["Déneigeuse", "Snowplow", "Quitanieves"], ["Igloo", "Igloo", "Iglú"]] },
    { hint: ["Vie de tous les jours", "Everyday life", "Vida diaria"], words: [
      ["Dépanneur", "Dépanneur", "Dépanneur"], ["Cégep", "Cégep", "Cégep"], ["Cône orange", "Orange cone", "Cono naranja"], ["Hydro-Québec", "Hydro-Québec", "Hydro-Québec"]] },
    { hint: ["Carte postale", "Postcard view", "Postal"], words: [
      ["Fleuve Saint-Laurent", "St. Lawrence River", "Río San Lorenzo"], ["Mont Royal", "Mount Royal", "Mont Royal"], ["Rocher Percé", "Percé Rock", "Roca Percé"], ["Chute Montmorency", "Montmorency Falls", "Cataratas Montmorency"]] },
    { hint: ["Foule fière", "Proud crowd", "Multitud orgullosa"], words: [
      ["Canadiens", "Canadiens", "Canadiens"], ["Saint-Jean-Baptiste", "Saint-Jean-Baptiste Day", "Fiesta de San Juan Bautista"]] },
    { hint: ["Plat d'ici", "Local dish", "Plato local"], words: [
      ["Tourtière", "Tourtière", "Tourtière"], ["Pâté chinois", "Shepherd's pie", "Pastel de carne y papa (pâté chinois)"], ["Bagel de Montréal", "Montreal bagel", "Bagel de Montreal"]] },
  ] },
];
