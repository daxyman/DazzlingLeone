// Built-in categories. Each word is [français, English].
// To add a built-in category, copy one block and give it a new unique id.
window.BUILTIN = [
  { id: "b-animals", fr: "Animaux", en: "Animals", words: [
    ["Chat","Cat"],["Chien","Dog"],["Éléphant","Elephant"],["Girafe","Giraffe"],["Pingouin","Penguin"],
    ["Requin","Shark"],["Castor","Beaver"],["Orignal","Moose"],["Raton laveur","Raccoon"],["Serpent","Snake"],
    ["Hibou","Owl"],["Kangourou","Kangaroo"],["Dauphin","Dolphin"],["Lion","Lion"],["Tortue","Turtle"],
    ["Abeille","Bee"],["Pieuvre","Octopus"],["Ours polaire","Polar bear"],["Singe","Monkey"],["Cheval","Horse"],
    ["Mouffette","Skunk"],["Écureuil","Squirrel"],["Crocodile","Crocodile"],["Flamant rose","Flamingo"]]},
  { id: "b-food", fr: "Nourriture", en: "Food", words: [
    ["Pizza","Pizza"],["Sushi","Sushi"],["Poutine","Poutine"],["Banane","Banana"],["Hamburger","Hamburger"],
    ["Spaghetti","Spaghetti"],["Crêpe","Pancake"],["Taco","Taco"],["Croissant","Croissant"],["Fromage","Cheese"],
    ["Popcorn","Popcorn"],["Chocolat","Chocolate"],["Soupe","Soup"],["Ananas","Pineapple"],["Œuf","Egg"],
    ["Hot-dog","Hot dog"],["Tarte au sucre","Sugar pie"],["Bagel","Bagel"],["Pastèque","Watermelon"],["Frites","Fries"],
    ["Beigne","Donut"],["Brocoli","Broccoli"],["Sirop d'érable","Maple syrup"],["Riz","Rice"]]},
  { id: "b-jobs", fr: "Métiers", en: "Jobs", words: [
    ["Médecin","Doctor"],["Pompier","Firefighter"],["Policier","Police officer"],["Enseignant","Teacher"],["Chef cuisinier","Chef"],
    ["Pilote","Pilot"],["Dentiste","Dentist"],["Programmeur","Programmer"],["Plombier","Plumber"],["Astronaute","Astronaut"],
    ["Avocat","Lawyer"],["Coiffeur","Hairdresser"],["Agriculteur","Farmer"],["Électricien","Electrician"],["Vétérinaire","Veterinarian"],
    ["Journaliste","Journalist"],["Photographe","Photographer"],["Mécanicien","Mechanic"],["Infirmier","Nurse"],["Magicien","Magician"]]},
  { id: "b-places", fr: "Lieux", en: "Places", words: [
    ["Plage","Beach"],["Hôpital","Hospital"],["Aéroport","Airport"],["École","School"],["Cinéma","Movie theater"],
    ["Bibliothèque","Library"],["Supermarché","Supermarket"],["Zoo","Zoo"],["Musée","Museum"],["Gym","Gym"],
    ["Restaurant","Restaurant"],["Prison","Prison"],["Église","Church"],["Camping","Campsite"],["Aréna","Arena"],
    ["Dépanneur","Convenience store"],["Parc d'attractions","Amusement park"],["Station de ski","Ski resort"],["Métro","Subway"],["Ferme","Farm"]]},
  { id: "b-sports", fr: "Sports", en: "Sports", words: [
    ["Hockey","Hockey"],["Soccer","Soccer"],["Basketball","Basketball"],["Tennis","Tennis"],["Natation","Swimming"],
    ["Ski","Skiing"],["Boxe","Boxing"],["Golf","Golf"],["Baseball","Baseball"],["Football","Football"],
    ["Volleyball","Volleyball"],["Escalade","Climbing"],["Planche à neige","Snowboarding"],["Cyclisme","Cycling"],["Badminton","Badminton"],
    ["Curling","Curling"],["Patinage artistique","Figure skating"],["Karaté","Karate"],["Surf","Surfing"],["Bowling","Bowling"]]},
  { id: "b-home", fr: "Objets de la maison", en: "Household objects", words: [
    ["Frigo","Fridge"],["Brosse à dents","Toothbrush"],["Canapé","Couch"],["Lampe","Lamp"],["Micro-ondes","Microwave"],
    ["Oreiller","Pillow"],["Miroir","Mirror"],["Aspirateur","Vacuum"],["Parapluie","Umbrella"],["Horloge","Clock"],
    ["Télécommande","Remote"],["Grille-pain","Toaster"],["Douche","Shower"],["Ciseaux","Scissors"],["Balai","Broom"],
    ["Lave-vaisselle","Dishwasher"],["Rideau","Curtain"],["Bougie","Candle"],["Tapis","Rug"],["Cafetière","Coffee maker"]]},
  { id: "b-countries", fr: "Pays", en: "Countries", words: [
    ["Canada","Canada"],["France","France"],["Japon","Japan"],["Brésil","Brazil"],["Mexique","Mexico"],
    ["Italie","Italy"],["Égypte","Egypt"],["Australie","Australia"],["Chine","China"],["Inde","India"],
    ["Espagne","Spain"],["Colombie","Colombia"],["Allemagne","Germany"],["Grèce","Greece"],["Maroc","Morocco"],
    ["Islande","Iceland"],["Haïti","Haiti"],["Russie","Russia"],["Argentine","Argentina"],["Corée du Sud","South Korea"]]},
  { id: "b-transport", fr: "Transport", en: "Transport", words: [
    ["Avion","Airplane"],["Vélo","Bicycle"],["Autobus","Bus"],["Train","Train"],["Bateau","Boat"],
    ["Hélicoptère","Helicopter"],["Motoneige","Snowmobile"],["Trottinette","Scooter"],["Fusée","Rocket"],["Taxi","Taxi"],
    ["Sous-marin","Submarine"],["Canot","Canoe"],["Ambulance","Ambulance"],["Montgolfière","Hot-air balloon"],["Camion","Truck"],
    ["Moto","Motorcycle"],["Tracteur","Tractor"],["Planche à roulettes","Skateboard"],["Téléphérique","Cable car"],["Traversier","Ferry"]]},
  { id: "b-clothes", fr: "Vêtements", en: "Clothing", words: [
    ["Tuque","Beanie"],["Mitaines","Mittens"],["Jeans","Jeans"],["Cravate","Tie"],["Pyjama","Pajamas"],
    ["Bottes","Boots"],["Écharpe","Scarf"],["Casquette","Cap"],["Robe","Dress"],["Maillot de bain","Swimsuit"],
    ["Chaussettes","Socks"],["Manteau","Coat"],["Ceinture","Belt"],["Lunettes de soleil","Sunglasses"],["Kangourou (hoodie)","Hoodie"],
    ["Sandales","Sandals"],["Tablier","Apron"],["Gants","Gloves"],["Uniforme","Uniform"],["Costume","Suit"]]},
  { id: "b-music", fr: "Instruments de musique", en: "Musical instruments", words: [
    ["Guitare","Guitar"],["Piano","Piano"],["Batterie","Drums"],["Violon","Violin"],["Trompette","Trumpet"],
    ["Flûte","Flute"],["Saxophone","Saxophone"],["Harpe","Harp"],["Accordéon","Accordion"],["Ukulélé","Ukulele"],
    ["Violoncelle","Cello"],["Harmonica","Harmonica"],["Tambourin","Tambourine"],["Xylophone","Xylophone"],["Clarinette","Clarinet"],
    ["Cuillères","Spoons"],["Banjo","Banjo"],["Synthétiseur","Synthesizer"],["Trombone","Trombone"],["Cornemuse","Bagpipes"]]},
  { id: "b-tech", fr: "Informatique", en: "Tech", words: [
    ["Clavier","Keyboard"],["Souris","Mouse"],["Routeur","Router"],["Mot de passe","Password"],["Virus","Virus"],
    ["Pare-feu","Firewall"],["Base de données","Database"],["Serveur","Server"],["Clé USB","USB stick"],["Imprimante","Printer"],
    ["Écran","Monitor"],["Wi-Fi","Wi-Fi"],["Carte graphique","Graphics card"],["Courriel","Email"],["Bogue","Bug"],
    ["Nuage (cloud)","Cloud"],["Téléphone intelligent","Smartphone"],["Câble","Cable"],["Disque dur","Hard drive"],["Robot","Robot"]]},
  { id: "b-quebec", fr: "Québec", en: "Quebec", words: [
    ["Cabane à sucre","Sugar shack"],["Château Frontenac","Château Frontenac"],["Bonhomme Carnaval","Bonhomme Carnaval"],["Tire sur la neige","Maple taffy"],["Dépanneur","Dépanneur"],
    ["Stade olympique","Olympic Stadium"],["Fleuve Saint-Laurent","St. Lawrence River"],["Canadiens","Canadiens"],["Tourtière","Tourtière"],["Mont Royal","Mount Royal"],
    ["Cégep","Cégep"],["Déneigeuse","Snowplow"],["Saint-Jean-Baptiste","Saint-Jean-Baptiste Day"],["Pâté chinois","Shepherd's pie"],["Rocher Percé","Percé Rock"],
    ["Cône orange","Orange cone"],["Hydro-Québec","Hydro-Québec"],["Bagel de Montréal","Montreal bagel"],["Chute Montmorency","Montmorency Falls"],["Igloo","Igloo"]]},
];
