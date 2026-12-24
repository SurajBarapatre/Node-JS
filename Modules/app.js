const math = require("./math.js");

const sum = math.sum;
const sub = math.sub;
const multi = math.multi;
const div = math.div;
const cube = math.cube;
const areaOfCircle = math.areaOfCircle;
const areaOfRectangle = math.areaOfRectangle;
const areaOfSquare = math.areaOfSquare;
const areaOfTriangle = math.areaOfTriangle;

console.log(sum(15, 50));
console.log(sub(23, 10));
console.log(multi(16, 45));
console.log(div(23, 5));
console.log(cube(65));
console.log(areaOfCircle(15));
console.log(areaOfRectangle(45, 20));
console.log(areaOfSquare(8));
console.log(areaOfTriangle(16, 27));
