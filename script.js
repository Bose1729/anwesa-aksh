const nameInput = document.getElementById('nameInput');
const checkBtn = document.getElementById('checkBtn');
const result = document.getElementById('result');
const message = document.getElementById('message');
const akashGif = document.getElementById('akashGif');
const song = document.getElementById('song');
const controls = document.getElementById('controls');
const playToggle = document.getElementById('playToggle');
const confettiRoot = document.getElementById('confetti');
let confettiTimer = null;
const openingImage = document.getElementById('openingImage');
const openingSong = document.getElementById('openingSong');
const surgeryWrap = document.getElementById('surgeryWrap');
const surgeryBtn = document.getElementById('surgeryBtn');

function onAssetError(kind){
  if(kind==='gif') akashGif.style.display='none';
}

function spawnConfetti(count = 24){
  clearConfetti();
  for(let i=0;i<count;i++){
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    const emojis = ['🎉','🎊','💥','✨','🔥','😄'];
    el.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    const left = Math.random()*100;
    el.style.left = left + '%';
    el.style.top = (70 + Math.random()*30) + '%';
    el.style.fontSize = (14 + Math.random()*28) + 'px';
    el.style.animationDuration = (1800 + Math.random()*1400) + 'ms';
    confettiRoot.appendChild(el);
    // remove after animation
    setTimeout(()=> el.remove(), 4000);
  }
}

function clearConfetti(){
  confettiRoot.innerHTML='';
  if(confettiTimer) { clearTimeout(confettiTimer); confettiTimer = null; }
}

function showForAkash(){
  result.classList.remove('hidden');
  document.querySelector('.stage').classList.add('celebrate');
  message.textContent = 'APNAR GOPON ROG ACHE INSTANT GAAR E NIN';
  message.className = 'message-okay';
  akashGif.style.display = 'block';
  controls.classList.remove('hidden');
  surgeryWrap.classList.remove('hidden');
  playToggle.textContent = 'Play';
  // attempt to play; if blocked, user can press Play
  song.play().then(()=>{
    playToggle.textContent = 'Pause';
  }).catch(()=>{
    playToggle.textContent = 'Play';
  });
  spawnConfetti(28);
  // stop confetti after a short while
  confettiTimer = setTimeout(()=>{
    clearConfetti();
    document.querySelector('.stage').classList.remove('celebrate');
  }, 4200);
}

function showNotAkash(name){
  result.classList.remove('hidden');
  message.textContent = `Hello ${name}! Nah, not Akash — but you're still awesome 😄`;
  message.className = '';
  akashGif.style.display='none';
  // stop audio if playing
  if(!song.paused){ song.pause(); song.currentTime = 0; }
  controls.classList.add('hidden');
  clearConfetti();
  document.querySelector('.stage').classList.remove('celebrate');
}

checkBtn.addEventListener('click', ()=>{
  const name = nameInput.value.trim();
  if(!name){ nameInput.focus(); return; }
  const up = name.toUpperCase();
  if(up === 'AKASH') showForAkash();
  else showNotAkash(name);
});

nameInput.addEventListener('keyup', (e)=>{ if(e.key==='Enter') checkBtn.click(); });

playToggle.addEventListener('click', ()=>{
  if(song.paused){
    song.play().then(()=> playToggle.textContent='Pause').catch(()=>{});
  } else {
    song.pause(); playToggle.textContent='Play';
  }
});

// surgery button opens a search result in new tab
surgeryBtn && surgeryBtn.addEventListener('click', ()=>{
  const q = encodeURIComponent('penis enlargement surgery');
  const url = `https://www.google.com/search?q=${q}`;
  window.open(url, '_blank');
});

window.onAssetError = onAssetError;

// clicking the opening image: vibrate (visual and device) and play openingSong for 10s
if(openingImage){
  openingImage.style.cursor = 'pointer';
  openingImage.addEventListener('click', async ()=>{
    // visual vibration
    openingImage.classList.add('vibrate');
    // device vibration where supported
    if(navigator.vibrate) navigator.vibrate([200,100,200]);
    // play audio if present
    if(openingSong){
      try{ await openingSong.play(); }catch(e){}
      // stop after 10s
      setTimeout(()=>{
        try{ openingSong.pause(); openingSong.currentTime = 0; }catch(e){}
      }, 10000);
    }
    // stop visual shake after 10s
    setTimeout(()=>{
      openingImage.classList.remove('vibrate');
      if(navigator.vibrate) navigator.vibrate(0);
    }, 10000);
  });
}
