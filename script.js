// 🎯 Countdown
const targetDate = new Date("2025-09-09T00:00:00+07:00").getTime();
const countdownEl = document.getElementById("countdown");
function updateCountdown() {
  const now = new Date();
  const distance = targetDate - now;
  if (distance <= 0) { clearInterval(timer); return; }
  const d = Math.floor(distance / (1000*60*60*24));
  const h = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));
  const m = Math.floor((distance % (1000*60*60)) / (1000*60));
  const s = Math.floor((distance % (1000*60)) / 1000);
  countdownEl.innerHTML = `<h3>${d} ngày ${h} giờ ${m} phút ${s} giây</h3>`;
}
const timer = setInterval(updateCountdown,1000);

// 🦔 Hedgehog progress
const hedgehogWrapper = document.getElementById('hedgehog-wrapper');
const startDate = new Date("2025-09-06T00:00:00+07:00").getTime();
const speech = document.getElementById('speech');
function updatePosition() {
  const now = new Date().getTime();
  const progress = Math.min(Math.max((now-startDate)/(targetDate-startDate),0),1);
  const maxLeft = document.querySelector(".scene").offsetWidth - 300;
  hedgehogWrapper.style.left = `${progress*maxLeft}px`;
  if(progress>=1){ speech.innerText="Nhím tới ròiiii 🎉"; }
}
setInterval(updatePosition,1000);

// 🗨️ Speech cycle
const speechLines=[
  "Nhím Nhor đang trên đường đến sinh nhật ><",
  "Nhím Nhor đang bay",
  "Thoi Nhím Nhor đi chơi game nha",
  "Sắp tới sinh nhật ròiiiii",
  "Sắp tới ròi sắp tới ròi, cố len cố len, sắp tới ròi"
];
let speechIndex=0;
setInterval(()=>{
  if(speech.innerText!=="Nhím tới ròiiii 🎉"){
    speech.innerText=speechLines[speechIndex];
    speechIndex=(speechIndex+1)%speechLines.length;
  }
},5000);

// 🎁 Open gift
const openGiftBtn=document.getElementById("openGiftBtn");
const notYetSound=document.getElementById("notYetSound");
const openGiftSfx=document.getElementById("openGiftSfx");
openGiftBtn.addEventListener("click",()=>{
  const now=Date.now();
  if(now<targetDate){
    try{notYetSound.currentTime=0;notYetSound.play();}catch(e){}
    alert("Chưaaaa, chưa đến ngày mà nôn dữ z trờiiiii >:((");
  } else {
    try{openGiftSfx.currentTime=0;openGiftSfx.play();}catch(e){}
    setTimeout(()=>{ window.location.href="wish.html"; },1000);
  }
});

// 💖 Heart button
const heartBtn=document.getElementById("heartBtn");
const heartSounds=["ua.mp3","tha tim.mp3","que.mp3","di.mp3","dua.mp3"];
heartBtn.addEventListener("click",()=>{
  const sound=heartSounds[Math.floor(Math.random()*heartSounds.length)];
  new Audio(sound).play();
});

// 🎶 Background Music
const bgm=document.getElementById("bgm");
const musicToggle=document.getElementById("musicToggle");
bgm.volume=0.4;
// auto-play thử
bgm.play().then(()=>{ musicToggle.textContent='🔊'; }).catch(()=>{});
// nếu bị chặn -> bật sau tương tác đầu tiên
document.addEventListener('click',()=>{ if(bgm.paused) bgm.play().then(()=>musicToggle.textContent='🔊').catch(()=>{}); },{once:true});
musicToggle.addEventListener("click",()=>{
  if(bgm.paused){ bgm.play(); musicToggle.textContent='🔊'; }
  else{ bgm.pause(); musicToggle.textContent='🔇'; }
});

openGiftBtn.addEventListener("click", () => {
  const now = Date.now();
  if (now >= targetDate) {
    try { openGiftSfx.play(); } catch(e) {}

    // Đánh dấu đã mở quà (đã tương tác)
    sessionStorage.setItem("playedOnce", "true");

    setTimeout(() => {
      window.location.href = "wish.html";
    }, 1000);
  }
});
