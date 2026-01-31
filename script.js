
const text = "Hey Winnie 💖";
let i = 0;
const el = document.getElementById("type");
if(el){
  setInterval(()=>{
    if(i < text.length){
      el.textContent += text.charAt(i);
      i++;
    }
  }, 120);
}

function go(p){ window.location.href=p; }
function yes(){ window.location.href='love.html'; }

// fast running NO
const hate = document.getElementById("hate");
if(hate){
  hate.addEventListener("mouseover", move);
  hate.addEventListener("touchstart", move);
}
function move(){
  hate.style.position="absolute";
  hate.style.top=Math.random()*90+"%";
  hate.style.left=Math.random()*90+"%";
}

// exploding hearts
const boom = document.getElementById("boom");
if(boom){
  const c=boom.getContext("2d");
  boom.width=innerWidth; boom.height=innerHeight;
  let hearts=[];
  for(let i=0;i<60;i++){
    hearts.push({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-0.5)*6,vy:(Math.random()-0.5)*6});
  }
  function explode(){
    c.clearRect(0,0,boom.width,boom.height);
    hearts.forEach(h=>{
      c.font="24px Arial";
      c.fillText("💖",h.x,h.y);
      h.x+=h.vx; h.y+=h.vy;
    });
    requestAnimationFrame(explode);
  }
  explode();
}


// ❤️ Romantic Audio Controller
const music = document.getElementById("bgMusic");
const heart = document.getElementById("heartPlay");

let fadeInterval;
const FADE_DURATION = 3000;

function fadeIn(audio) {
  audio.volume = 0;
  audio.play();
  const step = 0.02;
  fadeInterval = setInterval(() => {
    if (audio.volume < 0.7) {
      audio.volume = Math.min(0.7, audio.volume + step);
    } else {
      clearInterval(fadeInterval);
    }
  }, FADE_DURATION / (0.7 / step));
}

heart.addEventListener("click", () => {
  if (music.paused) {
    fadeIn(music);
    heart.textContent = "💗";
    localStorage.setItem("musicPlaying", "true");
  } else {
    music.pause();
    heart.textContent = "❤️";
    localStorage.setItem("musicPlaying", "false");
  }
});

// Auto resume between pages
window.addEventListener("load", () => {
  if (localStorage.getItem("musicPlaying") === "true") {
    fadeIn(music);
    heart.textContent = "💗";
  }
});
