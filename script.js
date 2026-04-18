let gameseq=[];
let userseq=[];
let level=0;
let start=false;
let buttons=["yellow","red","green","purple"];
let max=0;

document.addEventListener("keypress",(event)=>{
  if(start==false){
    console.log("game started");
    start=true;
    levelUp();
  }
})


function levelUp(){
  userseq=[];//pratek level vr starting pasun color choose karayche aahet 
    level++;
    max=Math.max(max,level);
    let h2=document.querySelector("h2");
    h2.innerText=`level : ${level}`;
    let idx=Math.floor(Math.random()*4);
    console.log(idx);
    let randcolor=buttons[idx];
   
    // console.log(randcolor);
    gameseq.push(randcolor);
     let randBtn = document.querySelector(`.${randcolor}`);
    console.log(gameseq);
    
    gameFlash(randBtn);
}

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },250)
    
}
function userFlash(btn){
  btn.classList.add("userflash");
  setTimeout(function(){
    btn.classList.remove("userflash");
  },250)
}

let btns=document.querySelectorAll(".btn");
for(let btn of btns){
    btn.addEventListener("click",btnPress)
}
function check(idx){
  // let idx=level-1;
  if(userseq[idx]==gameseq[idx]){

    if(gameseq.length==userseq.length){
      setTimeout(levelUp,1000);
    }
  }
  else{
     let h2=document.querySelector("h2");
     h2.innerHTML=`game over ☹️   Your Score  : ${level-1}  <br>  Yout HighScore is  : ${max}<br> press any key to Restart `;
       h2.style.color="#AE2448";
       h2.classList.add("lost");
    let bd=document.querySelector("body");
     bd.style.backgroundColor="red";
    setTimeout(function(){
      bd.style.backgroundColor="white";
    },150)
    reset();

  }
}
function btnPress(){
     let btn=this;
      // console.log(this);

      userFlash(this);
      let userColor=btn.getAttribute("id");
      userseq.push(userColor);
      console.log(userColor);
      check(userseq.length-1);
    }

function reset(){
  start=false;
  gameseq=[];
  userseq=[];
  level=0;

    }