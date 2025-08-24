// ### Task-3: 
// Check whether a string contains all the vowels `a`, `e`, `i`, `o`, `u` 


let sentence1 = "A quiet voice in Europe.";
let s1InLowerCase = sentence1.toLowerCase();
let sentence2 = "Ths smll cty rns fst.";
let s2InLowerCase = sentence2.toLowerCase();

if(s1InLowerCase.includes('a') && s1InLowerCase.includes('e') && s1InLowerCase.includes('i') && s1InLowerCase.includes('o') && s1InLowerCase.includes('u')){
    console.log("Yes Sentence-1 contains all the vowels");
}else{
    console.log("There is no Vowels in Sentence-1");
}

if(s2InLowerCase.includes('a') && s2InLowerCase.includes('e') && s2InLowerCase.includes('i') && s2InLowerCase.includes('o') && s2InLowerCase.includes('u')){
    console.log("This sentence contains all the vowels")
}else{
    console.log("There is no Vowels in Sentence-1")
}
