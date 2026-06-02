let flashcards = [

{
question:"What is HTML?",
answer:"HTML stands for HyperText Markup Language"
},

{
question:"What is CSS?",
answer:"CSS is used for styling web pages"
},

{
question:"What is JavaScript?",
answer:"JavaScript adds interactivity to websites"
}

];

let current = 0;

function displayCard(){

document.getElementById("question").innerText =
flashcards[current].question;

document.getElementById("answer").innerText =
flashcards[current].answer;

document.getElementById("answer").style.display =
"none";

}

function showAnswer(){

document.getElementById("answer").style.display =
"block";

}

function nextCard(){

current++;

if(current >= flashcards.length){
current = 0;
}

displayCard();

}

function previousCard(){

current--;

if(current < 0){
current = flashcards.length - 1;
}

displayCard();

}

function addCard(){

let q =
document.getElementById("newQuestion").value;

let a =
document.getElementById("newAnswer").value;

if(q && a){

flashcards.push({
question:q,
answer:a
});

alert("Flashcard Added!");

document.getElementById("newQuestion").value="";
document.getElementById("newAnswer").value="";

}

}

displayCard();