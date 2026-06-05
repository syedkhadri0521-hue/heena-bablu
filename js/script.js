// ======================================
// SCREEN NAVIGATION
// ======================================

const screens =
document.querySelectorAll(".screen");

const nextButtons =
document.querySelectorAll(".next-btn");

const progressBar =
document.getElementById("progressBar");

let currentScreen = 1;

function showScreen(id){

    screens.forEach(screen => {

        screen.classList.remove("active");

    });

    document
    .getElementById(id)
    .classList.add("active");

}

function updateProgress(){

    const percentage =
    (currentScreen / 8) * 100;

    progressBar.style.width =
    percentage + "%";

}

nextButtons.forEach(button => {

    button.addEventListener(
    "click", () => {

        const nextScreen =
        button.dataset.next;

        currentScreen++;

        updateProgress();

        showScreen(nextScreen);

        createSparkles();

    });

});

updateProgress();


// ======================================
// CURSOR GLOW
// ======================================

const cursorGlow =
document.querySelector(".cursor-glow");

document.addEventListener(
"mousemove",
e => {

    cursorGlow.style.left =
    e.clientX + "px";

    cursorGlow.style.top =
    e.clientY + "px";

});


// ======================================
// FOOD CARD REVEAL
// ======================================

const foodCard =
document.getElementById("foodCard");

const foodMessage =
document.getElementById("foodMessage");

if(foodCard){

    foodCard.addEventListener(
    "click", () => {

        foodMessage.classList.add(
        "show"
        );

        createHeartBurst();

    });

}


// ======================================
// CARE CARDS
// ======================================

const careCards =
document.querySelectorAll(
".care-card"
);

const careMessages = [

"Your messages became part of my day.Sometimes they were the best part.",

"You cared when you didn't have to.",

"The effort you put into small things never went unnoticed.",

"Your presence often made ordinary days feel better."

];

careCards.forEach(
(card,index) => {

    card.addEventListener(
    "click", () => {

        card.innerHTML =

        `
        <h3>❤️</h3>
        <p>${careMessages[index]}</p>
        `;

        createHeartBurst();

    });

});


// ======================================
// DIAGNOSTIC BUTTON
// ======================================

const diagnosticBtn =
document.getElementById(
"diagnosticBtn"
);

const diagnosticResult =
document.getElementById(
"diagnosticResult"
);

if(diagnosticBtn){

    diagnosticBtn.addEventListener(
    "click", () => {

        diagnosticResult.classList.add(
        "show"
        );

        createHeartBurst();

    });

}


// ======================================
// THOUGHT REVEALS
// ======================================

const thoughtBtn =
document.getElementById(
"thoughtBtn"
);

const thoughtBox =
document.getElementById(
"thoughtBox"
);

const thoughts = [

"Some days genuinely felt brighter because of you.",

"I cared about you much more than I ever admitted.",

"You became important to me without even trying.",

"Your happiness matters to me more than you know.",

"I love the way you care about people.",

"I love your efforts.",

"I love your heart.",

"And yes... I love you more than words can properly explain."


];

let thoughtIndex = 0;

if(thoughtBtn){

    thoughtBtn.addEventListener(
    "click", () => {

        thoughtBox.innerHTML =
        thoughts[thoughtIndex];

        thoughtIndex++;

        createHeartBurst();

        if(
        thoughtIndex >=
        thoughts.length
        ){

            thoughtIndex = 0;

        }

    });

}


// ======================================
// MEMORY HEARTS
// ======================================

const memoryHearts =
document.querySelectorAll(
".memory-heart"
);

const memoryResult =
document.getElementById(
"memoryResult"
);

const memories = [

"The first time I realized you were different.",

"A moment when your kindness surprised me.",

"A day when your effort meant everything.",

"A memory that still makes me smile."

];  

memoryHearts.forEach(
(heart,index) => {

    heart.addEventListener(
    "click", () => {

        memoryResult.innerHTML =
        memories[index];

        createHeartBurst();

    });

});


// ======================================
// HEART BURST EFFECT
// ======================================

function createHeartBurst(){

    for(let i=0;i<12;i++){

        const heart =
        document.createElement(
        "div"
        );

        heart.classList.add(
        "floating-heart"
        );

        const icons = [

        "❤️",
        "💖",
        "💕",
        "💗",
        "🌸",
        "✨"

        ];

        heart.innerHTML =

        icons[
        Math.floor(
        Math.random() *
        icons.length
        )
        ];

        heart.style.left =

        Math.random() *
        window.innerWidth
        + "px";

        heart.style.top =

        Math.random() *
        window.innerHeight
        + "px";

        heart.style.fontSize =

        Math.random() * 15 + 18
        + "px";

        document.body
        .appendChild(
        heart
        );

        setTimeout(() => {

            heart.remove();

        },4000);

    }

}


// ======================================
// CLICK EFFECT
// ======================================

document.addEventListener(
"click",
e => {

    const sparkle =
    document.createElement(
    "div"
    );

    sparkle.classList.add(
    "sparkle"
    );

    sparkle.innerHTML = "✨";

    sparkle.style.left =
    e.clientX + "px";

    sparkle.style.top =
    e.clientY + "px";

    document.body
    .appendChild(
    sparkle
    );

    setTimeout(() => {

        sparkle.remove();

    },1500);

});


// ======================================
// RANDOM SPARKLES
// ======================================

function createSparkles(){

    for(let i=0;i<10;i++){

        const sparkle =
        document.createElement(
        "div"
        );

        sparkle.classList.add(
        "sparkle"
        );

        sparkle.innerHTML = "✨";

        sparkle.style.left =

        Math.random() *
        window.innerWidth
        + "px";

        sparkle.style.top =

        Math.random() *
        window.innerHeight
        + "px";

        document.body
        .appendChild(
        sparkle
        );

        setTimeout(() => {

            sparkle.remove();

        },1500);

    }

}

// ======================================
// WELCOME POPUP
// ======================================

setTimeout(() => {

    const popup =
    document.createElement("div");

    popup.style.position =
    "fixed";

    popup.style.top =
    "20px";

    popup.style.right =
    "20px";

    popup.style.padding =
    "15px 25px";

    popup.style.borderRadius =
    "15px";

    popup.style.background =
    "rgba(255,255,255,.8)";

    popup.style.backdropFilter =
    "blur(15px)";

    popup.style.boxShadow =
    "0 10px 30px rgba(255,77,109,.15)";

    popup.style.zIndex =
    "99999";

    popup.innerHTML =
    "❤️ Welcome Heena ❤️";

    document.body
    .appendChild(
    popup
    );

    setTimeout(() => {

        popup.remove();

    },4000);

},1500);


// ======================================
// AMBIENT FLOATING HEARTS
// ======================================

function createAmbientHeart(){

    const heart =
    document.createElement("div");

    heart.classList.add(
    "floating-heart"
    );

    const icons = [

    "❤️",
    "💖",
    "💕",
    "💗",
    "🌸"

    ];

    heart.innerHTML =

    icons[
    Math.floor(
    Math.random() *
    icons.length
    )
    ];

    heart.style.left =

    Math.random() *
    window.innerWidth
    + "px";

    heart.style.top =
    window.innerHeight
    + "px";

    heart.style.fontSize =
    Math.random() * 12 + 18
    + "px";

    document.body
    .appendChild(
    heart
    );

    setTimeout(() => {

        heart.remove();

    },5000);

}

setInterval(
createAmbientHeart,
2500
);


// ======================================
// LOVE LETTER TYPING EFFECT
// ======================================

const letterText =

`Thank you for every little effort.

Thank you for caring when you didn't have to.

Thank you for the food you sent when I was upset.

You probably never realized it,

but those little gestures meant a lot.

More than the food itself,

it was the thought behind it.

And that's something I'll always remember. ❤️`;

const letterBox =
document.querySelector(
".letter-box"
);

let typingStarted = false;

function typeLetter(){

    if(!letterBox) return;

    const paragraphs =
    letterBox.querySelectorAll("p");

    paragraphs.forEach(p => {

        p.style.opacity = "0";

    });

    let index = 0;

    function reveal(){

        if(index < paragraphs.length){

            paragraphs[index]
            .style.opacity = "1";

            paragraphs[index]
            .style.transition =
            ".8s";

            index++;

            setTimeout(
            reveal,
            600
            );

        }

    }

    reveal();

}


// ======================================
// LETTER SCREEN DETECTION
// ======================================

document
.querySelectorAll(".next-btn")
.forEach(btn => {

    btn.addEventListener(
    "click", () => {

        const target =
        btn.dataset.next;

        if(
        target === "screen7" &&
        !typingStarted
        ){

            setTimeout(() => {

                typeLetter();

            },400);

            typingStarted = true;

        }

    });

});


// ======================================
// TEDDY EASTER EGG
// ======================================

const teddy =
document.querySelector(
".teddy"
);

let teddyClicks = 0;

if(teddy){

    teddy.addEventListener(
    "click",
    () => {

        teddyClicks++;

        createHeartBurst();

        if(teddyClicks === 5){

            const secret =
            document.createElement(
            "div"
            );

            secret.style.position =
            "fixed";

            secret.style.top =
            "50%";

            secret.style.left =
            "50%";

            secret.style.transform =
            "translate(-50%,-50%)";

            secret.style.padding =
            "30px";

            secret.style.maxWidth =
            "500px";

            secret.style.borderRadius =
            "20px";

            secret.style.background =
            "rgba(255,255,255,.9)";

            secret.style.zIndex =
            "99999";

            secret.style.textAlign =
            "center";

            secret.innerHTML =

            `
            <h2>
            Secret Found 🧸
            </h2>

            <p>
            Some people become memories.

            Some become comfort.

            Thank you for being both.
            ❤️
            </p>
            `;

            document.body
            .appendChild(
            secret
            );

            setTimeout(() => {

                secret.remove();

            },7000);

        }

    });

}


// ======================================
// BUTTON HOVER MAGIC
// ======================================

document
.querySelectorAll("button")
.forEach(button => {

    button.addEventListener(
    "mouseenter",
    () => {

        for(
        let i=0;
        i<5;
        i++
        ){

            const sparkle =
            document.createElement(
            "div"
            );

            sparkle.classList.add(
            "sparkle"
            );

            sparkle.innerHTML =
            "✨";

            const rect =
            button
            .getBoundingClientRect();

            sparkle.style.left =

            rect.left +
            Math.random() *
            rect.width +
            "px";

            sparkle.style.top =

            rect.top +
            Math.random() *
            rect.height +
            "px";

            document.body
            .appendChild(
            sparkle
            );

            setTimeout(() => {

                sparkle.remove();

            },1500);

        }

    });

});


// ======================================
// FINAL CELEBRATION
// ======================================

const finalScreen =
document.getElementById(
"screen8"
);

if(finalScreen){

    finalScreen.addEventListener(
    "click",
    () => {

        for(
        let i=0;
        i<50;
        i++
        ){

            const item =
            document.createElement(
            "div"
            );

            item.classList.add(
            "floating-heart"
            );

            const icons = [

            "❤️",
            "💖",
            "💕",
            "💗",
            "🌸",
            "✨"

            ];

            item.innerHTML =

            icons[
            Math.floor(
            Math.random() *
            icons.length
            )
            ];

            item.style.left =
            Math.random() *
            window.innerWidth
            + "px";

            item.style.top =
            window.innerHeight
            + "px";

            item.style.fontSize =
            Math.random() * 15 + 20
            + "px";

            document.body
            .appendChild(
            item
            );

            setTimeout(() => {

                item.remove();

            },5000);

        }

    });

}


// ======================================
// RESTART JOURNEY
// ======================================

const restartBtn =
document.getElementById(
"restartBtn"
);

if(restartBtn){

    restartBtn.addEventListener(
    "click",
    () => {

        location.reload();

    });

}