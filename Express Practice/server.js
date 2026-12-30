
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filepath = path.join(__dirname, "log.txt");

// Log file me request details save karna
const saveFile = (req) => {
    const date = new Date();
    const dateTime = date.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    const dayStatus = date.getHours() < 12 ? "AM" : "PM";
    const greeting1 = dayStatus == "AM" ? "Good Morning" : "Good Afternoon";
    const greeting2 = dayStatus == "PM" ? "Good Evening" : "Good Night";

    const method = req.method;
    const url = req.url;
    const ip = req.socket.remoteAddress || "N/A";

    const logtext = dateTime + " | " + greeting1 + " | " + greeting2 + " | " + method + " | " + url + " | " + ip + "\n";

    fs.appendFile(filepath, logtext, (err) => {
        if (err) {
            console.error("Error writing to log file:", err);
        }
        else {
            console.log("Log added successfully");
        }
    });
};

// GET request
app.get("/", (req, res) => {
    saveFile(req);
    res.send("GET request come to server !");
});

// POST request
app.post("/login", (req, res) => {
    saveFile(req);
    res.send("POST request come to server !");
});

// PUT request
app.put("/update", (req, res) => {
    saveFile(req);
    res.send("PUT request come to server !");
});

// DELETE request
app.delete("/delete", (req, res) => {
    saveFile(req);
    res.send("DELETE request come to server !");
});

// Server start hone se pehle log.txt create karna
fs.open(filepath, "a", (err, file) => {
    if (err) {
        console.log("Error creating log file:", err);
    }
    else {
        console.log("log.txt file created successfully !");
        fs.close(file, () => {});
    }
});

// Server start
app.listen(3005, () => {
    console.log("Server is running on http://localhost:3005");
});
