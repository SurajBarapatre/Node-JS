// sum is a module which is used to perform addition between two numbers.
const sum = (a, b) => {
  console.log("addition of two numbers is :", a + b);
};

// sub is a module which is used to perform subtraction between two numbers.
const sub = (a, b) => {
  console.log("subtraction of two numbers is :", a - b);
}

// multi is a module which is used to perform multiplication between two numbers.
const multi = (a, b) => {
  console.log("multiplication of two numbers is :", a * b);
};

// div is a module which is used to perform division between two numbers.
const div = (a, b) => {
  console.log("division of two numbers is :", a / b);
};

//cube is a module which is used to perform cube of a number.
const cube = (a) => {
  console.log("cube of a number is :", a * a * a);
};

// area of circle is a module which is used to perform area of circle.

const pi = 3.14;

const areaOfCircle = (r) => {
  console.log("area of circle is :", pi * r * r);
};

// area of rectangle is a module which is used to perform area of rectangle.

const areaOfRectangle = (l, b) => {
  console.log("area of rectangle is :", l * b);
};

// area of square is a module which is used to perform area of square.

const areaOfSquare = (s) => {
  console.log("area of square is :", s * s);
};

//area of triangle is a module which is used to perform area of triangle.

const areaOfTriangle = (b, h) => {
  console.log("area of triangle is :", 0.5 * b * h);
};

module.exports = {
  sum,
  sub,
  multi,
  div,
  cube,
  areaOfCircle,
  areaOfRectangle,
  areaOfSquare,
  areaOfTriangle,
};

