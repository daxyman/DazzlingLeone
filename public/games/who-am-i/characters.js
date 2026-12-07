// Character pool for "Who Am I?".
//
// Each category has groups. A group is a show / movie / profession ("from") and its characters.
// Only the host sees "from": it helps them answer questions.
//
// A name is either:
//   "Goku"                                   same name in every language
//   L("Bob l'éponge", "SpongeBob", "Bob Esponja")   different names: French, English, Spanish
//
// To add a character: add its name to a group, or copy a whole { from, names } block.
// The English name must be unique inside its category (it is used as the character's id).
"use strict";
const L = (fr, en, es) => ({ fr, en, es });

window.CHARACTERS = [
  { id: "cartoon", emoji: "📺", name: L("Dessins animés", "Cartoons", "Dibujos animados"), groups: [
    { from: L("Les Simpson", "The Simpsons", "Los Simpson"), names: [
      L("Homer Simpson", "Homer Simpson", "Homero Simpson"), "Bart Simpson", "Lisa Simpson", "Marge Simpson"] },
    { from: L("Bob l'éponge", "SpongeBob SquarePants", "Bob Esponja"), names: [
      L("Bob l'éponge", "SpongeBob", "Bob Esponja"), L("Patrick", "Patrick Star", "Patricio Estrella"),
      L("Carlo", "Squidward", "Calamardo"), L("Capitaine Krabs", "Mr. Krabs", "Don Cangrejo")] },
    { from: "Looney Tunes", names: [
      "Bugs Bunny", L("Daffy Duck", "Daffy Duck", "Pato Lucas"), L("Titi", "Tweety", "Piolín")] },
    { from: L("Tom et Jerry", "Tom and Jerry", "Tom y Jerry"), names: ["Tom", "Jerry"] },
    { from: "Disney", names: [
      "Mickey Mouse", L("Donald Duck", "Donald Duck", "Pato Donald"), L("Dingo", "Goofy", "Goofy (Tribilín)"),
      L("Winnie l'ourson", "Winnie the Pooh", "Winnie Pooh"), "Peter Pan", L("Pinocchio", "Pinocchio", "Pinocho"),
      L("Cendrillon", "Cinderella", "Cenicienta"), L("Blanche-Neige", "Snow White", "Blancanieves"),
      L("Ariel (La Petite Sirène)", "Ariel (The Little Mermaid)", "Ariel (La Sirenita)"),
      L("Aladdin", "Aladdin", "Aladdín"), "Stitch"] },
    { from: L("Le Roi lion", "The Lion King", "El rey león"), names: ["Simba"] },
    { from: L("La Reine des neiges", "Frozen", "Frozen"), names: ["Elsa", "Olaf"] },
    { from: L("Histoire de jouets", "Toy Story", "Toy Story"), names: ["Woody", L("Buzz l'Éclair", "Buzz Lightyear", "Buzz Lightyear")] },
    { from: "Pixar", names: [
      "Nemo", "Dory", L("Flash McQueen", "Lightning McQueen", "Rayo McQueen"),
      L("M. Incroyable", "Mr. Incredible", "Mr. Increíble")] },
    { from: "Shrek", names: ["Shrek", L("L'Âne", "Donkey", "Burro"), L("Le Chat potté", "Puss in Boots", "El Gato con Botas")] },
    { from: "Kung Fu Panda", names: ["Po"] },
    { from: L("Détestable moi", "Despicable Me", "Mi villano favorito"), names: ["Gru", L("Un Minion", "A Minion", "Un Minion")] },
    { from: L("Scooby-Doo", "Scooby-Doo", "Scooby-Doo"), names: ["Scooby-Doo", L("Sammy", "Shaggy", "Shaggy")] },
    { from: L("Family Guy (Les Griffin)", "Family Guy", "Padre de familia"), names: ["Peter Griffin", "Stewie Griffin"] },
    { from: "South Park", names: ["Eric Cartman", "Kenny"] },
    { from: L("Rick et Morty", "Rick and Morty", "Rick y Morty"), names: ["Rick Sanchez", "Morty Smith"] },
    { from: L("Les Pierrafeu", "The Flintstones", "Los Picapiedra"), names: [L("Fred Caillou", "Fred Flintstone", "Pedro Picapiedra")] },
    { from: L("Phinéas et Ferb", "Phineas and Ferb", "Phineas y Ferb"), names: [
      L("Perry l'ornithorynque", "Perry the Platypus", "Perry el ornitorrinco"), "Dr. Doofenshmirtz"] },
    { from: "Avatar", names: ["Aang"] },
    { from: "Cartoon Network", names: ["Ben 10", L("Finn (Adventure Time)", "Finn (Adventure Time)", "Finn (Hora de aventura)")] },
    { from: L("Bandes dessinées", "Comics", "Cómics"), names: [
      "Garfield", "Snoopy", "Popeye", L("Astérix", "Asterix", "Astérix"), L("Obélix", "Obelix", "Obélix"), L("Tintin", "Tintin", "Tintín"),
      L("Le Grand Schtroumpf", "Papa Smurf", "Papá Pitufo"), L("La Panthère rose", "The Pink Panther", "La Pantera Rosa")] },
    { from: L("Superhéros", "Superheroes", "Superhéroes"), names: [
      "Batman", "Superman", "Spider-Man", L("Le Joker", "The Joker", "El Joker (Guasón)")] },
    { from: L("Émissions pour enfants", "Kids' shows", "Series infantiles"), names: [
      L("Dora l'exploratrice", "Dora the Explorer", "Dora la exploradora"), "Peppa Pig", "Bluey"] },
  ] },

  { id: "anime", emoji: "🍥", name: L("Anime", "Anime", "Anime"), groups: [
    { from: "Dragon Ball", names: [
      "Goku", "Vegeta", "Gohan", "Piccolo", L("Freezer", "Frieza", "Freezer"), L("Tortue Géniale", "Master Roshi", "Maestro Roshi")] },
    { from: "Naruto", names: ["Naruto Uzumaki", "Sasuke Uchiha", "Sakura Haruno", "Kakashi Hatake", "Itachi Uchiha"] },
    { from: "One Piece", names: ["Monkey D. Luffy", "Roronoa Zoro", "Nami", "Sanji", "Tony Tony Chopper"] },
    { from: "Pokémon", names: [
      "Pikachu", L("Sacha", "Ash Ketchum", "Ash Ketchum"), L("Dracaufeu", "Charizard", "Charizard"),
      L("Miaouss", "Meowth", "Meowth"), "Mewtwo"] },
    { from: "Death Note", names: ["Light Yagami", "L", "Ryuk"] },
    { from: L("L'Attaque des Titans", "Attack on Titan", "Ataque a los titanes"), names: ["Eren Yeager", "Mikasa Ackerman", "Levi Ackerman"] },
    { from: "Demon Slayer", names: ["Tanjiro Kamado", "Nezuko Kamado", "Zenitsu", "Inosuke"] },
    { from: "Jujutsu Kaisen", names: ["Satoru Gojo", "Yuji Itadori", "Sukuna"] },
    { from: "My Hero Academia", names: ["Deku (Izuku Midoriya)", "Katsuki Bakugo", "All Might", "Shoto Todoroki"] },
    { from: "One Punch Man", names: ["Saitama", "Genos"] },
    { from: "Hunter x Hunter", names: ["Gon Freecss", "Killua Zoldyck", "Hisoka"] },
    { from: "Fullmetal Alchemist", names: ["Edward Elric", "Alphonse Elric"] },
    { from: "Spy x Family", names: ["Anya Forger", "Loid Forger", "Yor Forger"] },
    { from: "Chainsaw Man", names: ["Denji (Chainsaw Man)", "Power", "Pochita"] },
    { from: "JoJo's Bizarre Adventure", names: ["Jotaro Kujo", "Dio Brando"] },
    { from: "Studio Ghibli", names: ["Totoro", L("Sans-Visage", "No-Face", "Sin Cara"), L("Kiki la petite sorcière", "Kiki", "Kiki")] },
    { from: "Yu-Gi-Oh!", names: ["Yugi Muto", "Seto Kaiba"] },
    { from: "Sailor Moon", names: ["Sailor Moon"] },
    { from: "Bleach", names: ["Ichigo Kurosaki"] },
    { from: "Tokyo Ghoul", names: ["Ken Kaneki"] },
    { from: "Solo Leveling", names: ["Sung Jinwoo"] },
    { from: "Code Geass", names: ["Lelouch"] },
    { from: "Cowboy Bebop", names: ["Spike Spiegel"] },
    { from: "Neon Genesis Evangelion", names: ["Shinji Ikari"] },
    { from: L("Olive et Tom", "Captain Tsubasa", "Supercampeones"), names: [L("Olivier Atton", "Tsubasa Ozora", "Oliver Atom")] },
    { from: L("Les Chevaliers du Zodiaque", "Saint Seiya", "Los Caballeros del Zodiaco"), names: ["Seiya"] },
    { from: "Doraemon", names: ["Doraemon"] },
    { from: "Inuyasha", names: ["Inuyasha"] },
  ] },

  { id: "irl", emoji: "🌍", name: L("Vraies personnes", "Real people (IRL)", "Personas reales"), groups: [
    { from: L("Chanteur / chanteuse", "Singer", "Cantante"), names: [
      "Michael Jackson", "Taylor Swift", "Beyoncé", "Rihanna", "Céline Dion", "Shakira", "Bad Bunny", "Lady Gaga",
      "Justin Bieber", "Ariana Grande", "Elvis Presley", "Freddie Mercury", "Bob Marley", "Madonna", "Adele",
      "The Weeknd", "Billie Eilish", "Bruno Mars"] },
    { from: L("Rappeur / rappeuse", "Rapper", "Rapero / rapera"), names: [
      "Eminem", "Drake", "Snoop Dogg", "Kanye West", "Kendrick Lamar", "Travis Scott", "Nicki Minaj", "Tupac Shakur"] },
    { from: L("Acteur / actrice", "Actor / actress", "Actor / actriz"), names: [
      "Leonardo DiCaprio", "Will Smith", "Dwayne \"The Rock\" Johnson", "Tom Cruise", "Johnny Depp", "Keanu Reeves",
      "Brad Pitt", "Angelina Jolie", "Zendaya", "Scarlett Johansson", "Ryan Reynolds", "Jackie Chan",
      "Arnold Schwarzenegger", "Morgan Freeman", "Jim Carrey", "Marilyn Monroe", "Charlie Chaplin"] },
    { from: L("Humoriste / animateur", "Comedian / TV host", "Comediante / presentador"), names: [
      "Kevin Hart", "Rowan Atkinson (Mr. Bean)", "Oprah Winfrey", "Gordon Ramsay"] },
    { from: L("Soccer", "Soccer", "Fútbol"), names: [
      "Lionel Messi", "Cristiano Ronaldo", "Neymar", "Kylian Mbappé", L("Pelé", "Pelé", "Pelé"), "Diego Maradona", "David Beckham"] },
    { from: L("Basketball", "Basketball", "Baloncesto"), names: [
      "Michael Jordan", "LeBron James", "Kobe Bryant", "Stephen Curry", "Shaquille O'Neal"] },
    { from: L("Hockey", "Hockey", "Hockey"), names: ["Wayne Gretzky", "Sidney Crosby", "Connor McDavid"] },
    { from: L("Autre sport", "Other sports", "Otros deportes"), names: [
      "Usain Bolt", "Muhammad Ali", "Mike Tyson", "Serena Williams", "Tiger Woods", "Conor McGregor", "John Cena", "Lewis Hamilton"] },
    { from: L("Créateur web", "Online creator", "Creador de contenido"), names: ["MrBeast", "PewDiePie", "IShowSpeed", "Kai Cenat"] },
    { from: L("Technologie / affaires", "Tech / business", "Tecnología / negocios"), names: [
      "Elon Musk", "Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Jeff Bezos", "Kim Kardashian"] },
    { from: L("Scientifique", "Scientist", "Científico / científica"), names: [
      "Albert Einstein", "Isaac Newton", "Marie Curie", "Stephen Hawking", "Nikola Tesla"] },
    { from: L("Artiste / écrivain", "Artist / writer", "Artista / escritor"), names: [
      L("Léonard de Vinci", "Leonardo da Vinci", "Leonardo da Vinci"), "Pablo Picasso", "Vincent van Gogh", "Frida Kahlo",
      "William Shakespeare", "Mozart"] },
    { from: L("Histoire / politique", "History / politics", "Historia / política"), names: [
      L("Napoléon Bonaparte", "Napoleon Bonaparte", "Napoleón Bonaparte"), L("Cléopâtre", "Cleopatra", "Cleopatra"),
      L("Jules César", "Julius Caesar", "Julio César"), L("Christophe Colomb", "Christopher Columbus", "Cristóbal Colón"),
      "Martin Luther King Jr.", "Nelson Mandela", "Gandhi", L("Élisabeth II", "Queen Elizabeth II", "Isabel II"),
      "Barack Obama", "Donald Trump", "Justin Trudeau"] },
  ] },
];
