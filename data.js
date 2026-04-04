const marvelData = {
    characters: [
    {
        "name": "Wolverine",
        "description": "A mutant with animal-keen senses, enhanced physical capabilities, and powerful regenerative abilities.",
        "details": "James 'Logan' Howlett, better known as Wolverine, is a mutant who possesses animal-keen senses, enhanced physical capabilities, a powerful regenerative ability known as a healing factor, and three retractable claws in each hand.",
        "link": "https://en.wikipedia.org/wiki/Wolverine_(character)",
        "image": "Ch1.jpeg",
        "id": "wolverine",
        "category": "Characters"
    },
    {
        "name": "Spider-Man",
        "description": "A young hero with spider-like abilities, dedicated to protecting New York City.",
        "details": "Peter Parker was bitten by a radioactive spider, granting him incredible strength, agility, and the ability to cling to walls. After the tragic death of his Uncle Ben, he learned that with great power comes great responsibility.",
        "link": "https://en.wikipedia.org/wiki/Spider-Man",
        "image": "Ch2.jpg",
        "id": "spider-man",
        "category": "Characters"
    },
    {
        "name": "Thor",
        "description": "The God of Thunder and protector of the Nine Realms.",
        "details": "Thor Odinson is the prince of Asgard and a founding member of the Avengers. Wielding the mystical hammer Mjolnir, he commands the power of storms and lightning.",
        "link": "https://en.wikipedia.org/wiki/Thor_(Marvel_Cinematic_Universe)",
        "image": "Ch3.jpg",
        "id": "thor",
        "category": "Characters"
    },
    {
        "name": "Doctor Strange",
        "description": "The Sorcerer Supreme and primary protector of Earth against magical threats.",
        "details": "Once a brilliant but arrogant neurosurgeon, Stephen Strange discovered the world of the mystic arts after a life-altering accident. He now serves as the Sorcerer Supreme.",
        "link": "https://en.wikipedia.org/wiki/Doctor_Strange",
        "image": "Ch4.jpg",
        "id": "doctor-strange",
        "category": "Characters"
    },
    {
        "name": "Black Panther",
        "description": "The King of Wakanda and protector of his people.",
        "details": "T'Challa is the Black Panther, a title held by the ruler of the technologically advanced African nation of Wakanda. He utilizes a Vibranium-infused suit and advanced technology.",
        "link": "https://en.wikipedia.org/wiki/Black_Panther_(character)",
        "image": "Ch5.jpg",
        "id": "black-panther",
        "category": "Characters"
    },
    {
        "name": "Scarlet Witch",
        "description": "A powerful sorceress capable of manipulating reality.",
        "details": "Wanda Maximoff possesses the ability to manipulate chaos magic, allowing her to alter reality, use telekinesis, and project powerful energy blasts.",
        "link": "https://en.wikipedia.org/wiki/Scarlet_Witch",
        "image": "Ch6.jpg",
        "id": "scarlet-witch",
        "category": "Characters"
    },
    {
        "name": "Black Widow",
        "description": "An elite spy and master assassin turned Avenger.",
        "details": "Natasha Romanoff was trained from childhood in the Red Room as a lethal operative. She later defected to S.H.I.E.L.D. and became a core member of the Avengers.",
        "link": "https://en.wikipedia.org/wiki/Black_Widow_(Natasha_Romanova)",
        "image": "Ch7.jpg",
        "id": "black-widow",
        "category": "Characters"
    },
    {
        "name": "Hawkeye",
        "description": "A master archer and skilled marksman.",
        "details": "Clint Barton is one of the world's greatest marksmen, known for his expert use of the bow and arrow. He is a veteran agent of S.H.I.E.L.D. and an Avenger.",
        "link": "https://en.wikipedia.org/wiki/Hawkeye_(Clint_Barton)",
        "image": "Ch8.jpg",
        "id": "hawkeye",
        "category": "Characters"
    }
],
    movies: [
    {
        "name": "The Fantastic Four: First Steps",
        "description": "Marvel Studios' first family enters the MCU.",
        "details": "The upcoming film will introduce the Fantastic Four into the Marvel Cinematic Universe, featuring a retro-future aesthetic.",
        "link": "https://www.marvel.com/movies/the-fantastic-four",
        "image": "Fantastic.jpeg",
        "id": "fantastic-four-first-steps",
        "category": "Movies",
        "ott_links": [
            { "platform": "Prime Video", "url": "https://www.primevideo.com/detail/The-Fantastic-Four-First-Steps/0LOERJPS7SZZLQ1XWVX2Q3DSDY" }
        ]
    },
    {
        "name": "Thunderbolts",
        "description": "A ragtag group of anti-heroes go on a mission for the government.",
        "details": "Yelena Belova leads a team of reformed villains and anti-heroes on a dangerous mission.",
        "link": "https://www.marvel.com/movies/thunderbolts",
        "image": "Thunderbolts..jpeg",
        "id": "thunderbolts",
        "category": "Movies",
        "ott_links": [
            { "platform": "Disney+ Hotstar", "url": "https://www.hotstar.com/in/movies/thunderbolts/1271337437" }
        ]
    },
    {
        "name": "Guardians of the Galaxy Vol 1",
        "description": "A group of intergalactic outlaws must join forces to stop a fanatical warrior.",
        "details": "Space adventurer Peter Quill finds himself the object of an unrelenting bounty hunt after stealing a mysterious orb coveted by Ronan.",
        "link": "https://en.wikipedia.org/wiki/Guardians_of_the_Galaxy_(film)",
        "image": "GOG1.jpg",
        "id": "guardians-of-the-galaxy-1",
        "category": "Movies",
        "ott_links": [
            { "platform": "Disney+ Hotstar", "url": "https://www.hotstar.com/in/movies/guardians-of-the-galaxy/1260018294" }
        ]
    },
    {
        "name": "Thor Ragnarok",
        "description": "Thor is imprisoned on the other side of the universe and finds himself in a deadly gladiatorial contest.",
        "details": "Thor must race against time to return to Asgard and stop Ragnarök—the destruction of his world and the end of Asgardian civilization.",
        "link": "https://en.wikipedia.org/wiki/Thor:_Ragnarok",
        "image": "Ragna.jpg",
        "id": "thor-ragnarok",
        "category": "Movies",
        "ott_links": [
            { "platform": "Disney+ Hotstar", "url": "https://www.hotstar.com/in/movies/thor-ragnarok/1660010577" }
        ]
    },
    {
        "name": "Doctor Strange: Multiverse of Madness",
        "description": "Doctor Strange teams up with a mysterious teenage girl from his dreams.",
        "details": "The MCU unlocks the Multiverse and pushes its boundaries further than ever before.",
        "link": "https://en.wikipedia.org/wiki/Doctor_Strange_in_the_Multiverse_of_Madness",
        "image": "doctorM.jpg",
        "id": "doctor-strange-multiverse",
        "category": "Movies",
        "ott_links": [
            { "platform": "Disney+ Hotstar", "url": "https://www.hotstar.com/in/movies/doctor-strange-in-the-multiverse-of-madness/1260103761" }
        ]
    },
    {
        "name": "Captain Marvel",
        "description": "Carol Danvers becomes one of the universe's most powerful heroes.",
        "details": "Set in the 1990s, Captain Marvel is an all-new adventure from a previously unseen period in the history of the Marvel Cinematic Universe.",
        "link": "https://en.wikipedia.org/wiki/Captain_Marvel_(film)",
        "image": "Cmarvel.jpg",
        "id": "captain-marvel-movie",
        "category": "Movies",
        "ott_links": [
            { "platform": "Disney+ Hotstar", "url": "https://www.hotstar.com/in/movies/captain-marvel/1260014878" }
        ]
    }
],
    games: [
    {
        "id": "g1",
        "name": "1943: Rise Of Hydra",
        "category": "Games",
        "image": "G1.jpg",
        "description": "A narrative-driven action-adventure game set during WWII.",
        "details": "Play as Captain America and Black Panther as they navigate a war-torn world occupied by Hydra.",
        "link": "https://store.steampowered.com/news/group/6754604/view/4340991328600730089",
        "steam_url": "https://store.steampowered.com/app/1943_Rise_Of_Hydra"
    },
    {
        "id": "g2",
        "name": "Marvel Rivals",
        "category": "Games",
        "image": "G2.jpg",
        "description": "A team-based Super Hero shooter.",
        "details": "Assemble an all-star team of Marvel characters and battle across destructible maps from the Marvel Multiverse.",
        "link": "https://store.steampowered.com/app/2767030/Marvel_Rivals/",
        "steam_url": "https://store.steampowered.com/app/2767030/Marvel_Rivals/"
    },
    {
        "id": "g3",
        "name": "Cosmic Invasion",
        "category": "Games",
        "image": "G3.jpg",
        "description": "Defend the Earth from cosmic threats.",
        "details": "A fast-paced action game featuring galactic defenders taking on powerful invaders from deep space.",
        "link": "https://store.steampowered.com/app/2753970/MARVEL_Cosmic_Invasion/",
        "steam_url": "https://store.steampowered.com/app/2753970/MARVEL_Cosmic_Invasion/"
    },
    {
        "id": "g4",
        "name": "Marvel's Avengers",
        "category": "Games",
        "image": "G4.jpg",
        "description": "A cinematic third-person action-adventure game.",
        "details": "Assemble a team of up to four players online, master extraordinary abilities, and battle sprawling threats.",
        "link": "https://steamcommunity.com/app/997070",
        "steam_url": "https://steamcommunity.com/app/997070"
    },
    {
        "id": "g5",
        "name": "Marvel's Spider-Man",
        "category": "Games",
        "image": "G7.jpeg",
        "description": "Be Greater. Experience Peter Parker's journey as Spider-Man.",
        "details": "Swing through a vibrant Marvel's New York and battle iconic villains in this high-action experience.",
        "link": "https://store.steampowered.com/app/1817070/Marvels_SpiderMan_Remastered/",
        "steam_url": "https://store.steampowered.com/app/1817070/Marvels_SpiderMan_Remastered/"
    }
],
    comics: [
    {
        "name": "The Avengers",
        "description": "Earth's Mightiest Heroes assemble for the first time.",
        "details": "The classic series that brought together Iron Man, Hulk, Thor, and more to fight the foes no single hero could withstand.",
        "link": "https://www.scribd.com/document/259098923/Avengers-Comic",
        "image": "Comics1.jpg",
        "id": "avengers-comics",
        "category": "Comics",
        "reading_url": "https://www.scribd.com/document/259098923/Avengers-Comic"
    },
    {
        "name": "Iron Man",
        "description": "The golden Avenger's earliest adventures.",
        "details": "Follow Tony Stark as he builds his first suit and takes on threats to world security.",
        "link": "https://www.scribd.com/document/581489763/Iron-Man-Vol-1-001-May-1968",
        "image": "Comics2.jpg",
        "id": "iron-man-comics",
        "category": "Comics",
        "reading_url": "https://www.scribd.com/document/581489763/Iron-Man-Vol-1-001-May-1968"
    },
    {
        "name": "The Amazing Spider-Man",
        "description": "Your friendly neighborhood Spider-Man takes to the skies.",
        "details": "The legendary run that introduced Peter Parker and his amazing powers to the world.",
        "link": "https://www.scribd.com/document/557788662/Spider-Man-Birth-of-Venom",
        "image": "Comics4.jpeg",
        "id": "amazing-spider-man-comics",
        "category": "Comics",
        "reading_url": "https://www.scribd.com/document/557788662/Spider-Man-Birth-of-Venom"
    },
    {
        "name": "X-Men",
        "description": "The children of the atom fight for a world that fears and hates them.",
        "details": "Professor X leads his team of mutants in their struggle for peace and equality.",
        "link": "https://www.scribd.com/document/48653177/Marvel-Masterworks-The-X-Men-Vol-1",
        "image": "Comics5.avif",
        "id": "x-men-comics",
        "category": "Comics",
        "reading_url": "https://www.scribd.com/document/48653177/Marvel-Masterworks-The-X-Men-Vol-1"
    }
],
    news: [
        { 
            "id": "n1", 
            "title": "Fantastic Four: First Steps Cast Revealed", 
            "image": "Fantastic.jpeg", 
            "description": "Marvel Studios announces the official cast for the First Family.", 
            "link": "https://www.marvel.com/articles/movies/fantastic-four-cast" 
        },
        { 
            "id": "n2", 
            "title": "Spider-Man 4 Rumors Heat Up", 
            "image": "Brand.jpg", 
            "description": "Reports suggest production will begin in early 2025.", 
            "link": "https://www.marvel.com/articles/movies/spider-man-4-rumors" 
        }
    ]
};