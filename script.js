// ===============================
// PAGE CONTROL
// ===============================

const pages = document.querySelectorAll(".page");
let currentPage = 0;

function showPage(index){
    pages.forEach(page => page.classList.remove("active"));
    pages[index].classList.add("active");
    currentPage = index;
}

function nextPage(){

    if(currentPage < pages.length - 1){
        showPage(currentPage + 1);
    }

    if(music.paused){
        music.play().then(()=>{
            musicBtn.innerHTML = "⏸️";
        }).catch(err=>{
            console.log(err);
        });
    }

}

function restart(){
    location.reload();
}

// ===============================
// MUSIC
// ===============================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {

    try {

        if (music.paused) {

            await music.play();
            musicBtn.innerHTML = "⏸️";

        } else {

            music.pause();
            musicBtn.innerHTML = "🎵";

        }

    } catch (e) {

        console.log(e);

    }

});

// ===============================
// CAKE
// ===============================
// ===============================
// MICROPHONE
// ===============================

let analyser;
let audioContext;
let micStarted = false;

async function enableMic(){

    if(micStarted) return;

    try{

        const stream = await navigator.mediaDevices.getUserMedia({audio:true});

        audioContext = new AudioContext();

        analyser = audioContext.createAnalyser();

        const source = audioContext.createMediaStreamSource(stream);

        source.connect(analyser);

        analyser.fftSize = 256;

        micStarted = true;

        detectBlow();

        alert("🎤 Mic enabled! Ab phone ke paas 'Phoooo...' karo.");

    }catch(e){

        alert("Microphone permission denied!");

    }

}

function detectBlow(){

    const data = new Uint8Array(analyser.frequencyBinCount);

    function check(){

        analyser.getByteFrequencyData(data);

        let volume = data.reduce((a,b)=>a+b,0)/data.length;

        if(volume > 35){

            blowCandles();

            micStarted = false;

            return;

        }

        requestAnimationFrame(check);

    }

    check();

}
function blowCandles(){

const flames=document.querySelectorAll(".flame");

flames.forEach(f=>{

f.style.opacity="0";

});

const cake=document.getElementById("cakeBox");

cake.style.transform="scale(1.08)";

setTimeout(()=>{

cake.style.transform="scale(1)";

launchFireworks();

},800);

}

// ===============================
// GIFT
// ===============================

function openGift(){

const gift=document.getElementById("giftBox");

const msg=document.getElementById("giftMessage");

gift.classList.add("open");

msg.classList.add("show");

msg.innerHTML=

"💖 Happy Birthday My Love Ananya 💖<br><br>You are the best gift of my life. I Love You Forever ❤️";

launchFireworks();

}
// ===============================
// FIREWORKS
// ===============================

function launchFireworks(){

    for(let i=0;i<40;i++){

        const fire=document.createElement("div");

        fire.className="fire";

        fire.style.left=Math.random()*100+"vw";
        fire.style.top=Math.random()*100+"vh";

        fire.style.background=[
            "#FFD700",
            "#FF69B4",
            "#00E5FF",
            "#FFFFFF",
            "#FF8C42"
        ][Math.floor(Math.random()*5)];

        document.body.appendChild(fire);

        setTimeout(()=>{
            fire.remove();
        },1400);

    }

}

// ===============================
// STARS
// ===============================

const stars=document.getElementById("stars");

for(let i=0;i<90;i++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"vw";
    star.style.top=Math.random()*100+"vh";

    star.style.animationDelay=(Math.random()*3)+"s";

    stars.appendChild(star);

}

// ===============================
// HEARTS
// ===============================

const hearts=document.getElementById("hearts");

setInterval(()=>{

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="💖";

    heart.style.left=Math.random()*100+"vw";

    hearts.appendChild(heart);

    setTimeout(()=>heart.remove(),6000);

},900);

// ===============================
// PETALS
// ===============================

const petals=document.getElementById("petals");

setInterval(()=>{

    const petal=document.createElement("div");

    petal.className="petal";

    petal.style.left=Math.random()*100+"vw";

    petals.appendChild(petal);

    setTimeout(()=>petal.remove(),7000);

},1200);

// ===============================
// START
// ===============================

showPage(0);
