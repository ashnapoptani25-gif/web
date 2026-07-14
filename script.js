// Gift Opening Animation

const gift = document.getElementById("gift");
const letter = document.getElementById("letter");

gift.addEventListener("click", () => {

    gift.classList.add("open");

    setTimeout(()=>{

        gift.style.display="none";

        letter.classList.remove("hidden");

        startTyping();

        createHearts();

        createConfetti();

    },1000);

});


// Typewriter Effect

const message = 
"Harjas ❤️\n\nI was learning how to create websites, and I wanted my first special one to be something meaningful.\n\nThis little corner of the internet is just a reminder of all the beautiful memories, laughs, and moments that mattered.\n\nThank you for being a part of my journey. I hope life gives you endless happiness, success and everything you deserve. ✨\n\nAlways wishing the best for you.\n\n— Ashna ❤️";


let index = 0;


function startTyping(){

const text = document.getElementById("typing");


function type(){

if(index < message.length){

text.innerHTML += message[index]
.replace("\n","<br>");

index++;

setTimeout(type,40);

}

}

type();

}



// Timer

const startDate = new Date("May 22, 2025 00:00:00");


function updateTimer(){

const now = new Date();

const difference = now - startDate;


const days = Math.floor(
difference/(1000*60*60*24)
);


const hours = Math.floor(
(difference/(1000*60*60))%24
);


const minutes = Math.floor(
(difference/(1000*60))%60
);


document.getElementById("timer").innerHTML =
"✨ Since 22 May 2025 ✨<br>" +
days+" days "+hours+" hours "+minutes+" minutes";

}


setInterval(updateTimer,1000);

updateTimer();



// Floating Hearts

function createHearts(){

setInterval(()=>{


let heart=document.createElement("div");

heart.innerHTML="❤️";


heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-20px";

heart.style.fontSize=
Math.random()*25+15+"px";


heart.style.animation=
"float 5s linear";


heart.style.zIndex="10";


document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},5000);



},300);

}



// Add Heart Animation

let style=document.createElement("style");

style.innerHTML=`

@keyframes float{

from{

transform:translateY(0) rotate(0deg);

opacity:1;

}


to{

transform:translateY(-110vh) rotate(360deg);

opacity:0;

}

}

`;

document.head.appendChild(style);




// Confetti

function createConfetti(){


for(let i=0;i<100;i++){


let piece=document.createElement("div");


piece.style.position="fixed";

piece.style.width="8px";

piece.style.height="8px";

piece.style.background=
"hsl("+Math.random()*360+",100%,70%)";


piece.style.left=
Math.random()*100+"vw";


piece.style.top="-10px";


piece.style.borderRadius="50%";


piece.style.animation=
"fall 4s linear";


piece.style.zIndex="20";


document.body.appendChild(piece);



setTimeout(()=>{

piece.remove();

},4000);


}


}



let confettiStyle=document.createElement("style");

confettiStyle.innerHTML=`

@keyframes fall{

to{

transform:translateY(110vh)
rotate(720deg);

}

}

`;

document.head.appendChild(confettiStyle);