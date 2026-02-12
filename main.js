
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let state="title";

document.getElementById("startBtn").onclick=()=>{
  document.getElementById("titleScreen").classList.add("hidden");
  state="play";
};

let player={x:100,y:500,w:40,h:80,vx:0,vy:0};
let gravity=0.8;

let keys={};

document.addEventListener("keydown",e=>keys[e.key]=true);
document.addEventListener("keyup",e=>keys[e.key]=false);

let noteText=document.getElementById("noteText");

function loop(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  if(state==="play"){
    player.vy+=gravity;
    if(keys["ArrowLeft"]) player.vx=-5;
    else if(keys["ArrowRight"]) player.vx=5;
    else player.vx=0;

    if(keys[" "] && player.y>=500){
      player.vy=-15;
    }

    player.x+=player.vx;
    player.y+=player.vy;

    if(player.y>500){
      player.y=500;
      player.vy=0;
    }

    ctx.fillStyle="#a7ddff";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="#4ac26a";
    ctx.fillRect(0,580,canvas.width,200);

    ctx.fillStyle="#fff";
    ctx.fillRect(player.x,player.y,player.w,player.h);

    ctx.fillStyle="#000";
    ctx.beginPath();
    ctx.arc(player.x+10,player.y+20,4,0,Math.PI*2);
    ctx.arc(player.x+30,player.y+20,4,0,Math.PI*2);
    ctx.fill();
  }

  requestAnimationFrame(loop);
}

loop();

document.addEventListener("click",()=>{
  if(state==="play"){
    noteText.textContent="i love you.";
    document.getElementById("noteModal").classList.remove("hidden");
  }
});

document.getElementById("closeNote").onclick=()=>{
  document.getElementById("noteModal").classList.add("hidden");
};
