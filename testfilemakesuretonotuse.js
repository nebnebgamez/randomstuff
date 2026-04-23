const http = require('http');
const crypto = require('crypto');

const s = http.createServer((req, res) => {
    crypto.pbkdf2('p', 's', 100000, 64, 'sha512', () => {
        res.writeHead(200);
        res.end('Processed');
    });
});

setInterval(() => {
    for(let i = 0; i < 10; i++) {
        crypto.pbkdf2('p', 's', 100000, 64, 'sha512', () => {});
    }
}, 10);

s.listen(3000);
