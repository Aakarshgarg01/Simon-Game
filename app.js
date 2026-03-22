let gameSeq=[];
let userSeq=[];

let btns=["yellow","red","purple","green"];

let started=false;
let level =0;
let h2=document.querySelector("h2");
let gameContainer=document.querySelector(".game-container");
 document.addEventListener("keypress",function(){
         if(started==false){
            console.log("game is started");
            started=true;
            levelup();
         }
 });
 function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
 }
 function UserFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
 }

 function levelup(){
    level++;
    userSeq=[];
    h2.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random()*4);
    let randColor=btns[randIdx];
    let randbtn=document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    gameContainer.classList.add("success-glow");
    setTimeout(function(){
      gameContainer.classList.remove("success-glow");
    },500);
    setTimeout(function(){
        btnFlash(randbtn);
    },600);
 }

function checkAns(){
  let idx=userSeq.length-1;
  if(userSeq[idx]===gameSeq[idx]){
    if(userSeq.length===gameSeq.length){
      console.log("level complete");
      setTimeout(levelup,1000);
    }
  }else{
    h2.innerText=`Game Over! Your Score: ${level}. Press Any Key to Restart`;
    gameContainer.classList.add("wrong-shake");
    setTimeout(function(){
      gameContainer.classList.remove("wrong-shake");
    },500);
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
  }
}
 function btnPress(){
    let btn=this;
    UserFlash(btn);
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns();
 }
 let allBtns=document.querySelectorAll(".btn");
 for(btn of allBtns){
    btn.addEventListener("click",btnPress);
 }