
import chalk from 'chalk';
import http from 'http';

const server = http.createServer((req, res) => {

    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("Hello World!, This is a simple HTTP server using Node.js and the chalk module for colored console output.I am developing this server to learn how to use Node.js and its built-in modules. I am also learning how to use third-party modules like chalk to enhance the functionality of my applications.");

});

server.listen(3000, () => {
    console.log(chalk.green("Server running at http://localhost:3000"));
});

console.log(chalk.green("Success!"));
console.log(chalk.red("Error!"));
console.log(chalk.blue("Information message"));
