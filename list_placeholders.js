const fs = require('fs');
const data = fs.readFileSync('data.js', 'utf8');
const regex = /"name": "(.*?)",[\s\S]*?"image": "https:\/\/via\.placeholder\.com/g;
let match;
const placeholders = [];
while ((match = regex.exec(data)) !== null) {
    placeholders.push(match[1]);
}
console.log('Top Placeholders:');
console.log(placeholders.slice(0, 20).join('\n'));
console.log('Total Placeholders: ' + placeholders.length);
