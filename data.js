const marvelData = {
    characters: [
    {
        "name": "Iron Man",
        "description": "Iron Man is a superhero appearing in American comic books published by Marvel Comics.",
        "details": "Iron Man is a superhero appearing in American comic books published by Marvel Comics. Co-created by writer and editor Stan Lee, developed by scripter Larry Lieber, and designed by artists Don Heck and Jack Kirby, the character first appeared in Tales of Suspense #39 in 1962 (cover dated March 1963) and received his own title with Iron Man #1 in 1968. Shortly after his creation, Iron Man became a f...",
        "link": "https://en.wikipedia.org/wiki/Iron%20Man",
        "image": "https://upload.wikimedia.org/wikipedia/en/4/47/Iron_Man_%28circa_2018%29.png",
        "id": "iron-man",
        "category": "Characters"
    },
    {
        "name": "Spider-Man",
        "description": "Spider-Man is a superhero in American comic books published by Marvel Comics.",
        "details": "Spider-Man is a superhero in American comic books published by Marvel Comics. Created by writer-editor Stan Lee and artist Steve Ditko, he first appeared in the anthology comic book Amazing Fantasy #15 (August 1962) in the Silver Age of Comic Books. Widely regarded as one of the most popular and commercially successful superheroes, he has been featured in comic books, television shows, films, vide...",
        "link": "https://en.wikipedia.org/wiki/Spider-Man",
        "image": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Tobey_Maguire_2014.jpg",
        "id": "spider-man",
        "category": "Characters"
    },
    {
        "name": "Captain America",
        "description": "Captain America is a superhero created by Joe Simon and Jack Kirby who appears in American comic books published by Marvel Comics.",
        "details": "Captain America is a superhero created by Joe Simon and Jack Kirby who appears in American comic books published by Marvel Comics. The character first appeared in Captain America Comics #1, published on December 20, 1940, by Timely Publications, a corporate predecessor to Marvel. Captain America's civilian identity is Steven \"Steve\" Rogers, a frail man rejected by the United States Army for physic...",
        "link": "https://en.wikipedia.org/wiki/Captain%20America",
        "image": "https://upload.wikimedia.org/wikipedia/commons/d/dc/CapShield05.jpg",
        "id": "captain-america",
        "category": "Characters"
    },
    {
        "name": "Thor",
        "description": "Thor Odinson is a superhero appearing in American comic books published by Marvel Comics, based on the god from Old Norse religion and mythology, Thor (Þórr).",
        "details": "Thor Odinson is a superhero appearing in American comic books published by Marvel Comics, based on the god from Old Norse religion and mythology, Thor (Þórr). Created by artist Jack Kirby, writer Stan Lee, and scripter Larry Lieber, the character first appeared in Journey into Mystery #83 (1962) and first received his own title with Thor #126 (1966). Comic books featuring Thor have been published ...",
        "link": "https://en.wikipedia.org/wiki/Thor%20(Marvel%20Comics)",
        "image": "https://upload.wikimedia.org/wikipedia/en/1/1a/Thor_%28Marvel_Comics%29.png",
        "id": "thor--marvel-comics-",
        "category": "Characters"
    },
    {
        "name": "Black Widow",
        "description": "Natasha Romanoff is a lethal spy and elite assassin who found redemption as a founding member of the Avengers.",
        "details": "A former KGB assassin and agent of S.H.I.E.L.D., Natasha Romanoff is an expert in martial arts, espionage, and interrogation. She has saved the world countless times alongside the Avengers and her own found family.",
        "link": "https://en.wikipedia.org/wiki/Black%20Widow%20(Natasha%20Romanoff)",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/3/3f/Black_Widow_Infobox.jpg/revision/latest?cb=20231025163748",
        "id": "black-widow--natasha-romanoff-",
        "category": "Characters"
    },
    {
        "name": "Hulk",
        "description": "The Hulk is a superhero appearing in American comic books published by Marvel Comics.",
        "details": "The Hulk is a superhero appearing in American comic books published by Marvel Comics. Created by writer Stan Lee and artist Jack Kirby, the character first appeared in the debut issue of The Incredible Hulk (May 1962). In his comic book appearances, the character, who has dissociative identity disorder (DID), is primarily represented by the alter ego Hulk, an immense, green-skinned, hulking brute,...",
        "link": "https://en.wikipedia.org/wiki/Hulk",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/7/79/Hulk_in_the_She-Hulk_series_-_Infobox.jpg/revision/latest?cb=20231020212314",
        "id": "hulk",
        "category": "Characters"
    },
    {
        "name": "Black Panther",
        "description": "T'Challa is the King of Wakanda and the Black Panther, a title passed down through generations.",
        "details": "The technological advanced African nation of Wakanda is protected by the Black Panther. King T'Challa leads his people with wisdom and strength, utilizing Vibranium-infused technology to defend the world.",
        "link": "https://en.wikipedia.org/wiki/Black%20Panther%20(character)",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/9d/T%27Challa_Infobox.jpg/revision/latest?cb=20231024023619",
        "id": "black-panther--character-",
        "category": "Characters"
    },
    {
        "name": "Doctor Strange",
        "description": "Dr.",
        "details": "Dr. Stephen Vincent Strange is a fictional character appearing in American comic books published by Marvel Comics. Created by artist Steve Ditko with scripting by Stan Lee, the character first appeared in Strange Tales #110 (cover-dated July 1963). Doctor Strange serves as the Sorcerer Supreme, the primary protector of the Earth dimension against magical and mystical threats. Doctor Strange was in...",
        "link": "https://en.wikipedia.org/wiki/Doctor%20Strange",
        "image": "https://upload.wikimedia.org/wikipedia/en/4/4f/Doctor_Strange_Vol_4_2_Ross_Variant_Textless.jpg",
        "id": "doctor-strange",
        "category": "Characters"
    },
    {
        "name": "Scarlet Witch",
        "description": "Scarlet Witch (Wanda Django Maximoff) is a character appearing in American comic books published by Marvel Comics.",
        "details": "Scarlet Witch (Wanda Django Maximoff) is a character appearing in American comic books published by Marvel Comics. Created by writer Stan Lee and artist Jack Kirby, the character first appeared in The X-Men #4 (March 1964), in the Silver Age of Comic Books. Initially depicted as a mutant with the ability to manipulate probability, the character was later expanded as a powerful sorceress capable of...",
        "link": "https://en.wikipedia.org/wiki/Scarlet%20Witch",
        "image": "https://upload.wikimedia.org/wikipedia/en/e/ec/Scarlet_Witch_Various_incarnations_2021.jpg",
        "id": "scarlet-witch",
        "category": "Characters"
    },
    {
        "name": "Vision",
        "description": "The Vision is a superhero appearing in American comic books published by Marvel Comics.",
        "details": "The Vision is a superhero appearing in American comic books published by Marvel Comics. Created by Roy Thomas and artist John Buscema, the character first appeared in The Avengers #57 (published in August 1968). The Vision is loosely based on the Timely Comics character of the same name who was an alien from another dimension. The character is an android (sometimes called a \"synthezoid\") built by ...",
        "link": "https://en.wikipedia.org/wiki/Vision%20(Marvel%20Comics)",
        "image": "https://upload.wikimedia.org/wikipedia/en/3/3d/Vision_%28Marvel_Comics%29.png",
        "id": "vision--marvel-comics-",
        "category": "Characters"
    },
    {
        "name": "Ant-Man",
        "description": "Ant-Man (Scott Edward Harris Lang) is a  fictional character appearing in American comic books published by Marvel Comics.",
        "details": "Ant-Man (Scott Edward Harris Lang) is a  fictional character appearing in American comic books published by Marvel Comics. Created by David Michelinie, Bob Layton and John Byrne, Scott Lang first appeared in The Avengers #181 (March 1979) and in Marvel Premiere #47 (April 1979) as the second superhero character to use the Ant-Man name in the Marvel Universe. He is a reformed thief and an electroni...",
        "link": "https://en.wikipedia.org/wiki/Ant-Man%20(Scott%20Lang)",
        "image": "https://upload.wikimedia.org/wikipedia/en/3/38/Ant-Man_%28Scott_Lang%29.jpg",
        "id": "ant-man--scott-lang-",
        "category": "Characters"
    },
    {
        "name": "Star-Lord",
        "description": "Star-Lord (Peter Jason Quill) is a fictional character appearing in American comic books published by Marvel Comics.",
        "details": "Star-Lord (Peter Jason Quill) is a fictional character appearing in American comic books published by Marvel Comics. Created by Steve Englehart and Steve Gan, the character first appeared in Marvel Preview #4 (January 1976). The son of human Meredith Quill and Spartoi J'son, Peter Quill assumes the mantle of Star-Lord, an interplanetary policeman. The character played prominent roles in the comic ...",
        "link": "https://en.wikipedia.org/wiki/Star-Lord",
        "image": "https://upload.wikimedia.org/wikipedia/en/1/15/ST1.PNG",
        "id": "star-lord",
        "category": "Characters"
    },
    {
        "name": "Gamora",
        "description": "Gamora is a character appearing in American comic books published by Marvel Comics.",
        "details": "Gamora is a character appearing in American comic books published by Marvel Comics. Created by writer/artist Jim Starlin, the character first appeared in Strange Tales #180 (June 1975). Gamora is the adopted daughter of Thanos and the last of her species. Her powers include superhuman strength and agility and an accelerated healing factor. She also is an elite combatant, being able to beat most of...",
        "link": "https://en.wikipedia.org/wiki/Gamora",
        "image": "https://upload.wikimedia.org/wikipedia/en/0/08/Gamora-cover.jpg",
        "id": "gamora",
        "category": "Characters"
    },
    {
        "name": "Drax the Destroyer",
        "description": "Drax the Destroyer (Arthur Sampson Douglas) is a character appearing in American comic books published by Marvel Comics.",
        "details": "Drax the Destroyer (Arthur Sampson Douglas) is a character appearing in American comic books published by Marvel Comics. Created by Jim Starlin, the character first appeared in The Invincible Iron Man #55 (February 1973). The character's origin story relates that Arthur Douglas was a human whose family was attacked and killed by the supervillain Thanos. Needing a champion to combat Thanos, the bei...",
        "link": "https://en.wikipedia.org/wiki/Drax%20the%20Destroyer",
        "image": "https://upload.wikimedia.org/wikipedia/en/0/02/Drax-cover.jpg",
        "id": "drax-the-destroyer",
        "category": "Characters"
    },
    {
        "name": "Rocket Raccoon",
        "description": "Rocket Raccoon is a character appearing in American comic books published by Marvel Comics.",
        "details": "Rocket Raccoon is a character appearing in American comic books published by Marvel Comics. Created by writer Bill Mantlo and artist Keith Giffen, the character first appeared in Marvel Preview #7 (July 1976). He is an intelligent anthropomorphic raccoon who is an expert marksman, weapon specialist, and master tactician. His name and aspects of his character were inspired by the Beatles' 1968 song...",
        "link": "https://en.wikipedia.org/wiki/Rocket%20Raccoon",
        "image": "https://upload.wikimedia.org/wikipedia/en/1/1b/Rocketraccoon.png",
        "id": "rocket-raccoon",
        "category": "Characters"
    },
    {
        "name": "Groot",
        "description": "Groot () is a character appearing in American comic books published by Marvel Comics.",
        "details": "Groot () is a character appearing in American comic books published by Marvel Comics. Created by Stan Lee, Larry Lieber and Jack Kirby, the character first appeared in Tales to Astonish #13 (November 1960). An extraterrestrial, sentient tree-like creature, the original Groot first appeared as an invader that intended to capture humans for experimentation. The character's speech capability is limit...",
        "link": "https://en.wikipedia.org/wiki/Groot",
        "image": "https://upload.wikimedia.org/wikipedia/en/3/3b/Groot.png",
        "id": "groot",
        "category": "Characters"
    },
    {
        "name": "Captain Marvel",
        "description": "Captain Marvel is the name of several superheroes appearing in American comic books published by Marvel Comics.",
        "details": "Captain Marvel is the name of several superheroes appearing in American comic books published by Marvel Comics. Most of these versions exist in Marvel's main shared universe, known as the Marvel Universe.  The original Captain Marvel is Mar-Vell and the current incarnation of the character is Carol Danvers. In the Marvel Cinematic Universe, Carol Danvers is Captain Marvel, portrayed by McKenna Gra...",
        "link": "https://en.wikipedia.org/wiki/Captain%20Marvel%20(Marvel%20Comics)",
        "image": "https://upload.wikimedia.org/wikipedia/en/3/3e/Generations_Captain_Marvel_%26_Captain_Mar-Vell.jpg",
        "id": "captain-marvel--marvel-comics-",
        "category": "Characters"
    },
    {
        "name": "Falcon",
        "description": "The Falcon (Samuel Thomas \"Sam\" Wilson) is a superhero appearing in American comic books published by Marvel Comics.",
        "details": "The Falcon (Samuel Thomas \"Sam\" Wilson) is a superhero appearing in American comic books published by Marvel Comics. The character was introduced by writer-editor Stan Lee and artist Gene Colan in Captain America #117 (Sept. 1969). Samuel Wilson, known by his superhero alias Falcon, uses mechanical wings to fly, defend, and attack. He also has limited telepathic and empathic control over birds. Af...",
        "link": "https://en.wikipedia.org/wiki/Falcon%20(comics)",
        "image": "https://upload.wikimedia.org/wikipedia/en/2/2e/TheFalcon.jpg",
        "id": "falcon--comics-",
        "category": "Characters"
    },
    {
        "name": "Winter Soldier",
        "description": "Winter Soldier or Winter Soldiers may refer to:.",
        "details": "Winter Soldier or Winter Soldiers may refer to:...",
        "link": "https://en.wikipedia.org/wiki/Winter%20Soldier",
        "image": "Ch8.jpg",
        "id": "winter-soldier",
        "category": "Characters"
    },
    {
        "name": "Loki",
        "description": "The God of Mischief and adoptive brother of Thor, Loki is a cunning strategist and master of illusions.",
        "details": "Born to King Laufey of the Frost Giants but raised as an Asgardian prince, Loki has spent his life seeking power and approval. His journey has taken him from a villainous conqueror to a reluctant hero and protector of the multiverse.",
        "link": "https://en.wikipedia.org/wiki/Loki%20(Marvel%20Comics)",
        "image": "https://static.wikia.nocookie.net/marvelcinematicuniverse/images/9/96/Loki-Laufeyson-S2.jpg/revision/latest?cb=20240417150141",
        "id": "loki--marvel-comics-",
        "category": "Characters"
    },
    {
        "name": "Thanos",
        "description": "Thanos () is a supervillain appearing in American comic books published by Marvel Comics.",
        "details": "Thanos () is a supervillain appearing in American comic books published by Marvel Comics. Created by writer-artist Jim Starlin, the character first appeared in The Invincible Iron Man #55 (cover date February 1973). An Eternal–Deviant warlord from the moon Titan, Thanos is regarded as one of the most powerful beings in the Marvel Universe. Due to his genocidal tendencies, he has clashed with many ...",
        "link": "https://en.wikipedia.org/wiki/Thanos",
        "image": "https://upload.wikimedia.org/wikipedia/en/b/b7/Thanos_%28Infobox_image%29.png",
        "id": "thanos",
        "category": "Characters"
    },
    {
        "name": "Wolverine",
        "description": "Wolverine is a superhero appearing in American comic books published by Marvel Comics.",
        "details": "Wolverine is a superhero appearing in American comic books published by Marvel Comics. The character first appeared in the comic book The Incredible Hulk #180 (1974) and is best known as a member of the superhero team the X-Men. Wolverine is the alias of James Howlett (also known as Logan), a mutant born in Canada in the late 19th century. He possesses a range of superpowers including highly advan...",
        "link": "https://en.wikipedia.org/wiki/Wolverine%20(character)",
        "image": "Ch1.jpeg",
        "id": "wolverine--character-",
        "category": "Characters"
    },
    {
        "name": "Deadpool",
        "description": "Deadpool is a character appearing in American comic books published by Marvel Comics.",
        "details": "Deadpool is a character appearing in American comic books published by Marvel Comics. Created by Fabian Nicieza and Rob Liefeld, the character first appeared in New Mutants #98 (December 1990). In his comic book appearances, Deadpool is initially depicted as a supervillain of the New Mutants and X-Force, though later stories would portray him as an antihero. Deadpool is the alter ego of Wade Wilso...",
        "link": "https://en.wikipedia.org/wiki/Deadpool",
        "image": "https://upload.wikimedia.org/wikipedia/en/c/ca/Deadpool.png",
        "id": "deadpool",
        "category": "Characters"
    },
    {
        "name": "Professor X",
        "description": "Professor X (Prof.",
        "details": "Professor X (Prof. Charles Francis Xavier) is a character appearing in American comic books published by Marvel Comics. Created by writer Stan Lee and artist/co-writer Jack Kirby, the character first appeared in The X-Men #1 (September 1963). The character is depicted as the founder and occasional leader of the X-Men. Xavier is a member of a subspecies of humans known as mutants, who are born with...",
        "link": "https://en.wikipedia.org/wiki/Professor%20X",
        "image": "https://upload.wikimedia.org/wikipedia/en/a/a8/Professor_X.png",
        "id": "professor-x",
        "category": "Characters"
    },
    {
        "name": "Magneto",
        "description": "Magneto () is a character appearing in American comic books published by Marvel Comics, commonly in association with the X-Men.",
        "details": "Magneto () is a character appearing in American comic books published by Marvel Comics, commonly in association with the X-Men. Created by writer Stan Lee and artist/co-writer Jack Kirby, the character first appeared in The X-Men #1 (cover-dated September 1963) as an adversary of the X-Men. Magneto is a powerful mutant, one of a fictional subspecies of humanity born with superhuman abilities, who ...",
        "link": "https://en.wikipedia.org/wiki/Magneto%20(Marvel%20Comics)",
        "image": "https://upload.wikimedia.org/wikipedia/commons/1/15/SDCC13_-_Ian_McKellen.jpg",
        "id": "magneto--marvel-comics-",
        "category": "Characters"
    },
    {
        "name": "Storm",
        "description": "Storm is a superhero appearing in American comic books published by Marvel Comics.",
        "details": "Storm is a superhero appearing in American comic books published by Marvel Comics. Created by writer Len Wein and artist Dave Cockrum, the character first appeared in Giant-Size X-Men #1 (May 1975). Descended from a long line of African witch-priestesses, Storm is a member of a fictional subspecies of humans born with superhuman abilities known as mutants. She is able to control the weather and at...",
        "link": "https://en.wikipedia.org/wiki/Storm%20(Marvel%20Comics)",
        "image": "https://upload.wikimedia.org/wikipedia/en/3/34/Storm_%28Ororo_Munroe%29.png",
        "id": "storm--marvel-comics-",
        "category": "Characters"
    },
    {
        "name": "Jean Grey",
        "description": "Jean Grey is a character appearing in American comic books published by Marvel Comics.",
        "details": "Jean Grey is a character appearing in American comic books published by Marvel Comics. Created by writer Stan Lee and artist/co-plotter Jack Kirby, the character first appeared in The X-Men #1 (September 1963). Jean Grey is a member of a subspecies of humans known as mutants—individuals born with superhuman abilities—with Jean possessing psionic powers. Initially capable of using only telekinesis,...",
        "link": "https://en.wikipedia.org/wiki/Jean%20Grey",
        "image": "https://upload.wikimedia.org/wikipedia/commons/0/05/Famke_Janssen_by_Gage_Skidmore_2.jpg",
        "id": "jean-grey",
        "category": "Characters"
    },
    {
        "name": "Cyclops",
        "description": "Cyclops is a superhero appearing in American comic books published by Marvel Comics and is a founding member of the X-Men.",
        "details": "Cyclops is a superhero appearing in American comic books published by Marvel Comics and is a founding member of the X-Men. Created by writer Stan Lee and artist/co-plotter Jack Kirby, the character first appeared in the comic book The X-Men. Cyclops is a member of a subspecies of humans known as mutants, born with superhuman abilities. Cyclops emits powerful beams of energy from his eyes and can o...",
        "link": "https://en.wikipedia.org/wiki/Cyclops%20(Marvel%20Comics)",
        "image": "https://upload.wikimedia.org/wikipedia/en/e/e9/Cyclops_%28Scott_Summers_circa_2019%29.png",
        "id": "cyclops--marvel-comics-",
        "category": "Characters"
    },
    {
        "name": "Rogue",
        "description": "Rogue is a character appearing in American comic books published by Marvel Comics, commonly in association with the X-Men.",
        "details": "Rogue is a character appearing in American comic books published by Marvel Comics, commonly in association with the X-Men. She first appeared in Avengers Annual #10 (1981). In the Marvel Universe, Rogue is depicted as a mutant, a subspecies of humans born with an \"X-gene\" that grants superhuman abilities. She is capable of absorbing the life force, attributes, memories, and superpowers of anyone t...",
        "link": "https://en.wikipedia.org/wiki/Rogue%20(Marvel%20Comics)",
        "image": "https://upload.wikimedia.org/wikipedia/en/d/d3/Excalibur_2019_-18.jpeg",
        "id": "rogue--marvel-comics-",
        "category": "Characters"
    },
    {
        "name": "Gambit",
        "description": "Gambit is a superhero appearing in American comic books published by Marvel Comics, usually those featuring the X-Men, a group of which Gambit is typically depicted as a member.",
        "details": "Gambit is a superhero appearing in American comic books published by Marvel Comics, usually those featuring the X-Men, a group of which Gambit is typically depicted as a member. The character was created by writer Chris Claremont and artist Jim Lee. Drawn by artist Mike Collins, Gambit made his first appearances in The Uncanny X-Men Annual #14 (July 1990) and The Uncanny X-Men #266 (August 1990). ...",
        "link": "https://en.wikipedia.org/wiki/Gambit%20(Marvel%20Comics)",
        "image": "https://upload.wikimedia.org/wikipedia/en/9/94/Gambit_%28Marvel_Comics%29.png",
        "id": "gambit--marvel-comics-",
        "category": "Characters"
    },
    {
        "name": "Beast",
        "description": "Beast is a fictional character appearing in American comic books published by Marvel Comics and is a founding member of the X-Men.",
        "details": "Beast is a fictional character appearing in American comic books published by Marvel Comics and is a founding member of the X-Men. The character was introduced as a mutant possessing ape-like superhuman physical strength and agility, oversized hands and feet, a genius-level intellect, and otherwise normal appearance and speech. Eventually being referred to simply as \"Beast\", Dr. Henry Philip \"Hank...",
        "link": "https://en.wikipedia.org/wiki/Beast%20(Marvel%20Comics)",
        "image": "https://upload.wikimedia.org/wikipedia/en/0/0b/Beast_%28Hank_McCoy_-_circa_2019%29.png",
        "id": "beast--marvel-comics-",
        "category": "Characters"
    },
    {
        "name": "Daredevil",
        "description": "Daredevil is a superhero appearing in American comic books published by Marvel Comics.",
        "details": "Daredevil is a superhero appearing in American comic books published by Marvel Comics. Created by writer-editor Stan Lee and artist Bill Everett, with some input from Jack Kirby, the character first appeared in Daredevil #1 (April 1964).  Daredevil is the alias of Matthew Michael Murdock, a lawyer from Hell's Kitchen who was blinded in childhood in a chemical accident that enhanced his other sense...",
        "link": "https://en.wikipedia.org/wiki/Daredevil%20(Marvel%20Comics%20character)",
        "image": "https://upload.wikimedia.org/wikipedia/en/1/14/Daredevil_65.jpg",
        "id": "daredevil--marvel-comics-character-",
        "category": "Characters"
    },
    {
        "name": "Punisher",
        "description": "The Punisher (Francis G.",
        "details": "The Punisher (Francis G. \"Frank\" Castle, born Castiglione) is an antihero appearing in American comic books published by Marvel Comics. The character was created by writer Gerry Conway and artists John Romita Sr. and Ross Andru. The character is a vigilante who employs violence and killing in his campaign against crime. Driven by the deaths of his wife and two children, who were killed by the mob ...",
        "link": "https://en.wikipedia.org/wiki/Punisher",
        "image": "https://upload.wikimedia.org/wikipedia/en/d/d3/Punisher_%28Frank_Castle%29.png",
        "id": "punisher",
        "category": "Characters"
    },
    {
        "name": "Ghost Rider",
        "description": "Ghost Rider (Johnathon \"Johnny\" Blaze) is a fictional character appearing in American comic books published by Marvel Comics.",
        "details": "Ghost Rider (Johnathon \"Johnny\" Blaze) is a fictional character appearing in American comic books published by Marvel Comics. He is the second Marvel character to use the name Ghost Rider, following Carter Slade (the Western comics hero later known as the Phantom Rider) and preceding Daniel Ketch, Alejandra Jones, and Robbie Reyes. The character's story begins when motorcycle stuntman Johnny Blaze...",
        "link": "https://en.wikipedia.org/wiki/Ghost%20Rider%20(Johnny%20Blaze)",
        "image": "https://upload.wikimedia.org/wikipedia/en/1/1f/GhostRiderCVR001b.jpg",
        "id": "ghost-rider--johnny-blaze-",
        "category": "Characters"
    },
    {
        "name": "Moon Knight",
        "description": "Moon Knight is a superhero appearing in American comic books published by Marvel Comics.",
        "details": "Moon Knight is a superhero appearing in American comic books published by Marvel Comics. Created by writer Doug Moench and artist Don Perlin, the character first appeared in Werewolf by Night #32 (August 1975) as a mercenary antagonist before being recast as a superhero in subsequent appearances. Moon Knight is typically portrayed as a street-level vigilante with minimal superhuman abilities, rely...",
        "link": "https://en.wikipedia.org/wiki/Moon%20Knight",
        "image": "https://upload.wikimedia.org/wikipedia/en/4/4a/Moon_Knight_%28Marc_Spector%29.png",
        "id": "moon-knight",
        "category": "Characters"
    },
    {
        "name": "Namor",
        "description": "Namor (), also known as the Sub-Mariner, is a character appearing in American comic books published by Marvel Comics.",
        "details": "Namor (), also known as the Sub-Mariner, is a character appearing in American comic books published by Marvel Comics. Created by writer-artist Bill Everett for comic book packager Funnies Inc., the character first appeared in Motion Picture Funnies Weekly #1 (uncirculated). Namor first appeared publicly in Marvel Comics #1 (cover-dated October 1939). It was the first comic book from Timely Comics,...",
        "link": "https://en.wikipedia.org/wiki/Namor",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/a/ad/Namor_the_Sub-Mariner_1.jpg/220px-Namor_the_Sub-Mariner_1.jpg",
        "id": "namor",
        "category": "Characters"
    },
    {
        "name": "She-Hulk",
        "description": "She-Hulk (Jennifer Susan Walters) is a  character appearing in American comic books published by Marvel Comics.",
        "details": "She-Hulk (Jennifer Susan Walters) is a  character appearing in American comic books published by Marvel Comics. Created by writer Stan Lee and artist John Buscema, she first appeared in The Savage She-Hulk #1 (November 1979). Walters is a lawyer who, after an assassination attempt, received an emergency blood transfusion from her cousin, Bruce Banner, and acquired a milder version of his Hulk cond...",
        "link": "https://en.wikipedia.org/wiki/She-Hulk",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/b/be/She-Hulk_Vol_4_1.jpg/220px-She-Hulk_Vol_4_1.jpg",
        "id": "she-hulk",
        "category": "Characters"
    },
    {
        "name": "Spider-Gwen",
        "description": "Gwen Stacy of Earth-65, also known as Ghost-Spider, protects her city with style and grace.",
        "details": "In an alternate universe, it was Gwen Stacy who was bitten by a radioactive spider instead of Peter Parker. She balances her life as a drummer in The Mary Janes with her responsibilities as a hero across the multiverse.",
        "link": "https://en.wikipedia.org/wiki/Spider-Gwen",
        "image": "https://static.wikia.nocookie.net/intothespiderverse/images/a/a1/Gwen-pose-3_ver_1.png/revision/latest?cb=20231020222326",
        "id": "spider-gwen",
        "category": "Characters"
    },
    {
        "name": "Miles Morales",
        "description": "A teenage prodigy who took up the mantle of Spider-Man to protect Brooklyn and the multiverse.",
        "details": "Bitten by a different radioactive spider, Miles Morales discovered powers Peter Parker never had—including camouflage and venom blasts. He is the ultimate proof that anyone can wear the mask.",
        "link": "https://en.wikipedia.org/wiki/Miles%20Morales",
        "image": "https://static.wikia.nocookie.net/heroes-and-villain/images/7/70/Miles_%28Into_the_spiderverse%29.png/revision/latest?cb=20211003190217",
        "id": "miles-morales",
        "category": "Characters"
    },
    {
        "name": "Doctor Doom",
        "description": "Doctor Doom is a supervillain appearing in American comic books published by Marvel Comics.",
        "details": "Doctor Doom is a supervillain appearing in American comic books published by Marvel Comics. Created by Stan Lee and Jack Kirby, the character first appeared in The Fantastic Four #5 (1962), and has since endured as the archenemy of the superhero team the Fantastic Four. Victor Werner von Doom is the monarch of the fictional European country of Latveria who uses his mastery of both science and sorc...",
        "link": "https://en.wikipedia.org/wiki/Doctor%20Doom",
        "image": "Doom.jpg",
        "id": "doctor-doom",
        "category": "Characters"
    },
    {
        "name": "Magneto",
        "description": "A magneto is an electrical generator that uses permanent magnets to produce periodic pulses of alternating current.",
        "details": "A magneto is an electrical generator that uses permanent magnets to produce periodic pulses of alternating current. Unlike a dynamo, a magneto does not contain a commutator to produce direct current. It is categorized as a form of alternator, although it is usually considered distinct from most other alternators, which use field coils rather than permanent magnets. Hand-cranked magneto generators ...",
        "link": "https://en.wikipedia.org/wiki/Magneto",
        "image": "Ch7.jpg",
        "id": "magneto",
        "category": "Characters"
    },
    {
        "name": "Mystique",
        "description": "Mystique is a character appearing in American comic books published by Marvel Comics.",
        "details": "Mystique is a character appearing in American comic books published by Marvel Comics. Created by writer Chris Claremont and artist David Cockrum, the character first appeared in Ms. Marvel #16 (April 1978). A member of a subspecies of humanity known as mutants who are born with superhuman abilities, Mystique is a shapeshifter who can perfectly mimic the appearance and voice of any person. Her natu...",
        "link": "https://en.wikipedia.org/wiki/Mystique%20(character)",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/c/c8/Mystique_%28Marvel_Comics_character%29.png/220px-Mystique_%28Marvel_Comics_character%29.png",
        "id": "mystique--character-",
        "category": "Characters"
    },
    {
        "name": "Sabretooth",
        "description": "Sabretooth is a character appearing in American comic books published by Marvel Comics.",
        "details": "Sabretooth is a character appearing in American comic books published by Marvel Comics. Created by Chris Claremont and John Byrne, he first appeared in Iron Fist #14 (August 1977) and was initially depicted as a serial killer known as \"the Slasher\", before being developed into a villain associated with the X-Men during the \"Mutant Massacre\" crossover in 1986. This portrayal of Sabretooth has endur...",
        "link": "https://en.wikipedia.org/wiki/Sabretooth%20(character)",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/2/22/Sabretooth.png/220px-Sabretooth.png",
        "id": "sabretooth--character-",
        "category": "Characters"
    },
    {
        "name": "Colossus",
        "description": "Colossus (Piotr Nikolayevich \"Peter\" Rasputin; Russian: Пётр Николаевич Распутин) is a character appearing in American comic books published by Marvel Comics.",
        "details": "Colossus (Piotr Nikolayevich \"Peter\" Rasputin; Russian: Пётр Николаевич Распутин) is a character appearing in American comic books published by Marvel Comics. Created by writer Len Wein and artist Dave Cockrum, he first appeared in Giant-Size X-Men #1 (May 1975). A Russian mutant, he is a member of the X-Men. Colossus is able to transform himself into a metallic form, making him the physically str...",
        "link": "https://en.wikipedia.org/wiki/Colossus%20(character)",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/7/73/Colossus_%28Hank_McCoy_-_circa_2019%29.png/220px-Colossus_%28Hank_McCoy_-_circa_2019%29.png",
        "id": "colossus--character-",
        "category": "Characters"
    },
    {
        "name": "Iceman",
        "description": "Iceman (Robert Louis \"Bobby\" Drake) is a superhero appearing in American comic books published by Marvel Comics and is a founding member of the X-Men.",
        "details": "Iceman (Robert Louis \"Bobby\" Drake) is a superhero appearing in American comic books published by Marvel Comics and is a founding member of the X-Men. Created by writer Stan Lee and artist/co-plotter Jack Kirby, the character first appeared in The X-Men #1 (Sept. 1963). Iceman is a mutant born with superhuman abilities. He has the ability to manipulate ice and cold by freezing water vapor around h...",
        "link": "https://en.wikipedia.org/wiki/Iceman%20(Marvel%20Comics)",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/1/12/Iceman.png/220px-Iceman.png",
        "id": "iceman--marvel-comics-",
        "category": "Characters"
    }
],
    movies: [
    {
        "name": "The Avengers",
        "description": "Earth's Mightiest Heroes assemble to defend the world from intergalactic threats.",
        "details": "Nick Fury, director of S.H.I.E.L.D., initiates the Avengers Initiative to recruit extraordinay individuals to fight the battles that humanity never could. The team includes Iron Man, Captain America, Thor, the Hulk, Black Widow, and Hawkeye.",
        "link": "https://en.wikipedia.org/wiki/The%20Avengers%20(2012%20film)",
        "image": "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
        "id": "the-avengers--2012-film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Iron Man",
        "description": "Iron Man is a 2008 American superhero film based on the Marvel Comics character of the same name.",
        "details": "Iron Man is a 2008 American superhero film based on the Marvel Comics character of the same name. Produced by Marvel Studios and distributed by Paramount Pictures, it is the first film in the Marvel Cinematic Universe (MCU). Directed by Jon Favreau from a screenplay by the writing teams of Mark Fergus & Hawk Ostby and Art Marcum & Matt Holloway, the film stars Robert Downey Jr. as Tony Stark / Iro...",
        "link": "https://en.wikipedia.org/wiki/Iron%20Man%20(2008%20film)",
        "image": "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg",
        "id": "iron-man--2008-film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Captain America: The Winter Soldier",
        "description": "Steve Rogers faces a mysterious new threat from his past while navigating a complex web of conspiracy.",
        "details": "Working with S.H.I.E.L.D., Steve Rogers uncovers a deep-seated conspiracy that threatens global security. He must team up with Black Widow and the Falcon to take down the legendary Winter Soldier.",
        "link": "https://en.wikipedia.org/wiki/Captain%20America%3A%20The%20Winter%20Soldier",
        "image": "https://image.tmdb.org/t/p/w500/tVFRpFw3xTedgPGqxW0AOI8Qhh0.jpg",
        "id": "captain-america--the-winter-soldier",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Black Panther",
        "description": "Black Panther is a 2018 American superhero film based on the Marvel Comics character of the same name.",
        "details": "Black Panther is a 2018 American superhero film based on the Marvel Comics character of the same name. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is the 18th film in the Marvel Cinematic Universe (MCU). The film was directed by Ryan Coogler, who co-wrote the screenplay with Joe Robert Cole, and it stars Chadwick Boseman as T'Challa / Black Panther alongsi...",
        "link": "https://en.wikipedia.org/wiki/Black%20Panther%20(film)",
        "image": "https://image.tmdb.org/t/p/w500/uxzzNc0Wle9Bs9P9cyNLy9pY7Y0.jpg",
        "id": "black-panther--film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Avengers: Infinity War",
        "description": "The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos.",
        "details": "As the Avengers and their allies have continued to protect the world from threats too large for any one hero to handle, a new danger has emerged from the cosmic shadows: Thanos. A despot of intergalactic infamy, his goal is to collect all six Infinity Stones.",
        "link": "https://en.wikipedia.org/wiki/Avengers%3A%20Infinity%20War",
        "image": "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
        "id": "avengers--infinity-war",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Avengers: Endgame",
        "description": "The epic conclusion to the Infinity Saga, where the Avengers take one final stand against Thanos.",
        "details": "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to restore balance to the universe.",
        "link": "https://en.wikipedia.org/wiki/Avengers%3A%20Endgame",
        "image": "https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg",
        "id": "avengers--endgame",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Spider-Man: No Way Home",
        "description": "Peter Parker's secret identity is revealed, leading to a multi-universal crisis.",
        "details": "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear, forcing Peter to discover what it truly means to be Spider-Man.",
        "link": "https://en.wikipedia.org/wiki/Spider-Man%3A%20No%20Way%20Home",
        "image": "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
        "id": "spider-man--no-way-home",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Doctor Strange",
        "description": "Doctor Strange is a 2016 American superhero film based on the Marvel Comics character of the same name.",
        "details": "Doctor Strange is a 2016 American superhero film based on the Marvel Comics character of the same name. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is the 14th film in the Marvel Cinematic Universe (MCU). The film was directed by Scott Derrickson from a screenplay he wrote with Jon Spaihts and C. Robert Cargill, and stars Benedict Cumberbatch as neurosurge...",
        "link": "https://en.wikipedia.org/wiki/Doctor%20Strange%20(2016%20film)",
        "image": "https://image.tmdb.org/t/p/w500/uGBVj7b0TsUQGT9p9qyLUZ9C0Y1.jpg",
        "id": "doctor-strange--2016-film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Thor: Ragnarok",
        "description": "Thor is imprisoned on the other side of the universe and finds himself in a deadly gladiatorial contest that pits him against his former ally and fellow Avenger—the Incredible Hulk!",
        "details": "Thor's quest for survival leads him in a race against time to prevent the all-powerful Hela from destroying his home world and the Asgardian civilization.",
        "link": "https://en.wikipedia.org/wiki/Thor%3A%20Ragnarok",
        "image": "https://image.tmdb.org/t/p/w500/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg",
        "id": "thor--ragnarok",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Iron Man 3",
        "description": "Iron Man 3 is a 2013 American superhero film based on the Marvel Comics character Iron Man, produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures.",
        "details": "Iron Man 3 is a 2013 American superhero film based on the Marvel Comics character Iron Man, produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures. It is the sequel to Iron Man (2008) and Iron Man 2 (2010), and the seventh film in the Marvel Cinematic Universe (MCU). The film was directed by Shane Black from a screenplay he co-wrote with Drew Pearce, and stars Robert Dow...",
        "link": "https://en.wikipedia.org/wiki/Iron%20Man%203",
        "image": "https://image.tmdb.org/t/p/w500/qhPtRULDX78ZXM6t3SafeJpGv8U.jpg",
        "id": "iron-man-3",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Captain America: Civil War",
        "description": "Captain America: Civil War is a 2016 American superhero film based on the Marvel Comics character Captain America, produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures.",
        "details": "Captain America: Civil War is a 2016 American superhero film based on the Marvel Comics character Captain America, produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures. It is the sequel to Captain America: The First Avenger (2011) and Captain America: The Winter Soldier (2014), and the 13th film in the Marvel Cinematic Universe (MCU). The film was directed by Anthony a...",
        "link": "https://en.wikipedia.org/wiki/Captain%20America%3A%20Civil%20War",
        "image": "https://image.tmdb.org/t/p/w500/rAGS6KogZBRuY666iYvY6869n9e.jpg",
        "id": "captain-america--civil-war",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Logan",
        "description": "Logan is a 2017 American neo-Western superhero film starring Hugh Jackman as the titular character.",
        "details": "Logan is a 2017 American neo-Western superhero film starring Hugh Jackman as the titular character. Based on the Marvel Comics character Wolverine, the film was directed by James Mangold, who co-wrote the screenplay with Michael Green and Scott Frank from a story by Mangold. It is the tenth installment in the X-Men film series and the third Wolverine solo film following X-Men Origins: Wolverine (2...",
        "link": "https://en.wikipedia.org/wiki/Logan%20(film)",
        "image": "https://image.tmdb.org/t/p/w500/fnbjc0DWV7uevAIzh7Sgbs6Ky6S.jpg",
        "id": "logan--film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Deadpool",
        "description": "Deadpool is a 2016 American  superhero film based on the Marvel Comics character Wade Wilson / Deadpool.",
        "details": "Deadpool is a 2016 American  superhero film based on the Marvel Comics character Wade Wilson / Deadpool. Directed by Tim Miller, in his feature directorial debut, and written by Rhett Reese and Paul Wernick, it is a spin-off of the X-Men film series and its overall eighth installment. Ryan Reynolds stars as the titular character, alongside Morena Baccarin, Ed Skrein, T.J. Miller, Gina Carano, and ...",
        "link": "https://en.wikipedia.org/wiki/Deadpool%20(film)",
        "image": "https://image.tmdb.org/t/p/w500/inVq3SuxqG4dQR2KiEuq3vIqZdy.jpg",
        "id": "deadpool--film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "X-Men: Days of Future Past",
        "description": "X-Men: Days of Future Past is a 2014 superhero film based on the Marvel Comics superhero team the X-Men.",
        "details": "X-Men: Days of Future Past is a 2014 superhero film based on the Marvel Comics superhero team the X-Men. It is the seventh installment in the X-Men film series and serves as a sequel to both The Wolverine (2013) and X-Men: First Class (2011). Directed by Bryan Singer and written by Simon Kinberg, the film features an ensemble cast, including Hugh Jackman, James McAvoy, Michael Fassbender, Jennifer...",
        "link": "https://en.wikipedia.org/wiki/X-Men%3A%20Days%20of%20Future%20Past",
        "image": "https://image.tmdb.org/t/p/w500/hY9Y78S97p3mgR77Xv7A9P9905R.jpg",
        "id": "x-men--days-of-future-past",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Spider-Man 2",
        "description": "Spider-Man 2 is a 2004 American superhero film based on the Marvel Comics character Spider-Man.",
        "details": "Spider-Man 2 is a 2004 American superhero film based on the Marvel Comics character Spider-Man. Directed by Sam Raimi and written by Alvin Sargent from a story conceived by Michael Chabon and the writing team of Alfred Gough and Miles Millar, it is the second installment in Raimi's Spider-Man trilogy, following the 2002 film. The film stars Tobey Maguire as Peter Parker / Spider-Man, alongside Kir...",
        "link": "https://en.wikipedia.org/wiki/Spider-Man%202",
        "image": "https://image.tmdb.org/t/p/w500/6By7m9S6p6M7L9R6N9f6N9f6N9f.jpg",
        "id": "spider-man-2",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "The Incredible Hulk",
        "description": "The Incredible Hulk is a 2008 American superhero film based on the Marvel Comics character the Hulk.",
        "details": "The Incredible Hulk is a 2008 American superhero film based on the Marvel Comics character the Hulk. Produced by Marvel Studios and Valhalla Motion Pictures, and distributed by Universal Pictures, it is the second film in the Marvel Cinematic Universe (MCU). It was directed by Louis Leterrier from a screenplay by Zak Penn, and stars Edward Norton as Bruce Banner alongside Liv Tyler, Tim Roth, Will...",
        "link": "https://en.wikipedia.org/wiki/The%20Incredible%20Hulk%20(film)",
        "image": "https://image.tmdb.org/t/p/w500/6yN7M9S6p6M7L9R6N9f6N9f6N9f.jpg",
        "id": "the-incredible-hulk--film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Ant-Man",
        "description": "Ant-Man is a 2015 American superhero film based on the Marvel Comics characters of the same name: Scott Lang and Hank Pym.",
        "details": "Ant-Man is a 2015 American superhero film based on the Marvel Comics characters of the same name: Scott Lang and Hank Pym. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is the 12th film in the Marvel Cinematic Universe (MCU). The film was directed by Peyton Reed from a screenplay by the writing teams of Edgar Wright & Joe Cornish and Adam McKay & Paul Rudd. ...",
        "link": "https://en.wikipedia.org/wiki/Ant-Man%20(film)",
        "image": "https://image.tmdb.org/t/p/w500/49S7M9S6p6M7L9R6N9f6N9f6N9f.jpg",
        "id": "ant-man--film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Black Widow",
        "description": "Black Widow is a 2021 American superhero film based on Marvel Comics featuring the character of the same name.",
        "details": "Black Widow is a 2021 American superhero film based on Marvel Comics featuring the character of the same name. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is the 24th film in the Marvel Cinematic Universe (MCU). The film was directed by Cate Shortland from a screenplay by Eric Pearson and stars Scarlett Johansson as Natasha Romanoff / Black Widow alongside...",
        "link": "https://en.wikipedia.org/wiki/Black%20Widow%20(2021%20film)",
        "image": "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDp9Qp9qyLUZ9C0Y1.jpg",
        "id": "black-widow--2021-film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Eternals",
        "description": "Eternals is a 2021 American superhero film based on the Marvel Comics race the Eternals.",
        "details": "Eternals is a 2021 American superhero film based on the Marvel Comics race the Eternals. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is the 26th film in the Marvel Cinematic Universe (MCU). The film was directed by Chloé Zhao, who wrote the screenplay with Patrick Burleigh, Ryan Firpo, and Kaz Firpo. It stars an ensemble cast including Gemma Chan, Richard ...",
        "link": "https://en.wikipedia.org/wiki/Eternals%20(film)",
        "image": "https://image.tmdb.org/t/p/w500/bcM2T6WMUDp9Qp9qyLUZ9C0Y1.jpg",
        "id": "eternals--film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Shang-Chi and the Legend of the Ten Rings",
        "description": "Shang-Chi and the Legend of the Ten Rings is a 2021 American superhero film based on Marvel Comics featuring the character Shang-Chi.",
        "details": "Shang-Chi and the Legend of the Ten Rings is a 2021 American superhero film based on Marvel Comics featuring the character Shang-Chi. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is the 25th film in the Marvel Cinematic Universe (MCU). The film was directed by Destin Daniel Cretton from a screenplay he wrote with Dave Callaham and Andrew Lanham, and stars S...",
        "link": "https://en.wikipedia.org/wiki/Shang-Chi%20and%20the%20Legend%20of%20the%20Ten%20Rings",
        "image": "https://image.tmdb.org/t/p/w500/1BIoJGKOS17y697XF9LSEpZ_C8i.jpg",
        "id": "shang-chi-and-the-legend-of-the-ten-rings",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Blade",
        "description": "Blade is a 1998 American superhero film based on the Marvel Comics character.",
        "details": "Blade is a 1998 American superhero film based on the Marvel Comics character. The first  installment in the Blade franchise, it was directed by Stephen Norrington and written by David S. Goyer. Wesley Snipes stars as Blade, a human with vampire strengths but not their weaknesses, who battles other vampires. The supporting cast includes Stephen Dorff, Kris Kristofferson and N'Bushe Wright. Blade wa...",
        "link": "https://en.wikipedia.org/wiki/Blade%20(1998%20film)",
        "image": "https://image.tmdb.org/t/p/w500/3UBlM2T6WMUDp9Qp9qyLUZ9C0Y1.jpg",
        "id": "blade--1998-film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Fantastic Four",
        "description": "Fantastic Four (sometimes stylized as Fantastic 4) is a 2005 superhero film based on the Marvel Comics superhero team created by Stan Lee and Jack Kirby.",
        "details": "Fantastic Four (sometimes stylized as Fantastic 4) is a 2005 superhero film based on the Marvel Comics superhero team created by Stan Lee and Jack Kirby. It was directed by Tim Story and written by Mark Frost and Michael France. The film stars Ioan Gruffudd, Jessica Alba, Chris Evans, Michael Chiklis, Julian McMahon, and Kerry Washington. The film follows the origins of the titular team as they le...",
        "link": "https://en.wikipedia.org/wiki/Fantastic%20Four%20(2005%20film)",
        "image": "https://image.tmdb.org/t/p/w500/afM2T6WMUDp9Qp9qyLUZ9C0Y1.jpg",
        "id": "fantastic-four--2005-film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Ghost Rider",
        "description": "Ghost Rider is a 2007 American superhero film written and directed by Mark Steven Johnson.",
        "details": "Ghost Rider is a 2007 American superhero film written and directed by Mark Steven Johnson. Based on the Marvel Comics character of the same name, it was produced by Columbia Pictures in association with Marvel Entertainment, Crystal Sky Pictures, and Relativity Media, and distributed by Sony Pictures Releasing. The film stars Nicolas Cage as the titular character, with Eva Mendes, Wes Bentley, Sam...",
        "link": "https://en.wikipedia.org/wiki/Ghost%20Rider%20(2007%20film)",
        "image": "https://image.tmdb.org/t/p/w500/tRM2T6WMUDp9Qp9qyLUZ9C0Y1.jpg",
        "id": "ghost-rider--2007-film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    },
    {
        "name": "Venom",
        "description": "Venom is a 2018 American superhero film based on the character from Marvel Comics.",
        "details": "Venom is a 2018 American superhero film based on the character from Marvel Comics. The first film in Sony's Spider-Man Universe (SSU), it was directed by Ruben Fleischer from a screenplay by Jeff Pinkner, Scott Rosenberg, and Kelly Marcel. Tom Hardy stars as Eddie Brock and Venom, alongside Michelle Williams, Riz Ahmed, Scott Haze, and Reid Scott. In the film, Eddie, a struggling journalist, gains...",
        "link": "https://en.wikipedia.org/wiki/Venom%20(2018%20film)",
        "image": "https://image.tmdb.org/t/p/w500/2uR2T6WMUDp9Qp9qyLUZ9C0Y1.jpg",
        "id": "venom--2018-film-",
        "category": "Movies",
        "platforms": [
            "Disney+ Hotstar",
            "Netflix",
            "Amazon Prime"
        ]
    }
],
    games: [
    {
        "id": "g1",
        "name": "Marvel's Spider-Man 2",
        "category": "Games",
        "image": "./G1.jpg",
        "description": "Peter Parker and Miles Morales return for an exciting new adventure.",
        "details": "Swing, jump, and utilize the new Web Wings to travel across Marvel’s New York.",
        "link": "https://www.playstation.com/en-in/games/marvels-spider-man-2/"
    },
    {
        "id": "g2",
        "name": "Marvel SNAP",
        "category": "Games",
        "image": "./G2.jpg",
        "description": "Fast-paced strategic card battler.",
        "details": "Assemble your MARVEL dream team from a super-sized roster of your favorite heroes and villains.",
        "link": "https://www.marvelsnap.com/"
    },
    {
        "id": "g3",
        "name": "Marvel Rivals",
        "category": "Games",
        "image": "./G3.jpg",
        "description": "Team-based Super Hero shooter.",
        "details": "Choose from a vast array of fan-favorite Marvel Super Heroes and Super Villains.",
        "link": "https://www.marvelrivals.com/"
    },
    {
        "id": "g4",
        "name": "Marvel's Avengers",
        "category": "Games",
        "image": "./G4.jpg",
        "description": "Epic third-person action-adventure game.",
        "details": "Combine an original, cinematic story with single-player and co-operative gameplay.",
        "link": "https://avengers.square-enix-games.com/"
    }
],
    comics: [
    {
        "name": "Amazing Fantasy",
        "description": "Amazing Adult Fantasy, retitled Amazing Fantasy in its final issue, is an American comic book anthology series published by Marvel Comics from 1961 through 1962, with the latter title revived with superhero features in 1995 and in the 2000s.",
        "details": "Amazing Adult Fantasy, retitled Amazing Fantasy in its final issue, is an American comic book anthology series published by Marvel Comics from 1961 through 1962, with the latter title revived with superhero features in 1995 and in the 2000s. The final 1960s issue, Amazing Fantasy #15 (cover-dated Aug. 1962), introduced the popular superhero Spider-Man who would go on to become one of the most famo...",
        "link": "https://en.wikipedia.org/wiki/Amazing%20Fantasy",
        "image": "Comics1.jpg",
        "id": "amazing-fantasy--15",
        "category": "Comics"
    },
    {
        "name": "The Avengers",
        "description": "The Avengers is an American comic book series published by Marvel Comics that features the superhero team Avengers.",
        "details": "The Avengers is an American comic book series published by Marvel Comics that features the superhero team Avengers. The series first appeared in The Avengers no. 1 in September 1963, created by writer Stan Lee and artist Jack Kirby. It was developed as a team title that brought together established Marvel characters. It has since become one of the publisher’s longest-running and most prominent fra...",
        "link": "https://en.wikipedia.org/wiki/The%20Avengers%20(comic%20book)",
        "image": "Comics2.jpg",
        "id": "the-avengers--comic-book---1",
        "category": "Comics"
    },
    {
        "name": "The X-Men",
        "description": "No description available.",
        "details": "No details available.",
        "link": "https://en.wikipedia.org/wiki/The%20X-Men",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/5/54/X-Men_1.jpg/220px-X-Men_1.jpg",
        "id": "the-x-men--1",
        "category": "Comics"
    },
    {
        "name": "The Incredible Hulk",
        "description": "No description available.",
        "details": "No details available.",
        "link": "https://en.wikipedia.org/wiki/The%20Incredible%20Hulk",
        "image": "Comics3.jpg",
        "id": "the-incredible-hulk--1",
        "category": "Comics"
    },
    {
        "name": "Journey into Mystery",
        "description": "Journey into Mystery is an American comic book series initially published by Atlas Comics, then by its successor, Marvel Comics.",
        "details": "Journey into Mystery is an American comic book series initially published by Atlas Comics, then by its successor, Marvel Comics. Initially a horror comics anthology, it changed to giant-monster and science fiction stories in the late 1950s. Beginning with issue #83 (cover dated Aug. 1962), it ran the superhero feature \"The Mighty Thor\", created by writers Stan Lee and Larry Lieber and artist Jack ...",
        "link": "https://en.wikipedia.org/wiki/Journey%20into%20Mystery",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/e/e0/Journey_into_Mystery_83.jpg/220px-Journey_into_Mystery_83.jpg",
        "id": "journey-into-mystery--83",
        "category": "Comics"
    },
    {
        "name": "Tales of Suspense",
        "description": "Tales of Suspense is the name of an American comic book anthology series, and two one-shot comics, all published by Marvel Comics.",
        "details": "Tales of Suspense is the name of an American comic book anthology series, and two one-shot comics, all published by Marvel Comics. The first, which ran from 1959 to 1968, began as a science-fiction anthology that served as a showcase for such artists as Jack Kirby, Steve Ditko, and Don Heck, then featured superheroes Captain America and Iron Man during the Silver Age of Comic Books before changing...",
        "link": "https://en.wikipedia.org/wiki/Tales%20of%20Suspense",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/e/e3/Tales_of_Suspense_39.jpg/220px-Tales_of_Suspense_39.jpg",
        "id": "tales-of-suspense--39",
        "category": "Comics"
    },
    {
        "name": "The Amazing Spider-Man",
        "description": "The Amazing Spider-Man is an ongoing American comic book series featuring the Marvel Comics superhero Spider-Man as its title character and main protagonist.",
        "details": "The Amazing Spider-Man is an ongoing American comic book series featuring the Marvel Comics superhero Spider-Man as its title character and main protagonist. Being in the mainstream continuity of the franchise, it was the character's first title, launching seven months after his introduction in the final issue of Amazing Fantasy. The series began publication with a March 1963 cover date and has be...",
        "link": "https://en.wikipedia.org/wiki/The%20Amazing%20Spider-Man",
        "image": "Comics4.jpeg",
        "id": "the-amazing-spider-man--121",
        "category": "Comics"
    },
    {
        "name": "Secret Wars",
        "description": "Marvel Super Heroes Secret Wars, commonly known as Secret Wars, is a 12-issue American comic book crossover limited series published from May 1984 to April 1985 by Marvel Comics.",
        "details": "Marvel Super Heroes Secret Wars, commonly known as Secret Wars, is a 12-issue American comic book crossover limited series published from May 1984 to April 1985 by Marvel Comics. The series was written by Jim Shooter, with art by Mike Zeck, Bob Layton, and John Beatty. It was tied in with a similarly named toy line from Mattel and a role-playing game of the same name from TSR, Inc.  ...",
        "link": "https://en.wikipedia.org/wiki/Secret%20Wars",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/Secret_Wars_1.jpg/220px-Secret_Wars_1.jpg",
        "id": "secret-wars",
        "category": "Comics"
    },
    {
        "name": "The Infinity Gauntlet",
        "description": "The Infinity Gauntlet is an American comic book storyline published by Marvel Comics.",
        "details": "The Infinity Gauntlet is an American comic book storyline published by Marvel Comics. In addition to an eponymous, six-issue limited series written by Jim Starlin and pencilled by George Pérez and Ron Lim, crossover chapters appeared in related comic books. Since its initial serialization from July to December 1991, the series has been reprinted in various formats and editions. The series' events ...",
        "link": "https://en.wikipedia.org/wiki/The%20Infinity%20Gauntlet",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/0/0e/Infinity_Gauntlet_1.jpg/220px-Infinity_Gauntlet_1.jpg",
        "id": "the-infinity-gauntlet",
        "category": "Comics"
    },
    {
        "name": "Civil War",
        "description": "\"Civil War\" is a 2006–07 Marvel Comics crossover event.",
        "details": "\"Civil War\" is a 2006–07 Marvel Comics crossover event. The storyline consists of an eponymous seven-issue limited series, written by Mark Millar and penciled by Steve McNiven, and various tie-in books. The storyline builds upon previous Marvel storylines, particularly \"Avengers Disassembled\", \"House of M\", and \"Decimation\". The series' tagline is \"Whose Side Are You On?\". Civil War explores the c...",
        "link": "https://en.wikipedia.org/wiki/Civil%20War%20(comics)",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/d/d7/Civil_War_1.jpg/220px-Civil_War_1.jpg",
        "id": "civil-war--comics-",
        "category": "Comics"
    },
    {
        "name": "House of M",
        "description": "\"House of M\" is a 2005 comic book storyline published by Marvel Comics, consisting of an eight-issue comic book limited series with a number of crossover tie-in books written by Brian Michael Bendis and illustrated by Olivier Coipel.",
        "details": "\"House of M\" is a 2005 comic book storyline published by Marvel Comics, consisting of an eight-issue comic book limited series with a number of crossover tie-in books written by Brian Michael Bendis and illustrated by Olivier Coipel. Its first issue appeared in June 2005 as a follow-up to the events of Excalibur (vol.3) and the Avengers Disassembled storyline. The Scarlet Witch, her twin brother Q...",
        "link": "https://en.wikipedia.org/wiki/House%20of%20M",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/0/05/House_of_M_1.jpg/220px-House_of_M_1.jpg",
        "id": "house-of-m",
        "category": "Comics"
    },
    {
        "name": "Old Man Logan",
        "description": "Old Man Logan is an alternative version of the superhero Wolverine appearing in American comic books published by Marvel Comics.",
        "details": "Old Man Logan is an alternative version of the superhero Wolverine appearing in American comic books published by Marvel Comics. This character is an aged version of Wolverine set in an alternate future universe in which the supervillains overthrew the superheroes. Created by writer Mark Millar and artist Steve McNiven, the character first appeared in a storyline of the same name, which ran in Wol...",
        "link": "https://en.wikipedia.org/wiki/Old%20Man%20Logan",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/7/7b/Old_Man_Logan_1.jpg/220px-Old_Man_Logan_1.jpg",
        "id": "old-man-logan",
        "category": "Comics"
    },
    {
        "name": "Planet Hulk",
        "description": "\"Planet Hulk\" is a Marvel Comics storyline that ran primarily through issues of The Incredible Hulk starting in 2006.",
        "details": "\"Planet Hulk\" is a Marvel Comics storyline that ran primarily through issues of The Incredible Hulk starting in 2006. Written by Greg Pak, it dealt with the Marvel heroes' decision to send the Hulk away, his acclimation to and conquest of the planet where he landed, Sakaar, and his efforts to return to Earth to take his revenge. There was also a special Planet Hulk: Gladiator Guidebook publication...",
        "link": "https://en.wikipedia.org/wiki/Planet%20Hulk",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/b/ba/Planet_Hulk_1.jpg/220px-Planet_Hulk_1.jpg",
        "id": "planet-hulk",
        "category": "Comics"
    },
    {
        "name": "The Death of Captain America",
        "description": "\"The Death of Captain America\", also known as \"The Death of the Dream\", is an eighteen-issue Captain America story arc written by Ed Brubaker with art by Steve Epting and published by Marvel Comics.",
        "details": "\"The Death of Captain America\", also known as \"The Death of the Dream\", is an eighteen-issue Captain America story arc written by Ed Brubaker with art by Steve Epting and published by Marvel Comics. The arc first appears in Captain America (vol. 5) #25–30. The first issue of the story arc, Captain America #25, was the highest selling comic for the month of its release. The story arc had wide-sweep...",
        "link": "https://en.wikipedia.org/wiki/The%20Death%20of%20Captain%20America",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/9/9b/Death_of_Captain_America_1.jpg/220px-Death_of_Captain_America_1.jpg",
        "id": "the-death-of-captain-america",
        "category": "Comics"
    },
    {
        "name": "Spider-Verse",
        "description": "Spider-Verse is a comic book series issued by Marvel Comics since 2014.",
        "details": "Spider-Verse is a comic book series issued by Marvel Comics since 2014. Its first major event/storyline started on November 5 in The Amazing Spider-Man (2014) No. 9  along with an individual issue named Spider-Verse Team-Up. This event took 20 publications to be completed and featured nearly every variant of Spider-People and Spider-Man that had appeared in the comics and other media in the over f...",
        "link": "https://en.wikipedia.org/wiki/Spider-Verse",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/1/1e/Spider-Verse_1.jpg/220px-Spider-Verse_1.jpg",
        "id": "spider-verse",
        "category": "Comics"
    },
    {
        "name": "The Dark Phoenix Saga",
        "description": "\"The Dark Phoenix Saga\" is an extended X-Men comic-book storyline published by Marvel Comics.",
        "details": "\"The Dark Phoenix Saga\" is an extended X-Men comic-book storyline published by Marvel Comics. Created by writer Chris Claremont and artist John Byrne, the storyline first appeared in X-Men #129 (January 1980). It focuses on the superhero Jean Grey and the cosmic entity Phoenix Force. The storyline commonly refers to the story in Uncanny X-Men #129–138 (January – October 1980) of Jean Grey's corrup...",
        "link": "https://en.wikipedia.org/wiki/The%20Dark%20Phoenix%20Saga",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/b/b3/Dark_Phoenix_Saga.jpg/220px-Dark_Phoenix_Saga.jpg",
        "id": "the-dark-phoenix-saga",
        "category": "Comics"
    },
    {
        "name": "Days of Future Past",
        "description": "\"Days of Future Past\" is a storyline in the Marvel Comics comic book The Uncanny X-Men issues #141–142, published in 1981.",
        "details": "\"Days of Future Past\" is a storyline in the Marvel Comics comic book The Uncanny X-Men issues #141–142, published in 1981. It deals with a dystopian future in which mutants are incarcerated in internment camps. An adult Kate Pryde transfers her mind into her younger self, the present-day Kitty Pryde, who brings the X-Men to prevent a fatal moment in history that triggers anti-mutant hysteria. The ...",
        "link": "https://en.wikipedia.org/wiki/Days%20of%20Future%20Past",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/b/b7/X-Men_141.jpg/220px-X-Men_141.jpg",
        "id": "days-of-future-past",
        "category": "Comics"
    }
],
    news: [
    {
        "id": "n1",
        "title": "Fantastic Four: First Steps Cast Revealed",
        "image": "./Fantastic.jpeg",
        "description": "Marvel Studios announces the official cast for the First Family.",
        "link": "https://www.marvel.com/articles/movies/fantastic-four-cast"
    },
    {
        "id": "n2",
        "title": "Spider-Man 4 Rumors Heat Up",
        "image": "./Brand.jpg",
        "description": "Reports suggest production will begin in early 2025.",
        "link": "https://www.marvel.com/articles/movies/spider-man-4-rumors"
    }
]
};