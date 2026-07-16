const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;
const dataFile = path.join(__dirname, 'data.json');

function loadData() {
    if (!fs.existsSync(dataFile)) return [];
    try {
        return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    } catch {
        return [];
    }
}

function saveData(entries) {
    fs.writeFileSync(dataFile, JSON.stringify(entries, null, 2));
}

const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/submit') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                const entries = loadData();
                entries.push({
                    ...data,
                    submittedAt: new Date().toISOString()
                });
                saveData(entries);

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: 'Data saved successfully' }));
            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: 'Invalid data' }));
            }
        });
        return;
    }

    if (req.url === '/data') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(loadData()));
        return;
    }

    let filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);
    if (!fs.existsSync(filePath)) {
        filePath = path.join(__dirname, 'index.html');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'application/javascript',
        '.json': 'application/json'
    }[ext] || 'text/plain';

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(500);
            res.end('Server error');
            return;
        }
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content);
    });
});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
