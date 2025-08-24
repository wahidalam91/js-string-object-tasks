const address = "andarkilla";

// Slice
const part = address.slice(2, 6);
// console.log(part);


// Split
const sentence = "I am a good man and hard worker";

// console.log(sentence.split(' '));

const friendsStr = 'Rahim,Karim,Fahim, Mahim,Dalim';
const friends = friendsStr.split(",");
console.log(friends);

// Join

console.log(friends.join("|"));
console.log(friends.join("-"));