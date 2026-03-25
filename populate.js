const https = require('https');
const fs = require('fs');

const CHARACTERS = [
    'Iron Man', 'Spider-Man', 'Captain America', 'Thor (Marvel Comics)', 'Black Widow (Natasha Romanoff)',
    'Hulk', 'Black Panther (character)', 'Doctor Strange', 'Scarlet Witch', 'Vision (Marvel Comics)',
    'Ant-Man (Scott Lang)', 'Wasp (Janet van Dyne)', 'Star-Lord', 'Gamora', 'Drax the Destroyer',
    'Rocket Raccoon', 'Groot', 'Captain Marvel (Marvel Comics)', 'Falcon (comics)', 'Winter Soldier',
    'War Machine (Marvel Comics)', 'Loki (Marvel Comics)', 'Thanos', 'Wolverine (character)', 'Deadpool',
    'Professor X', 'Magneto (Marvel Comics)', 'Storm (Marvel Comics)', 'Jean Grey', 'Cyclops (Marvel Comics)',
    'Rogue (Marvel Comics)', 'Gambit (Marvel Comics)', 'Beast (Marvel Comics)', 'Nightcrawler (Marvel Comics)',
    'Daredevil (Marvel Comics character)', 'Punisher', 'Ghost Rider (Johnny Blaze)', 'Moon Knight',
    'Silver Surfer', 'Namor', 'She-Hulk', 'Ms. Marvel (Kamala Khan)', 'Spider-Gwen', 'Miles Morales', 'Doctor Doom',
    'Magneto', 'Mystique (character)', 'Sabretooth (character)', 'Colossus (character)', 'Iceman (Marvel Comics)'
];

const MOVIES = [
    'The Avengers (2012 film)', 'Iron Man (2008 film)', 'Captain America: The Winter Soldier',
    'Guardians of the Galaxy (film)', 'Black Panther (film)', 'Avengers: Infinity War', 'Avengers: Endgame',
    'Spider-Man: No Way Home', 'Doctor Strange (2016 film)', 'Thor: Ragnarok', 'Iron Man 3',
    'Captain America: Civil War', 'Logan (film)', 'Deadpool (film)', 'X-Men: Days of Future Past',
    'Spider-Man 2', 'The Incredible Hulk (film)', 'Ant-Man (film)', 'Black Widow (2021 film)',
    'Eternals (film)', 'Shang-Chi and the Legend of the Ten Rings', 'Blade (1998 film)',
    'Fantastic Four (2005 film)', 'Ghost Rider (2007 film)', 'Venom (2018 film)'
];

const COMICS = [
    'Amazing Fantasy #15', 'The Avengers (comic book) #1', 'Fantastic Four #1',
    'The X-Men #1', 'The Incredible Hulk #1', 'Journey into Mystery #83', 'Tales of Suspense #39',
    'The Amazing Spider-Man #121', 'Secret Wars', 'The Infinity Gauntlet',
    'Civil War (comics)', 'House of M', 'Old Man Logan', 'Planet Hulk', 'Annihilation (comics)',
    'The Death of Captain America', 'Spider-Verse', 'The Dark Phoenix Saga', 'Days of Future Past'
];

async function fetchWikiImage(title) {
    return new Promise((resolve) => {
        const parseUrl = `https://en.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(title)}&prop=images&format=json&origin=*`;
        const options = { headers: { 'User-Agent': 'MarvelWebsiteBot/1.4' } };

        https.get(parseUrl, options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    const images = json.parse.images;
                    const firstImage = images.find(img => img.toLowerCase().match(/\.(jpg|jpeg|png)$/) && !img.toLowerCase().includes('icon') && !img.toLowerCase().includes('logo') && !img.toLowerCase().includes('edit') && !img.toLowerCase().includes('ambox') && !img.toLowerCase().includes('commons-logo'));

                    if (firstImage) {
                        const imgInfoUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(firstImage)}&prop=imageinfo&iiprop=url&format=json&origin=*`;
                        https.get(imgInfoUrl, options, (res2) => {
                            let data2 = '';
                            res2.on('data', chunk => data2 += chunk);
                            res2.on('end', () => {
                                try {
                                    const json2 = JSON.parse(data2);
                                    const pages = json2.query.pages;
                                    const pageId = Object.keys(pages)[0];
                                    resolve(pages[pageId].imageinfo[0].url);
                                } catch (e) { resolve('https://via.placeholder.com/500x750?text=' + encodeURIComponent(title)); }
                            });
                        }).on('error', () => resolve('https://via.placeholder.com/500x750?text=' + encodeURIComponent(title)));
                    } else { resolve('https://via.placeholder.com/500x750?text=' + encodeURIComponent(title)); }
                } catch (e) { resolve('https://via.placeholder.com/500x750?text=' + encodeURIComponent(title)); }
            });
        }).on('error', () => resolve('https://via.placeholder.com/500x750?text=' + encodeURIComponent(title)));
    });
}

async function fetchWikiData(title) {
    return new Promise((resolve) => {
        const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=extracts&exintro&explaintext&format=json&origin=*`;
        const options = { headers: { 'User-Agent': 'MarvelWebsiteBot/1.4' } };

        https.get(url, options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    const pages = json.query.pages;
                    const pageId = Object.keys(pages)[0];
                    const page = pages[pageId];
                    if (pageId === '-1') return resolve(null);

                    resolve({
                        name: page.title.replace(/ \(.*?\)/, ''),
                        description: page.extract ? page.extract.split('. ')[0] + '.' : 'No description available.',
                        details: page.extract ? page.extract.substring(0, 400) + '...' : 'No details available.',
                        link: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title)}`
                    });
                } catch (e) { resolve(null); }
            });
        }).on('error', () => resolve(null));
    });
}

async function populate() {
    process.stdout.write('Fetching Characters...');
    const characters = [];
    for (const name of CHARACTERS) {
        const data = await fetchWikiData(name);
        if (data) {
            data.image = await fetchWikiImage(name);
            characters.push({ ...data, id: name.toLowerCase().replace(/[^a-z0-9]/g, '-'), category: 'Characters' });
            process.stdout.write('.');
        }
    }

    console.log('\nFetching Movies...');
    const movies = [];
    for (const name of MOVIES) {
        const data = await fetchWikiData(name);
        if (data) {
            data.image = await fetchWikiImage(name);
            movies.push({ ...data, id: name.toLowerCase().replace(/[^a-z0-9]/g, '-'), category: 'Movies', platforms: ['Disney+ Hotstar', 'Netflix', 'Amazon Prime'] });
            process.stdout.write('.');
        }
    }

    console.log('\nFetching Comics...');
    const comics = [];
    for (const name of COMICS) {
        const data = await fetchWikiData(name);
        if (data) {
            data.image = await fetchWikiImage(name);
            comics.push({ ...data, id: name.toLowerCase().replace(/[^a-z0-9]/g, '-'), category: 'Comics' });
            process.stdout.write('.');
        }
    }

    const games = [
        { id: 'g1', name: 'Marvel\'s Spider-Man 2', category: 'Games', image: './G1.jpg', description: 'Peter Parker and Miles Morales return for an exciting new adventure.', details: 'Swing, jump, and utilize the new Web Wings to travel across Marvel’s New York.', link: 'https://www.playstation.com/en-in/games/marvels-spider-man-2/' },
        { id: 'g2', name: 'Marvel SNAP', category: 'Games', image: './G2.jpg', description: 'Fast-paced strategic card battler.', details: 'Assemble your MARVEL dream team from a super-sized roster of your favorite heroes and villains.', link: 'https://www.marvelsnap.com/' },
        { id: 'g3', name: 'Marvel Rivals', category: 'Games', image: './G3.jpg', description: 'Team-based Super Hero shooter.', details: 'Choose from a vast array of fan-favorite Marvel Super Heroes and Super Villains.', link: 'https://www.marvelrivals.com/' },
        { id: 'g4', name: 'Marvel\'s Avengers', category: 'Games', image: './G4.jpg', description: 'Epic third-person action-adventure game.', details: 'Combine an original, cinematic story with single-player and co-operative gameplay.', link: 'https://avengers.square-enix-games.com/' }
    ];

    const news = [
        { id: 'n1', title: 'Fantastic Four: First Steps Cast Revealed', image: './Fantastic.jpeg', description: 'Marvel Studios announces the official cast for the First Family.', link: 'https://www.marvel.com/articles/movies/fantastic-four-cast' },
        { id: 'n2', title: 'Spider-Man 4 Rumors Heat Up', image: './Brand.jpg', description: 'Reports suggest production will begin in early 2025.', link: 'https://www.marvel.com/articles/movies/spider-man-4-rumors' }
    ];

    const dataJsContent = `const marvelData = {
    characters: ${JSON.stringify(characters, null, 4).replace(/\\n/g, ' ')},
    movies: ${JSON.stringify(movies, null, 4).replace(/\\n/g, ' ')},
    games: ${JSON.stringify(games, null, 4).replace(/\\n/g, ' ')},
    comics: ${JSON.stringify(comics, null, 4).replace(/\\n/g, ' ')},
    news: ${JSON.stringify(news, null, 4).replace(/\\n/g, ' ')}
};`;

    fs.writeFileSync('data.js', dataJsContent);
    console.log('\n\nDone! data.js updated with ' + characters.length + ' characters, ' + movies.length + ' movies, and ' + comics.length + ' comics.');
}

populate();
