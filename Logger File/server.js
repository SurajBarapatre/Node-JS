
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const logFilePath = path.join(__dirname, 'log.txt');

const server = http.createServer((req, res) => {
    const date = new Date();
    const dateTime = date.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    const dayStatus = date.getHours() < 12 ? "AM" : "PM";
    const greeting1 = dayStatus == "AM" ? "Good Morning" : "Good Afternoon";
    const greeting2 = dayStatus == "PM" ? "Good Evening" : "Good Night";

    const method = req.method;
    const url = req.url;
    const ip = req.socket.remoteAddress || 'N/A';

    const logtext = dateTime + " | " + greeting1 + " | " + greeting2 + " | " + method + " | " + url + " | " + ip + "\n";

    fs.appendFile(logFilePath, logtext, (err) => {
        if (err) {
            console.error('Error writing to log file:', err);
        }
        else {
            console.log("Log added successfully");
        }
    });

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end("Server is Running Successfully");
});

server.listen(3005, () => {
    console.log('Server is running on http://localhost:3005');
});
