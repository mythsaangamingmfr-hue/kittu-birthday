const finalScreen = document.getElementById("finalScreen");
const gallery = document.getElementById("gallery");
const birthdayScreen = document.getElementById("birthdayScreen");
const music = document.getElementById("music");
const giftScreen = document.getElementById("giftScreen");
const giftBox = document.getElementById("giftBox");
const startBtn = document.getElementById("startBtn");
const welcome = document.getElementById("welcomeScreen");
const quiz = document.getElementById("quizScreen");
const submit = document.getElementById("submitQuiz");

const birthdayMessage = document.getElementById("birthdayMessage");

const fullMessage = `Happy Birthday Kittu! 🎉

May your day be as beautiful as your smile and your year be filled with happiness, love, success, and unforgettable moments.

Wishing you nothing but the very best today and always.

Have a fantastic birthday! 💖🎂`;

let score = 0;
let answered = 0;

startBtn.onclick = () => {

    welcome.style.display = "none";
    quiz.style.display = "block";

};

document.querySelectorAll(".answer").forEach(btn=>{

    btn.onclick=()=>{

        if(btn.parentElement.dataset.done) return;

        btn.parentElement.dataset.done="yes";

        answered++;

        if(btn.dataset.correct=="true"){

            btn.classList.add("correct");
            score++;

        }else{

            btn.classList.add("wrong");

        }

    };

});

submit.onclick=()=>{

    if(answered<3){

        alert("Please answer all 3 questions ❤️");
        return;

    }

   quiz.style.display = "none";
giftScreen.style.display = "block";

};

giftBox.onclick = () => {

    giftScreen.style.display="none";

    birthdayScreen.style.display="block";

   launchConfetti();

music.play();

typeWriter();

setTimeout(()=>{

gallery.style.display="flex";

startSlideshow();

},8000);
};

function launchConfetti(){

    const duration=5000;

    const end=Date.now()+duration;

    (function frame(){

        confetti({

            particleCount:8,

            spread:80,

            origin:{x:Math.random(),y:Math.random()-0.2}

        });

        if(Date.now()<end){

            requestAnimationFrame(frame);

        }

    })();

}

// =======================
// Slideshow
// =======================

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function startSlideshow(){

    slides.forEach(slide=>{

        slide.classList.remove("active");

    });

    slides[0].classList.add("active");

    currentSlide = 0;

    const slideInterval = setInterval(()=>{

    slides[currentSlide].classList.remove("active");

    currentSlide++;

    if(currentSlide >= slides.length){

        clearInterval(slideInterval);

        gallery.style.display="none";

        finalScreen.style.display="block";

        launchConfetti();

        return;

    }

    slides[currentSlide].classList.add("active");

},3500);
}

// Floating Hearts

setInterval(()=>{

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML=Math.random()>0.5?"❤️":"💖";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(5+Math.random()*4)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

},600);


// Balloons

setInterval(()=>{

const balloon=document.createElement("div");

balloon.className="balloon";

balloon.innerHTML="🎈";

balloon.style.left=Math.random()*100+"vw";

balloon.style.animationDuration=(8+Math.random()*5)+"s";

document.body.appendChild(balloon);

setTimeout(()=>{

balloon.remove();

},14000);

},2000);


// Mouse Sparkles

document.addEventListener("mousemove",e=>{

const sparkle=document.createElement("div");

sparkle.className="sparkle";

sparkle.innerHTML="✨";

sparkle.style.left=e.clientX+"px";

sparkle.style.top=e.clientY+"px";

document.body.appendChild(sparkle);

setTimeout(()=>{

sparkle.remove();

},800);

});

// =========================
// Typewriter Effect
// =========================

function typeWriter(){

birthdayMessage.innerHTML="";

let i=0;

const speed=45;

function typing(){

if(i<fullMessage.length){

const char=fullMessage.charAt(i);

if(char=="\n"){

birthdayMessage.innerHTML+="<br>";

}else{

birthdayMessage.innerHTML+=char;

}

i++;

setTimeout(typing,speed);

}

}

typing();

}