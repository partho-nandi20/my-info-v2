/* Typing Effect */
const words=["Web Developer","UI Designer","Freelancer"];
let i=0,j=0,del=false;
const typed=document.getElementById("typed");

function typing(){
  if(!del && j<=words[i].length){
    typed.textContent=words[i].slice(0,j++);
  }else if(del && j>=0){
    typed.textContent=words[i].slice(0,j--);
  }
  if(j===words[i].length) del=true;
  if(j===0 && del){ del=false; i=(i+1)%words.length; }
  setTimeout(typing,del?80:120);
}
typing();

/* Music */
const music=document.getElementById("bgMusic");
document.getElementById("musicBtn").onclick=()=>{
  music.paused?music.play():music.pause();
};

/* Contact Toggle */
const contact=document.getElementById("contact");
document.getElementById("contactBtn").onclick=()=>{
  contact.style.display=contact.style.display==="block"?"none":"block";
};

/* Theme Toggle */
document.getElementById("themeToggle").onclick=()=>{
  document.body.classList.toggle("light");
};

/* Title Animation */
const titles=["Prithibi | Portfolio","Web Developer","UI Designer"];
let t=0;
setInterval(()=>{
  document.title=titles[t++%titles.length];
},2000);
