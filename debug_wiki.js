const https = require('https');

const title = 'Iron Man';
const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=pageimages&format=json&pithumbsize=500`;

const options = {
    headers: {
        'User-Agent': 'MarvelWebsiteBot/1.0 (contact: your-email@example.com)'
    }
};

https.get(url, options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        console.log(data);
    });
});
