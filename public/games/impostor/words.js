// Built-in categories. Each word is [français, English, español].
// To add a built-in category, copy one block and give it a new unique id.
window.BUILTIN = [
  { id: "b-animals", fr: "Animaux", en: "Animals", es: "Animales", words: [
    ["Chat","Cat","Gato"],["Chien","Dog","Perro"],["Éléphant","Elephant","Elefante"],["Girafe","Giraffe","Jirafa"],["Pingouin","Penguin","Pingüino"],
    ["Requin","Shark","Tiburón"],["Castor","Beaver","Castor"],["Orignal","Moose","Alce"],["Raton laveur","Raccoon","Mapache"],["Serpent","Snake","Serpiente"],
    ["Hibou","Owl","Búho"],["Kangourou","Kangaroo","Canguro"],["Dauphin","Dolphin","Delfín"],["Lion","Lion","León"],["Tortue","Turtle","Tortuga"],
    ["Abeille","Bee","Abeja"],["Pieuvre","Octopus","Pulpo"],["Ours polaire","Polar bear","Oso polar"],["Singe","Monkey","Mono"],["Cheval","Horse","Caballo"],
    ["Mouffette","Skunk","Zorrillo"],["Écureuil","Squirrel","Ardilla"],["Crocodile","Crocodile","Cocodrilo"],["Flamant rose","Flamingo","Flamenco"]]},
  { id: "b-food", fr: "Nourriture", en: "Food", es: "Comida", words: [
    ["Pizza","Pizza","Pizza"],["Sushi","Sushi","Sushi"],["Poutine","Poutine","Poutine"],["Banane","Banana","Banana"],["Hamburger","Hamburger","Hamburguesa"],
    ["Spaghetti","Spaghetti","Espagueti"],["Crêpe","Pancake","Panqueque"],["Taco","Taco","Taco"],["Croissant","Croissant","Croissant"],["Fromage","Cheese","Queso"],
    ["Popcorn","Popcorn","Palomitas"],["Chocolat","Chocolate","Chocolate"],["Soupe","Soup","Sopa"],["Ananas","Pineapple","Piña"],["Œuf","Egg","Huevo"],
    ["Hot-dog","Hot dog","Perro caliente"],["Tarte au sucre","Sugar pie","Tarta de azúcar"],["Bagel","Bagel","Bagel"],["Pastèque","Watermelon","Sandía"],["Frites","Fries","Papas fritas"],
    ["Beigne","Donut","Dona"],["Brocoli","Broccoli","Brócoli"],["Sirop d'érable","Maple syrup","Jarabe de arce"],["Riz","Rice","Arroz"]]},
  { id: "b-jobs", fr: "Métiers", en: "Jobs", es: "Profesiones", words: [
    ["Médecin","Doctor","Médico"],["Pompier","Firefighter","Bombero"],["Policier","Police officer","Policía"],["Enseignant","Teacher","Profesor"],["Chef cuisinier","Chef","Chef"],
    ["Pilote","Pilot","Piloto"],["Dentiste","Dentist","Dentista"],["Programmeur","Programmer","Programador"],["Plombier","Plumber","Plomero"],["Astronaute","Astronaut","Astronauta"],
    ["Avocat","Lawyer","Abogado"],["Coiffeur","Hairdresser","Peluquero"],["Agriculteur","Farmer","Agricultor"],["Électricien","Electrician","Electricista"],["Vétérinaire","Veterinarian","Veterinario"],
    ["Journaliste","Journalist","Periodista"],["Photographe","Photographer","Fotógrafo"],["Mécanicien","Mechanic","Mecánico"],["Infirmier","Nurse","Enfermero"],["Magicien","Magician","Mago"]]},
  { id: "b-places", fr: "Lieux", en: "Places", es: "Lugares", words: [
    ["Plage","Beach","Playa"],["Hôpital","Hospital","Hospital"],["Aéroport","Airport","Aeropuerto"],["École","School","Escuela"],["Cinéma","Movie theater","Cine"],
    ["Bibliothèque","Library","Biblioteca"],["Supermarché","Supermarket","Supermercado"],["Zoo","Zoo","Zoológico"],["Musée","Museum","Museo"],["Gym","Gym","Gimnasio"],
    ["Restaurant","Restaurant","Restaurante"],["Prison","Prison","Cárcel"],["Église","Church","Iglesia"],["Camping","Campsite","Campamento"],["Aréna","Arena","Pista de hielo"],
    ["Dépanneur","Convenience store","Tienda de la esquina"],["Parc d'attractions","Amusement park","Parque de diversiones"],["Station de ski","Ski resort","Estación de esquí"],["Métro","Subway","Metro"],["Ferme","Farm","Granja"]]},
  { id: "b-sports", fr: "Sports", en: "Sports", es: "Deportes", words: [
    ["Hockey","Hockey","Hockey"],["Soccer","Soccer","Fútbol"],["Basketball","Basketball","Baloncesto"],["Tennis","Tennis","Tenis"],["Natation","Swimming","Natación"],
    ["Ski","Skiing","Esquí"],["Boxe","Boxing","Boxeo"],["Golf","Golf","Golf"],["Baseball","Baseball","Béisbol"],["Football","Football","Fútbol americano"],
    ["Volleyball","Volleyball","Voleibol"],["Escalade","Climbing","Escalada"],["Planche à neige","Snowboarding","Snowboard"],["Cyclisme","Cycling","Ciclismo"],["Badminton","Badminton","Bádminton"],
    ["Curling","Curling","Curling"],["Patinage artistique","Figure skating","Patinaje artístico"],["Karaté","Karate","Karate"],["Surf","Surfing","Surf"],["Bowling","Bowling","Boliche"]]},
  { id: "b-home", fr: "Objets de la maison", en: "Household objects", es: "Objetos de la casa", words: [
    ["Frigo","Fridge","Refrigerador"],["Brosse à dents","Toothbrush","Cepillo de dientes"],["Canapé","Couch","Sofá"],["Lampe","Lamp","Lámpara"],["Micro-ondes","Microwave","Microondas"],
    ["Oreiller","Pillow","Almohada"],["Miroir","Mirror","Espejo"],["Aspirateur","Vacuum","Aspiradora"],["Parapluie","Umbrella","Paraguas"],["Horloge","Clock","Reloj"],
    ["Télécommande","Remote","Control remoto"],["Grille-pain","Toaster","Tostadora"],["Douche","Shower","Ducha"],["Ciseaux","Scissors","Tijeras"],["Balai","Broom","Escoba"],
    ["Lave-vaisselle","Dishwasher","Lavavajillas"],["Rideau","Curtain","Cortina"],["Bougie","Candle","Vela"],["Tapis","Rug","Alfombra"],["Cafetière","Coffee maker","Cafetera"]]},
  { id: "b-countries", fr: "Pays", en: "Countries", es: "Países", words: [
    ["Canada","Canada","Canadá"],["France","France","Francia"],["Japon","Japan","Japón"],["Brésil","Brazil","Brasil"],["Mexique","Mexico","México"],
    ["Italie","Italy","Italia"],["Égypte","Egypt","Egipto"],["Australie","Australia","Australia"],["Chine","China","China"],["Inde","India","India"],
    ["Espagne","Spain","España"],["Colombie","Colombia","Colombia"],["Allemagne","Germany","Alemania"],["Grèce","Greece","Grecia"],["Maroc","Morocco","Marruecos"],
    ["Islande","Iceland","Islandia"],["Haïti","Haiti","Haití"],["Russie","Russia","Rusia"],["Argentine","Argentina","Argentina"],["Corée du Sud","South Korea","Corea del Sur"]]},
  { id: "b-transport", fr: "Transport", en: "Transport", es: "Transporte", words: [
    ["Avion","Airplane","Avión"],["Vélo","Bicycle","Bicicleta"],["Autobus","Bus","Autobús"],["Train","Train","Tren"],["Bateau","Boat","Barco"],
    ["Hélicoptère","Helicopter","Helicóptero"],["Motoneige","Snowmobile","Moto de nieve"],["Trottinette","Scooter","Scooter"],["Fusée","Rocket","Cohete"],["Taxi","Taxi","Taxi"],
    ["Sous-marin","Submarine","Submarino"],["Canot","Canoe","Canoa"],["Ambulance","Ambulance","Ambulancia"],["Montgolfière","Hot-air balloon","Globo aerostático"],["Camion","Truck","Camión"],
    ["Moto","Motorcycle","Motocicleta"],["Tracteur","Tractor","Tractor"],["Planche à roulettes","Skateboard","Patineta"],["Téléphérique","Cable car","Teleférico"],["Traversier","Ferry","Ferry"]]},
  { id: "b-clothes", fr: "Vêtements", en: "Clothing", es: "Ropa", words: [
    ["Tuque","Beanie","Gorro de lana"],["Mitaines","Mittens","Mitones"],["Jeans","Jeans","Jeans"],["Cravate","Tie","Corbata"],["Pyjama","Pajamas","Pijama"],
    ["Bottes","Boots","Botas"],["Écharpe","Scarf","Bufanda"],["Casquette","Cap","Gorra"],["Robe","Dress","Vestido"],["Maillot de bain","Swimsuit","Traje de baño"],
    ["Chaussettes","Socks","Calcetines"],["Manteau","Coat","Abrigo"],["Ceinture","Belt","Cinturón"],["Lunettes de soleil","Sunglasses","Gafas de sol"],["Kangourou (hoodie)","Hoodie","Sudadera con capucha"],
    ["Sandales","Sandals","Sandalias"],["Tablier","Apron","Delantal"],["Gants","Gloves","Guantes"],["Uniforme","Uniform","Uniforme"],["Costume","Suit","Traje"]]},
  { id: "b-music", fr: "Instruments de musique", en: "Musical instruments", es: "Instrumentos musicales", words: [
    ["Guitare","Guitar","Guitarra"],["Piano","Piano","Piano"],["Batterie","Drums","Batería"],["Violon","Violin","Violín"],["Trompette","Trumpet","Trompeta"],
    ["Flûte","Flute","Flauta"],["Saxophone","Saxophone","Saxofón"],["Harpe","Harp","Arpa"],["Accordéon","Accordion","Acordeón"],["Ukulélé","Ukulele","Ukelele"],
    ["Violoncelle","Cello","Violonchelo"],["Harmonica","Harmonica","Armónica"],["Tambourin","Tambourine","Pandereta"],["Xylophone","Xylophone","Xilófono"],["Clarinette","Clarinet","Clarinete"],
    ["Cuillères","Spoons","Cucharas"],["Banjo","Banjo","Banjo"],["Synthétiseur","Synthesizer","Sintetizador"],["Trombone","Trombone","Trombón"],["Cornemuse","Bagpipes","Gaita"]]},
  { id: "b-tech", fr: "Informatique", en: "Tech", es: "Informática", words: [
    ["Clavier","Keyboard","Teclado"],["Souris","Mouse","Ratón"],["Routeur","Router","Router"],["Mot de passe","Password","Contraseña"],["Virus","Virus","Virus"],
    ["Pare-feu","Firewall","Cortafuegos"],["Base de données","Database","Base de datos"],["Serveur","Server","Servidor"],["Clé USB","USB stick","Memoria USB"],["Imprimante","Printer","Impresora"],
    ["Écran","Monitor","Monitor"],["Wi-Fi","Wi-Fi","Wi-Fi"],["Carte graphique","Graphics card","Tarjeta gráfica"],["Courriel","Email","Correo electrónico"],["Bogue","Bug","Error (bug)"],
    ["Nuage (cloud)","Cloud","Nube"],["Téléphone intelligent","Smartphone","Teléfono inteligente"],["Câble","Cable","Cable"],["Disque dur","Hard drive","Disco duro"],["Robot","Robot","Robot"]]},
  { id: "b-quebec", fr: "Québec", en: "Quebec", es: "Quebec", words: [
    ["Cabane à sucre","Sugar shack","Cabaña de azúcar"],["Château Frontenac","Château Frontenac","Château Frontenac"],["Bonhomme Carnaval","Bonhomme Carnaval","Bonhomme Carnaval"],["Tire sur la neige","Maple taffy","Caramelo de arce en la nieve"],["Dépanneur","Dépanneur","Dépanneur"],
    ["Stade olympique","Olympic Stadium","Estadio Olímpico"],["Fleuve Saint-Laurent","St. Lawrence River","Río San Lorenzo"],["Canadiens","Canadiens","Canadiens"],["Tourtière","Tourtière","Tourtière"],["Mont Royal","Mount Royal","Mont Royal"],
    ["Cégep","Cégep","Cégep"],["Déneigeuse","Snowplow","Quitanieves"],["Saint-Jean-Baptiste","Saint-Jean-Baptiste Day","Fiesta de San Juan Bautista"],["Pâté chinois","Shepherd's pie","Pastel de carne y papa (pâté chinois)"],["Rocher Percé","Percé Rock","Roca Percé"],
    ["Cône orange","Orange cone","Cono naranja"],["Hydro-Québec","Hydro-Québec","Hydro-Québec"],["Bagel de Montréal","Montreal bagel","Bagel de Montreal"],["Chute Montmorency","Montmorency Falls","Cataratas Montmorency"],["Igloo","Igloo","Iglú"]]},
];
