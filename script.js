
function nextScreen(id){
document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
document.getElementById(id).classList.add('active');
}

const targetDate = new Date("June 4, 2026 00:00:00").getTime();

setInterval(()=>{
const now = new Date().getTime();
const distance = targetDate - now;

const days = Math.floor(distance / (1000*60*60*24));
const hours = Math.floor((distance % (1000*60*60*24))/(1000*60*60));
const mins = Math.floor((distance % (1000*60*60))/(1000*60));

document.getElementById("timer").innerHTML =
days + " hari " + hours + " jam " + mins + " minit";
},1000);

const slides = [
{img:"assets/photo1.jpg",text:"Saya suka tengok awak senyum macam ni 😭💖"},
{img:"assets/photo2.jpg",text:"Mirror selfie favorite saya hehe ✨"},
{img:"assets/photo3.jpg",text:"Cantik sangat sayang saya ni 🥺"},
{img:"assets/photo4.jpg",text:"Terima kasih sebab hadir dalam hidup saya 💕"}
];

let current = 0;

document.getElementById("slideText").innerText = slides[0].text;

setInterval(()=>{
current = (current + 1) % slides.length;
document.getElementById("slideImage").src = slides[current].img;
document.getElementById("slideText").innerText = slides[current].text;
},3000);

function blowCandle(){
document.getElementById("cake").innerHTML = "🎂";
document.getElementById("cakeMsg").innerText = "YAYY birthday wish awak dah sampai 💖";
document.getElementById("toGame").style.display = "inline-block";
}

let score = 0;
const gameArea = document.getElementById("gameArea");

function createHeart(){
const heart = document.createElement("div");
heart.classList.add("heart");
heart.innerHTML = "💖";
heart.style.left = Math.random()*90 + "%";

heart.onclick = function(){
score++;
document.getElementById("score").innerText = "Score: " + score;
heart.remove();

if(score >= 10){
document.getElementById("specialMessage").innerHTML =
"See? Macam ni la saya nak jaga hati awak hehe 💕";
document.getElementById("lastBtn").style.display = "inline-block";
}
}

gameArea.appendChild(heart);

setTimeout(()=>{
heart.remove();
},4000);
}

setInterval(createHeart,800);

function showEnding(){
document.getElementById("introMusic").pause();
document.getElementById("endingMusic").play();
nextScreen('ending');
}
