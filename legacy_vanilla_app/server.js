const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

// Parse .env file manually to avoid dependencies
const envPath = path.join(__dirname, '.env');
try {
    const envFile = fs.readFileSync(envPath, 'utf-8');
    envFile.split(/\r?\n/).forEach(line => {
        const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
        if (match) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
    });
} catch (e) {
    // Ignore if not found
}

const PORT = 8080;
// We will retrieve API_KEY dynamically from process.env instead of storing it in a constant, 
// so it updates when the config endpoint is called.
const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
    console.log(`${req.method} ${req.url}`);

    // Handle API Requests
    if (req.method === 'POST' && req.url === '/api/generate') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            try {
                const parsedBody = JSON.parse(body);
                const prompt = parsedBody.prompt;

                const apiKey = process.env.GEMINI_API_KEY || '';
                if (!apiKey) {
                    res.writeHead(401, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: "API_KEY_MISSING" }));
                    return;
                }

                const postData = JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }]
                });

                const options = {
                    hostname: 'generativelanguage.googleapis.com',
                    path: `/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Content-Length': Buffer.byteLength(postData)
                    }
                };

                const apiReq = https.request(options, (apiRes) => {
                    let apiData = '';
                    apiRes.on('data', d => { apiData += d; });
                    apiRes.on('end', () => {
                        try {
                            const result = JSON.parse(apiData);
                            let text = "The stars are quiet right now.";
                            if (result.candidates && result.candidates[0].content.parts[0].text) {
                                text = result.candidates[0].content.parts[0].text;
                            }
                            res.writeHead(200, { 'Content-Type': 'application/json' });
                            res.end(JSON.stringify({ text: text }));
                        } catch (e) {
                            res.writeHead(500, { 'Content-Type': 'application/json' });
                            res.end(JSON.stringify({ error: "Failed to parse API response" }));
                        }
                    });
                });

                apiReq.on('error', (e) => {
                    res.writeHead(500, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: e.message }));
                });

                apiReq.write(postData);
                apiReq.end();

            } catch (e) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: "Invalid JSON" }));
            }
        });
        return;
    }

    // Handle Configuration Endpoint
    if (req.method === 'POST' && req.url === '/api/config') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            try {
                const parsedBody = JSON.parse(body);
                if (parsedBody.apiKey) {
                    process.env.GEMINI_API_KEY = parsedBody.apiKey;
                    fs.writeFileSync(envPath, `GEMINI_API_KEY="${parsedBody.apiKey}"\n`);
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: true }));
                } else {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: "Missing API Key in payload" }));
                }
            } catch (e) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: "Invalid JSON" }));
            }
        });
        return;
    }

    // Handle Env Endpoint
    if (req.method === 'GET' && req.url === '/api/env') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            SUPABASE_URL: process.env.SUPABASE_URL || '',
            SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY || ''
        }));
        return;
    }

    // Serve Static Files
    let filePath = req.url === '/' ? '/index.html' : req.url;
    // Prevent directory traversal
    filePath = path.normalize(filePath).replace(/^(\.\.[\/\\])+/, '');
    const absolutePath = path.join(__dirname, filePath);
    
    const extname = String(path.extname(absolutePath)).toLowerCase();
    const contentType = MIME_TYPES[extname] || 'application/octet-stream';

    fs.readFile(absolutePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('404 Not Found');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('500 Internal Server Error');
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`Magical server is running at http://localhost:${PORT}/`);
    console.log(`Make sure to set your GEMINI_API_KEY environment variable before starting!`);
});
