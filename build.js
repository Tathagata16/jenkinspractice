const fs = require("fs");
const path = require("path");
const { getMessage } = require("./app");

const dist = path.join(__dirname, "dist");

fs.mkdirSync(dist, { recursive: true });

const html = `
<!DOCTYPE html>
<html>
<head>
    <title>Jenkins CI/CD Demo</title>
</head>
<body>
    <h1>${getMessage()}</h1>
    <p>Build and deployment successful!</p>
</body>
</html>
`;

fs.writeFileSync(
    path.join(dist, "index.html"),
    html
);

console.log("Production build generated successfully.");