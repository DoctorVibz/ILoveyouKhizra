// PERSONALIZE THESE SETTINGS BEFORE PUBLISHING
const SITE_PASSWORD = "Snowflake"; // This is a simple surprise gate, NOT secure authentication.
const MEETING_DATE = "2027-03-19T00:00:00";

const gate = document.getElementById("gate");
const site = document.getElementById("site");
document.getElementById("unlockForm").addEventListener("submit", e => {
  e.preventDefault();
  if (document.getElementById("pass").value.trim().toLowerCase() === SITE_PASSWORD.toLowerCase()) {
    gate.classList.add("hidden"); site.classList.remove("hidden");
  } else document.getElementById("error").textContent = "Hmm, that's not the one. Try again, meri jaan 🤭";
});
document.querySelectorAll(".reveal").forEach(btn => btn.addEventListener("click", () => {
  const card = btn.closest(".letter"); card.classList.toggle("open");
  btn.textContent = card.classList.contains("open") ? "Close letter" : "Open letter";
}));
document.querySelectorAll(".answer").forEach(btn => btn.addEventListener("click", () => {
  document.getElementById("quizReply").textContent = "Correct answer: ME. I get to call you mine. AYYY HAYEEEE 🤭❤️";
}));
document.getElementById("confettiBtn").addEventListener("click", () => {
  const bits = ["💗","💖","✨","🌸","💕","🫶"];
  for(let i=0;i<34;i++){const el=document.createElement("span");el.className="confetti";el.textContent=bits[Math.floor(Math.random()*bits.length)];el.style.left=Math.random()*100+"vw";el.style.animationDelay=Math.random()*.9+"s";el.style.fontSize=(16+Math.random()*18)+"px";document.body.appendChild(el);setTimeout(()=>el.remove(),4500);}
});
const songs=[["audio","musicBtn","A Little Song for My Rani :)"],["audio2","musicToggle","Play / pause"]];
songs.forEach(([id,btnId,label])=>{
  const a=document.getElementById(id), btn=document.getElementById(btnId);
  btn.addEventListener("click",()=>{if(a.paused){a.play().catch(()=>alert("The song didn't start. Tap once more 💗"));}else a.pause();});
  a.addEventListener("play",()=>{btn.textContent="Ⅱ "+label;songs.forEach(([o])=>{if(o!==id)document.getElementById(o).pause();});});
  a.addEventListener("pause",()=>{btn.textContent="▶ "+label;});
});
function updateCountdown(){
 const target=new Date(MEETING_DATE).getTime(), now=Date.now(), el=document.getElementById("timer");
 if(!Number.isFinite(target)){el.innerHTML="<p>Set the meeting date in script.js</p>";return;}
 let diff=target-now;if(diff<=0){el.innerHTML="<h3>Inshallah, you're together! ❤️</h3>";return;}
 const vals=[Math.floor(diff/86400000),Math.floor(diff%86400000/3600000),Math.floor(diff%3600000/60000),Math.floor(diff%60000/1000)];
 const labels=["Days","Hours","Minutes","Seconds"];
 el.innerHTML=vals.map((v,i)=>`<div class="unit"><strong>${v}</strong><span>${labels[i]}</span></div>`).join("");
}
updateCountdown();setInterval(updateCountdown,1000);

// QUIZ: the first option in each list is the correct one (order is shuffled on screen).
const QUIZ=[
 ["Who fell harder? 🥹",["Sadeem, face first","Me, Khizra","It's a tie"],"Guilty. I fell and I'm not getting up 🤭",["Aww, cute thought. But I fell harderrr 😌","A tie? My heart demands a recount 🥺"]],
 ["Who is more obsessed? 👀",["Sadeem, no competition","Khizra","Neither, we're very normal"],"Correct. And I have zero plans to recover ❤️",["You can try, meri jaan, but I'm winning 🤭","Normal?? Us?? Be serious 😂"]],
 ["What does Sadeem need a daily dose of? 💊",["Khizra","Coffee","Sleep"],"Morning, afternoon, evening, night AND midnight 😘",["Coffee is cute, but it's not you ☕","Sleep? While I could be talking to you? 🥹"]],
 ["How does Sadeem say good morning? ☀️",["Good morninggg","Good morning.","Dear Madam, greetings"],"Extra g's for extra love 🫶",["With a full stop? Am I upset?? 😅","Madam ji, try again 🤭"]],
 ["What is Sadeem learning to impress you? 📚",["Urdu","Cooking","Ballet"],"Shabash! Meri shehzadi deserves the effort 🌺",["One day, InshaAllah. Order food till then 😅","You'd love to see it. Sadly, no 🩰"]],
 ["Where does Sadeem most want to be? 📍",["Next to you","On a golf course","In a fast car"],"Right beside you, doing absolutely nothing together 🥰",["Golf can wait. You can't ⛳","Only if you're in the passenger seat 🚗"]],
 ["When you get stubborn, Sadeem will… 😤",["Tease you and adore you anyway","Act very strict","Pretend not to care"],"Stubborn and cute? Unfair combination 🤭",["Strict? I'd last three seconds 😂","Not care? About YOU? Impossible 🥺"]],
 ["Who is the cutest of them all? 👑",["Khizra","Sadeem","A random kitten"],"Finally, you admit it. Meri pyari si jaan 💗",["Flattered, but the crown is yours 👑","Cute kitten. Still losing to you 🐱"]]
];
const $=id=>document.getElementById(id); let q=0, score=0, missed=false;
function showQ(){
  const [text,opts,yes,no]=QUIZ[q]; missed=false;
  $("gStep").textContent=`Question ${q+1} of ${QUIZ.length}`; $("gQ").textContent=text; $("gReply").textContent=""; $("gOpts").innerHTML=""; $("gNext").classList.add("hidden");
  opts.map((o,i)=>[o,i]).sort(()=>Math.random()-.5).forEach(([o,i])=>{
    const b=document.createElement("button"); b.className="btn"; b.textContent=o;
    b.onclick=()=>{
      if(i){missed=true;b.disabled=true;b.style.opacity=.45;$("gReply").textContent=no[i-1];return;}
      if(!missed)score++; b.classList.add("primary"); $("gReply").textContent=yes;
      $("gOpts").querySelectorAll("button").forEach(x=>x.disabled=true);
      $("gNext").textContent=q<QUIZ.length-1?"Next ➜":"See my result 💌"; $("gNext").classList.remove("hidden");
    };
    $("gOpts").appendChild(b);
  });
}
$("gNext").onclick=()=>{
  if(q<QUIZ.length){q++; if(q<QUIZ.length){showQ();return;}
    $("gStep").textContent=""; $("gQ").textContent=`${score} of ${QUIZ.length} on the first try 🎉`; $("gOpts").innerHTML="";
    $("gReply").textContent="Whatever your score, you win me forever. No returns 🤭❤️"; $("gNext").textContent="Play again 🔁"; $("confettiBtn").click();
  }else{q=0;score=0;showQ();}
};
showQ();
