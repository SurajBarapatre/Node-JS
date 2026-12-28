const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello, World!, i am Suraj Barapatre, i am learning Node JS, and i am learning HTTP Server Module");
});

server.listen(3000, () => {
  console.log("the server is successfully running on port 3000");
});