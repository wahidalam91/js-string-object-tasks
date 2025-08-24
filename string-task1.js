// ### Task-1: 
// Count how many times a string has the letter `a`






let myWifeName = "Taslima Ahmmed";
let aArray = [];

for(let letter of myWifeName){
    if(letter === "a"){
        aArray.push(letter);
    }
}
console.log("The letter a in the myWifeName String are:",aArray.length, "times");