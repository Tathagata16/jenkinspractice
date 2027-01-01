const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const server = http.createServer((req, res) => {
    const filePath = path.join(__dirname, "dist", "index.html");

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(500);
            res.end("Application not built");
            return;
        }

        res.writeHead(200, {
            "Content-Type": "text/html"
        });

        res.end(content);
    });
});

server.listen(PORT, () => {
    console.log(`Application running on port ${PORT}`);
});