const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});

    res.end(`
        <html>
            <head>
                <title>DevOps Demo</title>
            </head>
            <body>
                <h1>Welcome to My DevOps Project!</h1>
                <p>My first Node.js application.</p>
                <p>CI/CD Pipeline using GitHub Actions.</p>
            </body>
        </html>
    `);
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
