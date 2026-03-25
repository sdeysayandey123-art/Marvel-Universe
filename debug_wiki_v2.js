const https = require('https');

async function fetchWikiImage(title) {
    return new Promise((resolve) => {
        // First get the main image filename from parse api
        const parseUrl = `https://en.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(title)}&prop=images&format=json&origin=*`;
        const options = { headers: { 'User-Agent': 'MarvelWebsiteBot/1.0' } };

        https.get(parseUrl, options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    const images = json.parse.images;
                    // Usually the first or most prominent image
                    const firstImage = images.find(img => img.toLowerCase().match(/\.(jpg|jpeg|png)$/) && !img.toLowerCase().includes('icon') && !img.toLowerCase().includes('logo') && !img.toLowerCase().includes('edit'));
                    
                    if (firstImage) {
                        // Now get the actual URL for this image filename
                        const imgInfoUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(firstImage)}&prop=imageinfo&iiprop=url&format=json&origin=*`;
                        https.get(imgInfoUrl, options, (res2) => {
                            let data2 = '';
                            res2.on('data', chunk => data2 += chunk);
                            res2.on('end', () => {
                                try {
                                    const json2 = JSON.parse(data2);
                                    const pages = json2.query.pages;
                                    const pageId = Object.keys(pages)[0];
                                    const url = pages[pageId].imageinfo[0].url;
                                    resolve(url);
                                } catch (e) { resolve(null); }
                            });
                        });
                    } else { resolve(null); }
                } catch (e) { resolve(null); }
            });
        });
    });
}

fetchWikiImage('Iron Man').then(url => console.log('Iron Man Image URL: ' + url));
