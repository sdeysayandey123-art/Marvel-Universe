const marvelData = {
    characters: [
        {
            "name": "Iron Man",
            "category": "Characters",
            "image": "Ch9.jpg",
            "description": "Genius, billionaire, playboy, philanthropist Tony Stark.",
            "details": "Anthony Edward Stark is a genius inventor and billionaire industrialist who suits up in his advanced armor to protect the world. As a founding member of the Avengers, he has dedicated his life to global security.",
            "link": "https://en.wikipedia.org/wiki/Iron_Man",
            "id": "iron-man"
        },
        {
            "name": "Spider-Man",
            "category": "Characters",
            "image": "Ch2.jpg",
            "description": "Your friendly neighborhood wall-crawler.",
            "details": "Peter Parker gained spider-like abilities after being bitten by a radioactive spider. He lives by the mantra: 'With great power comes great responsibility.'",
            "link": "https://en.wikipedia.org/wiki/Spider-Man",
            "id": "spider-man"
        },
        {
            "name": "Captain America",
            "category": "Characters",
            "image": "Ch10.jpg",
            "description": "The First Avenger and sentinel of liberty.",
            "details": "Steve Rogers was a frail young man enhanced to the peak of human perfection by an experimental Super-Soldier Serum to aid the United States' war effort.",
            "link": "https://en.wikipedia.org/wiki/Captain_America",
            "id": "captain-america"
        },
        {
            "name": "Thor",
            "category": "Characters",
            "image": "Ch3.jpg",
            "description": "God of Thunder and Prince of Asgard.",
            "details": "Thor Odinson wields the mighty hammer Mjolnir and commands the power of the storm. He is the protector of both Asgard and Earth.",
            "link": "https://en.wikipedia.org/wiki/Thor_(Marvel_Comics)",
            "id": "thor"
        },
        {
            "name": "Hulk",
            "category": "Characters",
            "image": "Ch17.jpg",
            "description": "The strongest one there is.",
            "details": "Dr. Bruce Banner was transformed into the Hulk after being exposed to gamma radiation. The angrier he gets, the stronger he becomes.",
            "link": "https://en.wikipedia.org/wiki/Hulk",
            "id": "hulk"
        },
        {
            "name": "Black Widow",
            "category": "Characters",
            "image": "Ch7.jpg",
            "description": "Elite spy and master assassin.",
            "details": "Natasha Romanoff is a highly trained operative and former KGB assassin who became a core member of the Avengers.",
            "link": "https://en.wikipedia.org/wiki/Black_Widow_(Natasha_Romanova)",
            "id": "black-widow"
        },
        {
            "name": "Doctor Strange",
            "category": "Characters",
            "image": "Ch4.jpg",
            "description": "The Sorcerer Supreme.",
            "details": "Stephen Strange was a brilliant neurosurgeon who turned to the mystic arts after a car accident ruined his hands. He now protects reality from magical threats.",
            "link": "https://en.wikipedia.org/wiki/Doctor_Strange",
            "id": "doctor-strange"
        },
        {
            "name": "Black Panther",
            "category": "Characters",
            "image": "Ch5.jpg",
            "description": "The King of Wakanda.",
            "details": "T'Challa is the Black Panther, the protector and ruler of the technologically advanced African nation of Wakanda.",
            "link": "https://en.wikipedia.org/wiki/Black_Panther_(character)",
            "id": "black-panther"
        },
        {
            "name": "Scarlet Witch",
            "category": "Characters",
            "image": "Ch6.jpg",
            "description": "Master of chaos magic.",
            "details": "Wanda Maximoff possesses the power to alter reality through her mastery of chaos magic. She is one of the most powerful beings in the multiverse.",
            "link": "https://en.wikipedia.org/wiki/Scarlet_Witch",
            "id": "scarlet-witch"
        },
        {
            "name": "Wolverine",
            "category": "Characters",
            "image": "Ch1.jpeg",
            "description": "The best there is at what he does.",
            "details": "Logan is a mutant with animal-keen senses, enhanced physical capabilities, and a powerful regenerative healing factor, as well as retractable bone claws laced with adamantium.",
            "link": "https://en.wikipedia.org/wiki/Wolverine_(character)",
            "id": "wolverine"
        },
        {
            "name": "Deadpool",
            "category": "Characters",
            "image": "Ch13.jpg",
            "description": "The Merc with a Mouth.",
            "details": "Wade Wilson is a disfigured mercenary with an extraordinary healing factor and an unpredictable personality that often breaks the fourth wall.",
            "link": "https://en.wikipedia.org/wiki/Deadpool",
            "id": "deadpool"
        },
        {
            "name": "Loki",
            "category": "Characters",
            "image": "Ch15.jpg",
            "description": "God of Mischief.",
            "details": "The adopted brother of Thor, Loki is a master of deception and sorcery who has transitioned from a formidable foe to an anti-hero.",
            "link": "https://en.wikipedia.org/wiki/Loki_(Marvel_Comics)",
            "id": "loki"
        },
        {
            "name": "Thanos",
            "category": "Characters",
            "image": "Ch18.jpg",
            "description": "The Mad Titan.",
            "details": "Thanos is a powerful warlord with a singular goal: to bring balance to the universe by wiping out half of all life using the Infinity Stones.",
            "link": "https://en.wikipedia.org/wiki/Thanos",
            "id": "thanos"
        },
        {
            "name": "Storm",
            "category": "Characters",
            "image": "Ch11.jpg",
            "description": "Weather-controlling X-Men leader.",
            "details": "Ororo Munroe is a mutant with the ability to manipulate the weather. She has served as a goddess in Africa and a respected leader of the X-Men.",
            "link": "https://en.wikipedia.org/wiki/Storm_(Marvel_Comics)",
            "id": "storm"
        },
        {
            "name": "Magneto",
            "category": "Characters",
            "image": "Ch16.jpg",
            "description": "Master of Magnetism.",
            "details": "Erik Lehnsherr is a powerful mutant who believes that mutants should rule over humans. He is a complex figure who oscillates between villainy and heroism.",
            "link": "https://en.wikipedia.org/wiki/Magneto_(Marvel_Comics)",
            "id": "magneto"
        },
        {
            "name": "Daredevil",
            "category": "Characters",
            "image": "Ch26.jpg",
            "description": "The Man Without Fear.",
            "details": "Matt Murdock was blinded as a child, but his other senses were heightened to superhuman levels. He fights for justice as a lawyer by day and a vigilante by night.",
            "link": "https://en.wikipedia.org/wiki/Daredevil_(Marvel_Comics_character)",
            "id": "daredevil"
        },
        {
            "name": "Moon Knight",
            "category": "Characters",
            "image": "Ch14.jpg",
            "description": "Fist of Khonshu.",
            "details": "Marc Spector is a mercenary with multiple personalities who was resurrected by the Egyptian moon god Khonshu to serve as his champion.",
            "link": "https://en.wikipedia.org/wiki/Moon_Knight",
            "id": "moon-knight"
        },
        {
            "name": "Silver Surfer",
            "category": "Characters",
            "image": "Ch12.jpg",
            "description": "Herald of Galactus.",
            "details": "Norrin Radd sacrificed his humanity to save his planet, becoming the Silver Surfer and roaming the cosmos on a metallic board at the behest of Galactus.",
            "link": "https://en.wikipedia.org/wiki/Silver_Surfer",
            "id": "silver-surfer"
        },
        {
            "name": "Professor X",
            "category": "Characters",
            "image": "Ch28.jpeg",
            "description": "Founder of the X-Men.",
            "details": "Charles Xavier is the world's most powerful telepath and a visionary who dedicated his life to the dream of peaceful coexistence between humans and mutants.",
            "link": "https://en.wikipedia.org/wiki/Professor_X",
            "id": "professor-x"
        },
        {
            "name": "Jean Grey",
            "category": "Characters",
            "image": "Ch25.jpg",
            "description": "The Phoenix.",
            "details": "Jean Grey is a powerful telepath and telekinetic who became the host for the cosmic Phoenix Force, leading to both salvation and destruction.",
            "link": "https://en.wikipedia.org/wiki/Jean_Grey",
            "id": "jean-grey"
        },
        {
            "name": "Hawkeye",
            "category": "Characters",
            "image": "Ch8.jpg",
            "description": "Master archer and marksman.",
            "details": "Clint Barton is one of the world's greatest marksmen, known for his expert use of the bow and arrow. He is a veteran agent of S.H.I.E.L.D. and a core Avenger.",
            "link": "https://en.wikipedia.org/wiki/Hawkeye_(Clint_Barton)",
            "id": "hawkeye"
        },
        {
            "name": "Ant-Man",
            "category": "Characters",
            "image": "Ch21.jpg",
            "description": "Size-shifting thief turned hero.",
            "details": "Scott Lang is the second character to take on the mantle of Ant-Man. He uses Pym Particles to shrink in size but increase in strength.",
            "link": "https://en.wikipedia.org/wiki/Ant-Man_(Scott_Lang)",
            "id": "ant-man"
        },
        {
            "name": "Vision",
            "category": "Characters",
            "image": "Ch19.jpg",
            "description": "Synthetic vibranium-based being.",
            "details": "The Vision is an android who possesses a human consciousness and a wide range of superhuman abilities, including density manipulation and energy projection.",
            "link": "https://en.wikipedia.org/wiki/Vision_(Marvel_Comics)",
            "id": "vision"
        },
        {
            "name": "Falcon",
            "category": "Characters",
            "image": "Ch24.jpg",
            "description": "The winged warrior.",
            "details": "Sam Wilson utilizes a specially designed flight suit with mechanical wings and has a telepathic link with birds, particularly his hawk partner, Redwing.",
            "link": "https://en.wikipedia.org/wiki/Falcon_(comics)",
            "id": "falcon"
        },
        {
            "name": "Winter Soldier",
            "category": "Characters",
            "image": "Ch27.jpg",
            "description": "Memory-wiped cybernetic assassin.",
            "details": "Bucky Barnes was Steve Rogers' best friend who was resurrected and brainwashed by Hydra into becoming the lethal operative known as the Winter Soldier.",
            "link": "https://en.wikipedia.org/wiki/Winter_Soldier",
            "id": "winter-soldier"
        },
        {
            "name": "Doctor Doom",
            "category": "Characters",
            "image": "Ch23.jpg",
            "description": "Ruler of Latveria.",
            "details": "Victor von Doom is a polymath scientist and sorcerer who serves as the monarch of Latveria. He is the arch-nemesis of the Fantastic Four.",
            "link": "https://en.wikipedia.org/wiki/Doctor_Doom",
            "id": "doctor-doom"
        },
        {
            "name": "Silver Surfer",
            "category": "Characters",
            "image": "Ch12.jpg",
            "description": "Herald of Galactus.",
            "details": "Norrin Radd sacrificed his humanity to save his planet, becoming the Silver Surfer and roaming the cosmos on a metallic board at the behest of Galactus.",
            "link": "https://en.wikipedia.org/wiki/Silver_Surfer",
            "id": "silver-surfer-char"
        },
        {
            "name": "Miles Morales",
            "category": "Characters",
            "image": "Ch22.jpg",
            "description": "The Ultimate Spider-Man.",
            "details": "Miles Morales is a teenager from Brooklyn who gains spider-like powers and takes up the mantle of Spider-Man in honor of the late Peter Parker.",
            "link": "https://en.wikipedia.org/wiki/Spider-Man_(Miles_Morales)",
            "id": "miles-morales"
        },
        {
            "name": "Spider-Gwen",
            "category": "Characters",
            "image": "Ch20.jpg",
            "description": "Gwen Stacy as Spider-Woman.",
            "details": "In an alternate universe, Gwen Stacy was the one bitten by a radioactive spider instead of Peter Parker.",
            "link": "https://en.wikipedia.org/wiki/Spider-Woman_(Gwen_Stacy)",
            "id": "spider-gwen"
        }
    ],
    movies: [
        {
            "name": "Iron Man (2008)",
            "category": "Movies",
            "image": "M1.jpg",
            "description": "The beginning of the MCU.",
            "details": "Tony Stark builds a high-tech suit of armor to escape captivity and becomes the hero known as Iron Man.",
            "link": "https://www.marvel.com/movies/iron-man",
            "id": "iron-man-2008",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        },
        {
            "name": "The Avengers (2012)",
            "category": "Movies",
            "image": "M2.jpg",
            "description": "Earth's Mightiest Heroes assemble.",
            "details": "Director Nick Fury of S.H.I.E.L.D. brings together a team of superheroes to save the world from an extraterrestrial threat.",
            "link": "https://www.marvel.com/movies/the-avengers",
            "id": "the-avengers-2012",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        },
        {
            "name": "Captain America: The Winter Soldier",
            "category": "Movies",
            "image": "M3.jpg",
            "description": "A political thriller in the MCU.",
            "details": "Steve Rogers struggles to embrace his role in the modern world while battling a new threat from his past.",
            "link": "https://www.marvel.com/movies/captain-america-the-winter-soldier",
            "id": "captain-america-winter-soldier",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        },
        {
            "name": "Guardians of the Galaxy (2014)",
            "category": "Movies",
            "image": "GOG1.jpg",
            "description": "Intergalactic misfits save the day.",
            "details": "A group of intergalactic outlaws must join forces to stop a fanatical warrior who plans to purge the universe.",
            "link": "https://www.marvel.com/movies/guardians-of-the-galaxy",
            "id": "guardians-of-the-galaxy-2014",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        },
        {
            "name": "Avengers: Infinity War",
            "category": "Movies",
            "image": "M4.jpg",
            "description": "The beginning of the end.",
            "details": "The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos before his blitz of devastation and ruin puts an end to the universe.",
            "link": "https://www.marvel.com/movies/avengers-infinity-war",
            "id": "avengers-infinity-war",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        },
        {
            "name": "Avengers: Endgame",
            "category": "Movies",
            "image": "M5.jpg",
            "description": "Whatever it takes.",
            "details": "The grave course of events set in motion by Thanos that wiped out half the universe and fractured the Avengers ranks compels the remaining Avengers to take one final stand.",
            "link": "https://www.marvel.com/movies/avengers-endgame",
            "id": "avengers-endgame",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        },
        {
            "name": "Spider-Man: No Way Home",
            "category": "Movies",
            "image": "M6.jpg",
            "description": "Multi-verse chaos ensues.",
            "details": "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
            "link": "https://www.marvel.com/movies/spider-man-no-way-home",
            "id": "spider-man-no-way-home",
            "ott_links": [{ "platform": "Sony", "url": "https://www.sony.com" }]
        },
        {
            "name": "Black Panther (2018)",
            "category": "Movies",
            "image": "M7.jpg",
            "description": "Long live the king.",
            "details": "T'Challa, heir to the hidden but advanced kingdom of Wakanda, must step forward to lead his people into a new future and must confront a challenger from his country's past.",
            "link": "https://www.marvel.com/movies/black-panther",
            "id": "black-panther-2018",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        },
        {
            "name": "Thor: Ragnarok",
            "category": "Movies",
            "image": "Ragna.jpg",
            "description": "A vibrant cosmic adventure.",
            "details": "Imprisoned on the planet Sakaar, Thor must race against time to return to Asgard and stop Ragnarök, the destruction of his world, at the hands of the powerful and ruthless villain Hela.",
            "link": "https://www.marvel.com/movies/thor-ragnarok",
            "id": "thor-ragnarok-movie",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        },
        {
            "name": "Deadpool & Wolverine",
            "category": "Movies",
            "image": "M8.jpg",
            "description": "The dynamic duo enters the MCU.",
            "details": "A weary Wolverine finds himself recovering from his injuries when he crosses paths with the loudmouth Deadpool.",
            "link": "https://www.marvel.com/movies/deadpool-and-wolverine",
            "id": "deadpool-wolverine-movie",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        },
        {
            "name": "Thor (2011)",
            "category": "Movies",
            "image": "M9.jpg",
            "description": "The God of Thunder arrives.",
            "details": "The powerful but arrogant god Thor is cast out of Asgard to live amongst humans in Midgard (Earth), where he soon becomes one of their finest defenders.",
            "link": "https://www.marvel.com/movies/thor",
            "id": "thor-2011",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        },
        {
            "name": "Captain America: The First Avenger",
            "category": "Movies",
            "image": "M10.jpg",
            "description": "The origin of a legend.",
            "details": "Steve Rogers, a rejected military soldier, transforms into Captain America after taking a dose of a 'Super-Soldier serum'.",
            "link": "https://www.marvel.com/movies/captain-america-the-first-avenger",
            "id": "cap-first-avenger",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        },
        {
            "name": "Black Widow (2021)",
            "category": "Movies",
            "image": "M11.jpg",
            "description": "Natasha's past catches up.",
            "details": "Natasha Romanoff confronts the darker parts of her ledger when a dangerous conspiracy with ties to her past arises.",
            "link": "https://www.marvel.com/movies/black-widow",
            "id": "black-widow-movie",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        },
        {
            "name": "Shang-Chi and the Legend of the Ten Rings",
            "category": "Movies",
            "image": "M12.jpg",
            "description": "Enter the Ten Rings.",
            "details": "Shang-Chi must confront the past he thought he left behind when he is drawn into the web of the mysterious Ten Rings organization.",
            "link": "https://www.marvel.com/movies/shang-chi-and-the-legend-of-the-ten-rings",
            "id": "shang-chi",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        },
        {
            "name": "Doctor Strange in the Multiverse of Madness",
            "category": "Movies",
            "image": "M13.jpg",
            "description": "A journey through the multiverse.",
            "details": "Doctor Strange teams up with a mysterious teenage girl from his dreams who can travel across multiverses to battle multiple threats.",
            "link": "https://www.marvel.com/movies/doctor-strange-in-the-multiverse-of-madness",
            "id": "strange-multiverse",
            "ott_links": [{ "platform": "Disney+", "url": "https://www.disneyplus.com" }]
        }
    ],
    comics: [
        {
            "name": "Amazing Fantasy #15",
            "category": "Comics",
            "image": "C1.jpg",
            "description": "The first appearance of Spider-Man.",
            "details": "The historic comic that introduced the world to Peter Parker and his amazing powers.",
            "link": "https://en.wikipedia.org/wiki/Amazing_Fantasy",
            "id": "amazing-fantasy-15"
        },
        {
            "name": "The Infinity Gauntlet #1",
            "category": "Comics",
            "image": "C2.jpg",
            "description": "Thanos' plan for the universe.",
            "details": "Thanos acquires all six Infinity Gems and uses them to wipe out half of all life in the universe.",
            "link": "https://en.wikipedia.org/wiki/The_Infinity_Gauntlet",
            "id": "infinity-gauntlet-1"
        },
        {
            "name": "Secret Wars #1",
            "category": "Comics",
            "image": "C3.jpg",
            "description": "The ultimate battle royal.",
            "details": "Earth's greatest heroes and villains are transported to Battleworld by the Beyonder to fight for their lives.",
            "link": "https://en.wikipedia.org/wiki/Secret_Wars",
            "id": "secret-wars-1"
        },
        {
            "name": "Civil War #1",
            "category": "Comics",
            "image": "C4.jpg",
            "description": "Whose side are you on?",
            "details": "The Superhuman Registration Act divides the superhero community, leading to an all-out war between friends.",
            "link": "https://en.wikipedia.org/wiki/Civil_War_(comics)",
            "id": "civil-war-1"
        },
        {
            "name": "X-Men #1 (1963)",
            "category": "Comics",
            "image": "C5.jpg",
            "description": "The birth of the Uncanny X-Men.",
            "details": "Professor Xavier leads his team of mutants in their struggle for peace and equality.",
            "link": "https://en.wikipedia.org/wiki/The_X-Men_(comic_book)",
            "id": "x-men-1"
        },
        {
            "name": "Fantastic Four #1",
            "category": "Comics",
            "image": "C6.jpg",
            "description": "The first family of Marvel.",
            "details": "The debut of Reed Richards, Sue Storm, Johnny Storm, and Ben Grimm as they gain cosmic powers.",
            "link": "https://en.wikipedia.org/wiki/Fantastic_Four",
            "id": "fantastic-four-1"
        },
        {
            "name": "Tales of Suspense #39",
            "category": "Comics",
            "image": "C7.jpg",
            "description": "The birth of Iron Man.",
            "details": "Tony Stark builds his first suit of armor to escape captivity, marking his first appearance.",
            "link": "https://en.wikipedia.org/wiki/Tales_of_Suspense",
            "id": "iron-man-debut"
        },
        {
            "name": "Journey into Mystery #83",
            "category": "Comics",
            "image": "C8.jpg",
            "description": "The first appearance of Thor.",
            "details": "Dr. Donald Blake discovers the mystical hammer Mjolnir and transforms into the God of Thunder.",
            "link": "https://en.wikipedia.org/wiki/Thor_(Marvel_Comics)",
            "id": "thor-debut"
        },
        {
            "name": "The Incredible Hulk #1",
            "category": "Comics",
            "image": "C9.jpg",
            "description": "The origin of the Green Goliath.",
            "details": "Dr. Bruce Banner is exposed to gamma radiation, transforming him into the monstrous Hulk.",
            "link": "https://en.wikipedia.org/wiki/The_Incredible_Hulk_(comic_book)",
            "id": "hulk-debut"
        }
    ],
    games: [
        {
            "name": "Marvel 1943: Rise of Hydra",
            "category": "Games",
            "image": "G1.jpg",
            "description": "Cap and Black Panther unite.",
            "details": "In the chaos of war, worlds collide. Captain America and Black Panther must join forces to stop a global threat in this narrative-driven action-adventure.",
            "link": "https://www.marvel.com/games/marvel-1943-rise-of-hydra",
            "id": "marvel-1943"
        },
        {
            "name": "Marvel Rivals",
            "category": "Games",
            "image": "G2.jpg",
            "description": "A team-based Super Hero shooter.",
            "details": "Assemble an all-star team of Marvel characters and battle across destructible maps from the Marvel Multiverse.",
            "link": "https://www.marvelrivals.com/",
            "id": "marvel-rivals",
            "steam_url": "https://store.steampowered.com/app/2767030/Marvel_Rivals/"
        },
        {
            "name": "Marvel's Spider-Man 2",
            "category": "Games",
            "image": "G7.jpeg",
            "description": "Swing through a bigger New York.",
            "details": "Peter Parker and Miles Morales return for an exciting new adventure in the critically acclaimed Marvel’s Spider-Man franchise.",
            "link": "https://www.playstation.com/en-in/games/marvels-spider-man-2/",
            "id": "spider-man-2-game"
        },
        {
            "name": "Marvel Snap",
            "category": "Games",
            "image": "snap.jpg",
            "description": "Fast-paced card battler.",
            "details": "Assemble your MARVEL dream team from a super-sized roster of your favorite heroes and villains.",
            "link": "https://www.marvelsnap.com/",
            "id": "marvel-snap",
            "steam_url": "https://store.steampowered.com/app/1997040/MARVEL_SNAP/"
        },
        {
            "name": "Marvel's Guardians of the Galaxy",
            "category": "Games",
            "image": "G5.jpg",
            "description": "Fire up Star-Lord's jet boots.",
            "details": "You are Star-Lord. The fate of the galaxy and the Guardians is in your hands. Time to show the universe what you're made of.",
            "link": "https://www.square-enix-games.com/en_US/games/marvels-guardians-galaxy",
            "id": "guardians-game",
            "steam_url": "https://store.steampowered.com/app/1088850/Marvels_Guardians_of_the_Galaxy/"
        },
        {
            "name": "Marvel's Midnight Suns",
            "category": "Games",
            "image": "G6.jpg",
            "description": "Tactical RPG from Firaxis Games.",
            "details": "Fight and strategize alongside a seasoned forge of legendary Marvel Super Heroes to stop the demonic forces of the underworld.",
            "link": "https://midnightsuns.2k.com/",
            "id": "midnight-suns",
            "steam_url": "https://store.steampowered.com/app/368260/Marvels_Midnight_Suns/"
        },
        {
            "name": "LEGO Marvel Super Heroes",
            "category": "Games",
            "image": "Lego.jpg",
            "description": "Brick-based Marvel action.",
            "details": "Control a huge roster of characters as they unite to stop Loki and a host of other Marvel villains from assembling a super-weapon.",
            "link": "https://www.lego.com/en-us/themes/marvel/games",
            "id": "lego-marvel",
            "steam_url": "https://store.steampowered.com/app/249130/LEGO_Marvel_Super_Heroes/"
        },
        {
            "name": "Marvel Ultimate Alliance 3",
            "category": "Games",
            "image": "Ultimate.jpg",
            "description": "The Black Order.",
            "details": "Assemble your ultimate team of Marvel Super Heroes from a huge cast including the Avengers, Guardians of the Galaxy, X-Men, and more!",
            "link": "https://www.nintendo.com/en-us/store/products/marvel-ultimate-alliance-3-the-black-order-switch/",
            "id": "ultimate-alliance-3"
        }
    ],
    news: [
        {
            "name": "Dare Devil",
            "category": "News",
            "image": "N1.jpg",
            "title": "Dare Devil born Again Season 2 Trailer",
            "description": "The Return of Jessica Jones: The most significant reveal is Krysten Ritter reprising her role as Jessica Jones, who is seen teaming up with Matt Murdock to lead a resistance against Fisk's administration.",
            "link": "https://youtu.be/sBVjIlTjoIk?si=BmG9jGOTn24kJqyO",
            "id": "fantastic-four-news"
        },
        {
            "name": "Spider-Man 4",
            "category": "News",
            "image": "Brand.jpg",
            "title": "Spider-Man Brand New Day Trailer",
            "description": "The 'Forgotten' Peter: Set four years after No Way Home, the trailer shows Peter living in total isolation in a New York that no longer knows his name.",
            "link": "https://youtu.be/aBlsrtxuwss?si=7BCkHgBKZ6z5fMQA",
            "id": "spider-man-news"
        }
    ]
};