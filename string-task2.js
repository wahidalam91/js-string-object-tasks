// ### Task-2: 
// Count how many times a string has the letter `a` or `A`

let myFavPerson = "Abdal Hakim Murad";
let letterAa = [];

for(let letter of myFavPerson){
    if(letter === 'A' || letter === 'a'){
        letterAa.push(letter);
    }
}
console.log("The letter A or a in the myFavPerson String are:",letterAa.length, "times");