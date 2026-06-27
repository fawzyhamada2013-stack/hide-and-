const startBtn=document.getElementById("startBtn");
const startScreen=document.getElementById("startScreen");

const player=document.getElementById("player");
const enemy=document.getElementById("enemy");

const timer=document.getElementById("timer");
const hideTime=document.getElementById("hideTime");
const status=document.getElementById("status");
const message=document.getElementById("message");

const winScreen=document.getElementById("winScreen");
const loseScreen=document.getElementById("loseScreen");

let playerX=80;
let playerY=420;

let enemyX=1000;
let enemyY=100;

let keys={};

let gameStarted=false;
let hunterStarted=false;

let hideCounter=10;
let gameCounter=60;

document.addEventListener("keydown",e=>{
keys[e.key.toLowerCase()]=true;
});

document.addEventListener("keyup",e=>{
keys[e.key.toLowerCase()]=false;
});

startBtn.onclick=function(){

startScreen.style.display="none";

gameStarted=true;

startHideTimer();

requestAnimationFrame(gameLoop);

};

function startHideTimer(){

message.textContent="اختبئ بسرعة...";

status.textContent="اختباء";

let t=setInterval(()=>{

hideCounter--;

hideTime.textContent=hideCounter;

if(hideCounter<=0){

clearInterval(t);

hunterStarted=true;

message.textContent="الباحث بدأ المطاردة!";

status.textContent="مطاردة";

startGameTimer();

}

},1000);

}

function startGameTimer(){

let t=setInterval(()=>{

if(!gameStarted){

clearInterval(t);

return;

}

gameCounter--;

timer.textContent=gameCounter;

if(gameCounter<=0){

win();

clearInterval(t);

}

},1000);

}

function movePlayer(){

const speed=4;

if(keys["arrowleft"]||keys["a"])playerX-=speed;
if(keys["arrowright"]||keys["d"])playerX+=speed;
if(keys["arrowup"]||keys["w"])playerY-=speed;
if(keys["arrowdown"]||keys["s"])playerY+=speed;

playerX=Math.max(0,Math.min(window.innerWidth-60,playerX));
playerY=Math.max(0,Math.min(window.innerHeight-120,playerY));

player.style.left=playerX+"px";
player.style.top=playerY+"px";

}

function moveEnemy(){

if(!hunterStarted)return;

let dx=playerX-enemyX;
let dy=playerY-enemyY;

let distance=Math.sqrt(dx*dx+dy*dy);

if(distance>1){

enemyX+=dx/distance*2.4;
enemyY+=dy/distance*2.4;

}

enemy.style.left=enemyX+"px";
enemy.style.top=enemyY+"px";

if(distance<35){

lose();

}

}

function gameLoop(){

if(!gameStarted)return;

movePlayer();

moveEnemy();

requestAnimationFrame(gameLoop);

}

function win(){

gameStarted=false;

winScreen.classList.add("show");

}

function lose(){

gameStarted=false;

loseScreen.classList.add("show");

}