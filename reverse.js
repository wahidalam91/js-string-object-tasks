const sentence = "I am learning Web Dev.";


let reverse = "";
for(const letter of sentence){
    // console.log(letter);
    reverse = letter + reverse; 
}

// console.log(reverse);

for(let i = 0; i < sentence.length; i++){
    // console.log(i);
    const letters = sentence[i]; 
    // console.log(letters);
    reverse = letters + reverse;
}

// console.log(reverse);

const reversed = sentence.split("").reverse().join('');
console.log(reversed);