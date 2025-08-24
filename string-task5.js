// ### Task-5:
// Capitalize Every first Letter of each word in a String

let myCountry = "People of the Republic bangladesh";

let capitalized = myCountry.replace(/\b\w/g, c => c.toUpperCase());
console.log(capitalized);