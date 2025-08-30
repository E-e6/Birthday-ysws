// Simple timer + confetti and secret reveal
const secretArea = document.getElementById('secretArea')
const minutesEl = document.getElementById('minutes')
const secondsEl = document.getElementById('seconds')
const messageEl = document.getElementById('message')
const prizeCodeEl = document.getElementById('prizeCode')


let timerInterval = null
let startTime = null
let targetSeconds = 0


function startTimer(seconds){
clearInterval(timerInterval)
startTime = Date.now()
targetSeconds = seconds
cardArea.classList.remove('hidden')
secretArea.classList.add('hidden')
spawnConfetti()


timerInterval = setInterval(()=>{
const elapsed = Math.floor((Date.now() - startTime)/1000)
const remaining = Math.max(0, targetSeconds - elapsed)
const m = Math.floor(remaining/60)
const s = remaining % 60
minutesEl.textContent = String(m)
secondsEl.textContent = String(s).padStart(2,'0')
if(remaining === 0){
clearInterval(timerInterval)
messageEl.textContent = 'Time complete! Click "Stop & Reveal" to finish.'
}
},250)
}


startBtn.addEventListener('click', ()=> startTimer(60*60)) // 1 hour
secretBtn.addEventListener('click', ()=> startTimer(3*60*60)) // 3 hours
stopBtn.addEventListener('click', ()=>{
clearInterval(timerInterval)
messageEl.textContent = 'All done — thanks!'
// If they worked 3 hours, show secret area
const workedSeconds = Math.floor((Date.now()-startTime)/1000)
if(workedSeconds >= 3*60*60 - 5){
prizeCodeEl.textContent = 'HB-3HR-' + Math.random().toString(36).slice(2,8).toUpperCase()
secretArea.classList.remove('hidden')
}
// Make confetti stop
stopConfetti()
})


// Very small confetti implementation (no external libs)
const confettiContainer = document.getElementById('confetti')
let confettiTimer
function spawnConfetti(){
stopConfetti()
confettiTimer = setInterval(()=>{
const el = document.createElement('div')
el.className = 'cf'
const size = Math.random()*10 + 6
el.style.position = 'absolute'
el.style.left = Math.random()*100 + '%'
el.style.top = '-10px'
el.style.width = size + 'px'
el.style.height = size*0.6 + 'px'
el.style.opacity = 0.9
const colors = ['#ff6b6b','#ffd166','#06d6a0','#4d96ff','#c77dff']
el.style.background = colors[Math.floor(Math.random()*colors.length)]
el.style.borderRadius = '2px'
el.style.transform = 'rotate(' + (Math.random()*360) + 'deg)'
el.style.transition = 'transform 3s linear, top 3s linear'
confettiContainer.appendChild(el)
requestAnimationFrame(()=>{ el.style.top = '120px'; el.style.transform = 'translateY(200px) rotate(360deg)'; })
setTimeout(()=> el.remove(),3500)
},120)
}
function stopConfetti(){ if(confettiTimer) clearInterval(confettiTimer) }