
const fs = require('fs');

const path = './app.js';

// File create karne aur data write karne ke liye
fs.writeFileSync("notes.txt", "Hello world.");

// File se data read karne ke liye
const data = fs.readFileSync("notes.txt", "utf8");

console.log(data);

// File mein extra data append karne ke liye
fs.appendFileSync("notes.txt", " This is an appended line.");

console.log(path);
