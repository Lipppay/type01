const video = document.querySelector('video');
const toggle = document.querySelector('#play-toggle');
function sync(){const en=document.documentElement.lang==='en';toggle.textContent=video.paused?(en?'Play ▶':'Смотреть ▶'):(en?'Pause Ⅱ':'Пауза Ⅱ');toggle.setAttribute('aria-label',video.paused?(en?'Play the demo':'Воспроизвести демонстрацию'):(en?'Pause the demo':'Приостановить демонстрацию'));}
toggle.addEventListener('click',()=>{if(video.paused)video.play().catch(sync);else video.pause();});
video.addEventListener('play',sync);video.addEventListener('pause',sync);document.addEventListener('langchange',sync);
if(matchMedia('(prefers-reduced-motion: reduce)').matches){video.autoplay=false;video.pause();}sync();
