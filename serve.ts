import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, 'app');

const port = Number(process.env.PORT || 8080);

const server = createServer((req, res) => {
  let url = req.url || "/";
  
  // Treat / and empty path as /index.html
  if (url === '/' || url === '') {
    url = '/index.html';
  }

  // Strip the query string from the request url
  const [path, ...rest] = url.split('?');
  const filePath = join(root, path.replace(/^\/+/,""));

  // Check if the path stays under root
  if (!filePath.startsWith(root)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  // Check if the file exists and is a regular file
  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
    return;
  }

  // Read the file as bytes
  const file = readFileSync(filePath);
  const ext = extname(filePath);

  // Set Content-Type based on the file extension
  let contentType = 'text/plain';
  switch (ext) {
    case '.html':
      contentType = 'text/html';
      break;
    case '.css':
      contentType = 'text/css';
      break;
    case '.js':
      contentType = 'application/javascript';
      break;
    case '.json':
      contentType = 'application/json';
      break;
    case '.png':
      contentType = 'image/png';
      break;
    case '.jpg':
    case '.jpeg':
      contentType = 'image/jpeg';
      break;
    case '.svg':
      contentType = 'image/svg+xml';
      break;
    case '.ico':
      contentType = 'image/x-icon';
      break;
  }

  res.writeHead(200, { 'Content-Type': contentType });
  res.end(file);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`LastLook Deals at http://127.0.0.1:${port}/`);
});
