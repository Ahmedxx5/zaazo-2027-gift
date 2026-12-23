// ===================================
// إعدادات المشروع
// ===================================

const CONFIG = {
    password: "186196",
    musicFile: "./assets/music.mp3",
    musicStart: 9,
    musicVolume: 0.65
};


// ===================================
// العناصر
// ===================================

const loginScreen = document.getElementById("loginScreen");
const welcomeScreen = document.getElementById("welcomeScreen");

const loginCard = document.getElementById("loginCard");
const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("password");

const errorMessage = document.getElementById("errorMessage");
const duck = document.getElementById("duck");

const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");

const nextButton = document.getElementById("nextButton");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let unlocked = false;
let duckSleepTimer = null;

// تعليقات الصور (غيّرها زي ما تحب)
const MEMORY_CAPTIONS = [
    "ذكرى رقم ١ ❤️",
    "ذكرى رقم ٢ ❤️",
    "ذكرى رقم ٣ ❤️",
    "ذكرى رقم ٤ ❤️",
    "ذكرى رقم ٥ ❤️",
    "ذكرى رقم ٦ ❤️"
];


// ===================================
// رسائل الباسورد الغلط
// ===================================

const wrongMessages = [
    "غلط يا زرزور ركزي شوية 😂",
    "البطة مش مقتنعة بالباسورد ده 🦆",
    "طب خدي شاورما وفكري تاني 🌯",
    "حمبوزو بدأ يشك فيكي 👀",
    "جربي تاني يا ست زرزور 😂",
    "البطة هتزعل منك على فكرة!",
    "ده باسورد ولا رقم طلب الشاورما؟ 😂"
];

let lastMessage = -1;

function getWrongMessage() {
    let index;

    do {
        index = Math.floor(
            Math.random() * wrongMessages.length
        );
    } while (index === lastMessage);

    lastMessage = index;

    return wrongMessages[index];
}


// ===================================
// النجوم
// ===================================

function createStars() {

    const container = document.getElementById("stars");

    const count = window.innerWidth < 600 ? 22 : 50;

    for (let i = 0; i < count; i++) {

        const star = document.createElement("span");

        star.className = "star";

        star.textContent = Math.random() > .5
            ? "✦"
            : "✧";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.fontSize =
            7 + Math.random() * 14 + "px";

        star.style.animationDelay =
            Math.random() * 5 + "s";

        star.style.animationDuration =
            2 + Math.random() * 4 + "s";

        container.appendChild(star);
    }
}

createStars();


// ===================================
// لمبات الكريسماس
// ===================================

function createLights() {

    const container = document.getElementById("lights");

    container.innerHTML = "";

    const colors = [
        "#ffd783",
        "#ef655c",
        "#ffe5ad",
        "#7bc39b"
    ];

    const count = Math.ceil(window.innerWidth / 42);

    for (let i = 0; i < count; i++) {

        const light = document.createElement("div");

        light.className = "light";

        light.style.setProperty(
            "--bulb",
            colors[i % colors.length]
        );

        light.style.marginTop =
            22 + Math.abs(Math.sin(i * .43)) * 23 + "px";

        light.style.animationDelay =
            Math.random() * 2 + "s";

        light.style.animationDuration =
            1.5 + Math.random() * 2 + "s";

        container.appendChild(light);
    }
}

createLights();


// ===================================
// الثلج
// ===================================

const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let snowflakes = [];

let width;
let height;

function resizeCanvas() {

    width = window.innerWidth;
    height = window.innerHeight;

    const ratio = Math.min(
        window.devicePixelRatio || 1, 2
    );

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    snowflakes = [];

    const snowCount = width < 600 ? 70 : 155;

    for (let i = 0; i < snowCount; i++) {

        snowflakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2.2 + .5,
            speed: Math.random() * .8 + .2,
            opacity: Math.random() * .6 + .15,
            drift: Math.random() * Math.PI * 2
        });

    }
}

function drawSnow() {

    ctx.clearRect(0, 0, width, height);

    snowflakes.forEach(flake => {

        ctx.beginPath();

        ctx.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255, 251, 238, ${flake.opacity})`;

        ctx.fill();

        flake.y += flake.speed;

        flake.drift += .008;

        flake.x += Math.sin(flake.drift) * .27;

        if (flake.y > height + 5) {
            flake.y = -5;
            flake.x = Math.random() * width;
        }

        if (flake.x > width + 5) {
            flake.x = -5;
        }

        if (flake.x < -5) {
            flake.x = width + 5;
        }

    });

    if (!reducedMotion) {
        requestAnimationFrame(drawSnow);
    }
}

resizeCanvas();
drawSnow();

window.addEventListener("resize", () => {

    resizeCanvas();
    createLights();

    if (reducedMotion) {
        drawSnow();
    }
});


// ===================================
// الموسيقى
// ===================================

function startMusic() {

    if (!CONFIG.musicFile) return;

    music.src = CONFIG.musicFile;
    music.volume = CONFIG.musicVolume;

    music.currentTime = CONFIG.musicStart;

    musicButton.classList.remove("hidden");

    music.play().catch(() => {
        musicButton.textContent = "▶";
    });
}

musicButton.addEventListener("click", () => {

    if (music.paused) {

        music.play().then(() => {
            musicButton.textContent = "♪";
        }).catch(() => {
            musicButton.textContent = "▶";
        });

    } else {

        music.pause();
        musicButton.textContent = "▶";
    }

});


// ===================================
// الاحتفالات
// ===================================

function celebrate() {

    if (reducedMotion) return;

    const colors = [
        "#D9B875",
        "#FFF5E5",
        "#A3263C",
        "#FFCE45",
        "#80B995"
    ];

    for (let i = 0; i < 85; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDuration =
            2 + Math.random() * 2 + "s";

        piece.style.animationDelay =
            Math.random() * .7 + "s";

        piece.style.borderRadius =
            Math.random() > .5 ? "50%" : "2px";

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);
    }
}


// ===================================
// دعم الأرقام العربية
// ===================================

function normalizeDigits(value) {

    return value.replace(/[٠-٩]/g, digit => {

        return "٠١٢٣٤٥٦٧٨٩".indexOf(digit);

    });
}


// ===================================
// التحقق من الباسورد
// ===================================

passwordForm.addEventListener("submit", event => {

    event.preventDefault();

    if (unlocked) return;

    const enteredPassword = normalizeDigits(
        passwordInput.value.trim()
    );

    if (enteredPassword === CONFIG.password) {

        unlocked = true;

        errorMessage.style.color = "#397448";

        errorMessage.textContent =
            "شطورة يا زرزور! 🦆";

        duck.classList.remove("wrong");
        duck.classList.add("success");

        passwordInput.disabled = true;

        startMusic();

        celebrate();

        setTimeout(() => {

            loginScreen.classList.add("leaving");

        }, 700);

        setTimeout(() => {

            loginScreen.classList.add("hidden");

            welcomeScreen.classList.remove("hidden");

            window.scrollTo(0, 0);

        }, 1500);

    } else {
    errorMessage.textContent = getWrongMessage();

    duck.classList.remove("wrong");
    void duck.offsetWidth;
    duck.classList.add("wrong");

    // هزة واحدة للكارت من غير ما تعيد حركة ظهوره
    if (!reducedMotion) {
        loginCard.animate(
            [
                { transform: "translateX(0)" },
                { transform: "translateX(-7px)" },
                { transform: "translateX(7px)" },
                { transform: "translateX(-4px)" },
                { transform: "translateX(4px)" },
                { transform: "translateX(0)" }
            ],
            { duration: 380, easing: "ease-in-out" }
        );
    }

    if (navigator.vibrate) navigator.vibrate(120);

    passwordInput.value = "";
    passwordInput.focus();

    setTimeout(() => {
        duck.classList.remove("wrong");
    }, 600);
}

});


// الانتقال بين كارت المعايدة ومرحلة الذكريات

const memoryScreen = document.getElementById("memoryScreen");
const memoryNextButton = document.getElementById("memoryNextButton");
const memoryBackButton = document.getElementById("memoryBackButton");

const memoryPhoto = document.getElementById("memoryPhoto");
const photoPlaceholder = document.getElementById("photoPlaceholder");
const placeholderTitle = document.getElementById("placeholderTitle");
const placeholderPath = document.getElementById("placeholderPath");
const memoryNumber = document.getElementById("memoryNumber");
const memoryCaption = document.getElementById("memoryCaption");
const memoryDots = document.querySelectorAll("#memoryDots span");

const wishesScreen = document.getElementById("wishesScreen");
const wishesBackButton = document.getElementById("wishesBackButton");
const wishesNextButton = document.getElementById("wishesNextButton");
const wishesNextNotice = document.getElementById("wishesNextNotice");

const giftScreen = document.getElementById("giftScreen");
const giftScene = document.getElementById("giftScene");
const giftBoxButton = document.getElementById("giftBoxButton");
const giftPrompt = document.getElementById("giftPrompt");
const giftReveal = document.getElementById("giftReveal");
const giftBackButton = document.getElementById("giftBackButton");

let currentMemory = 0;
let stageTransitioning = false;

function showMemoryPhoto(index) {
    currentMemory = index;

    const number = index + 1;
    const paddedNumber = String(number).padStart(2, "0");

    memoryNumber.textContent = paddedNumber;
    placeholderTitle.textContent = `الصورة ${paddedNumber}`;
    placeholderPath.textContent = `أضف الصورة في photos/${number}.jpg`;
    memoryCaption.textContent = MEMORY_CAPTIONS[index];

    memoryDots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === index);
    });

    memoryPhoto.hidden = true;
    photoPlaceholder.hidden = false;
    memoryPhoto.alt = `الصورة ${paddedNumber}`;

    memoryPhoto.onload = () => {
        memoryPhoto.hidden = false;
        photoPlaceholder.hidden = true;
    };

    memoryPhoto.onerror = () => {
        memoryPhoto.hidden = true;
        photoPlaceholder.hidden = false;
    };

    memoryPhoto.src = `./photos/${number}.jpg`;
}

function changeStage(fromScreen, toScreen, afterShow) {
    if (stageTransitioning) return;

    stageTransitioning = true;
    fromScreen.classList.add("leaving");

    setTimeout(() => {
        fromScreen.classList.add("hidden");
        fromScreen.classList.remove("leaving");

        toScreen.classList.remove("hidden");
        toScreen.classList.add("stage-entering");

        window.scrollTo(0, 0);

        if (typeof afterShow === "function") {
            afterShow();
        }

        setTimeout(() => {
            toScreen.classList.remove("stage-entering");
            stageTransitioning = false;
        }, reducedMotion ? 0 : 600);

    }, reducedMotion ? 0 : 850);
}



// زر حمبوزو يقلب بين الصور الستة
memoryNextButton.addEventListener("click", () => {
    if (stageTransitioning) return;

    animateDuckButton(memoryNextButton);

    if (currentMemory === 5) {
        changeStage(memoryScreen, wishesScreen);
        return;
    }

    showMemoryPhoto(currentMemory + 1);
});

// زر حمبوزو ينقل من المعايدة إلى أول صورة
nextButton.addEventListener("click", () => {
    if (stageTransitioning) return;

    celebrate();
    animateDuckButton(nextButton);
    showMemoryPhoto(0);
    changeStage(welcomeScreen, memoryScreen);
});

wishesBackButton.addEventListener("click", () => {
    if (stageTransitioning) return;
    changeStage(wishesScreen, memoryScreen);
});

// زر المرحلة التالية مؤقت إلى أن نجهز صندوق الهدية
let wishesNoticeTimer;

wishesNextButton.addEventListener("click", () => {
    if (stageTransitioning) return;
    changeStage(wishesScreen, giftScreen);
});

giftBoxButton.addEventListener("click", () => {
    if (giftScene.classList.contains("is-open")) return;

    giftScene.classList.add("is-open");
    giftBoxButton.setAttribute("aria-expanded", "true");
    giftPrompt.textContent = "مفاجأة حمبوزو لزرزور 🎉";
    giftReveal.hidden = false;

    celebrate();
});

giftBackButton.addEventListener("click", () => {
    if (stageTransitioning) return;
    changeStage(giftScreen, wishesScreen);
});

// الرجوع إلى كارت المعايدة
memoryBackButton.addEventListener("click", () => {
    changeStage(memoryScreen, welcomeScreen);
});

// Reacting to password typing

passwordInput.addEventListener("input", () => {

    if (unlocked) return;

    const length = passwordInput.value.length;

    duck.classList.remove(
        "sleeping",
        "looking"
    );

    if (length > 0) {

        duck.classList.add("typing");

        const hambozoDepth = 8 + length * 3;

        const zaazoDepth = 10 + length * 6;

        duck.style.setProperty(
            "--duck-depth",
            hambozoDepth + "px"
        );

        duck.style.setProperty(
            "--zaazo-depth",
            zaazoDepth + "px"
        );

    } else {

        duck.classList.remove("typing");

        duck.classList.add("looking");
    }

    resetDuckSleepTimer();

});


// Return to normal

passwordInput.addEventListener("blur", () => {

    duck.classList.remove(
        "looking",
        "typing"
    );

});


// Clear interaction states before checking password

passwordForm.addEventListener("submit", () => {

    duck.classList.remove(
        "looking",
        "typing",
        "sleeping"
    );

    clearTimeout(duckSleepTimer);

    if (unlocked) return;

    resetDuckSleepTimer();

});


// Sleeping system

function resetDuckSleepTimer() {

    if (unlocked) return;

    clearTimeout(duckSleepTimer);

    duck.classList.remove("sleeping");

    duckSleepTimer = setTimeout(() => {

        if (unlocked) return;

        duck.classList.remove(
            "looking",
            "typing"
        );

        duck.classList.add("sleeping");

    }, 15000);

}


// Wake up on user interaction

["pointerdown", "keydown", "touchstart"].forEach(eventName => {

    document.addEventListener(
        eventName,
        resetDuckSleepTimer,
        { passive: true }
    );

});

resetDuckSleepTimer();


function animateDuckButton(button) {
    const image = button.querySelector(".duck-button-image");

    if (!image || reducedMotion) return;

    image.animate(
        [
            { transform: "translateY(0) rotate(0) scale(1)" },
            { transform: "translateY(-20px) rotate(-9deg) scale(1.08)" },
            { transform: "translateY(0) rotate(7deg) scale(1.02)" },
            { transform: "translateY(0) rotate(0) scale(1)" }
        ],
        {
            duration: 600,
            easing: "cubic-bezier(.2,.8,.25,1)"
        }
    );
}

function animateDuckButton(button) {
    const image = button.querySelector(".duck-button-image");
    if (!image || reducedMotion) return;

    image.animate([
        { transform: "translate(-50%, -50%) translateY(0) rotate(0) scale(1)" },
        { transform: "translate(-50%, -50%) translateY(-13px) rotate(-8deg) scale(1.05)" },
        { transform: "translate(-50%, -50%) translateY(0) rotate(0) scale(1)" }
    ], {
        duration: 520,
        easing: "ease-out"
    });
}

// السحب على الصورة: شمال للتالية، ويمين للسابقة
const photoSwipeSurface =
    document.querySelector("#memoryScreen .polaroid");

let photoSwipeStart = null;

if (photoSwipeSurface) {

    photoSwipeSurface.addEventListener("pointerdown", event => {
        photoSwipeStart = {
            x: event.clientX,
            y: event.clientY
        };

        if (photoSwipeSurface.setPointerCapture) {
            photoSwipeSurface.setPointerCapture(event.pointerId);
        }
    });

    photoSwipeSurface.addEventListener("pointerup", event => {
        if (!photoSwipeStart) return;

        const deltaX = event.clientX - photoSwipeStart.x;
        const deltaY = event.clientY - photoSwipeStart.y;

        photoSwipeStart = null;

        // نتجاهل السحب القصير أو العمودي
        if (
            stageTransitioning ||
            Math.abs(deltaX) < 45 ||
            Math.abs(deltaX) < Math.abs(deltaY)
        ) {
            return;
        }

        const movingForward = deltaX < 0;
        const nextIndex = movingForward
            ? (currentMemory + 1) % 6
            : (currentMemory + 5) % 6;

        showMemoryPhoto(nextIndex);

        const animationClass = movingForward
            ? "photo-swipe-next"
            : "photo-swipe-previous";

        photoSwipeSurface.classList.remove(
            "photo-swipe-next",
            "photo-swipe-previous"
        );

        void photoSwipeSurface.offsetWidth;
        photoSwipeSurface.classList.add(animationClass);

        setTimeout(() => {
            photoSwipeSurface.classList.remove(animationClass);
        }, 400);
    });

    photoSwipeSurface.addEventListener("pointercancel", () => {
        photoSwipeStart = null;
    });
}

const giftNextButton = document.getElementById("giftNextButton");
const letterScreen = document.getElementById("letterScreen");
const letterBackButton = document.getElementById("letterBackButton");
const letterNextButton = document.getElementById("letterNextButton");
const envelope = document.getElementById("envelope");
const envelopeSealButton = document.getElementById("envelopeSealButton");
const envelopePaper = document.getElementById("envelopePaper");
const letterHint = document.getElementById("letterHint");
const finaleScreen = document.getElementById("finaleScreen");
const replayButton = document.getElementById("replayButton");

if (giftNextButton) {
  giftNextButton.addEventListener("click", () => {
    if (stageTransitioning) return;
    animateDuckButton(giftNextButton);
    changeStage(giftScreen, letterScreen);
  });
}
if (letterBackButton) {
  letterBackButton.addEventListener("click", () => {
    if (stageTransitioning) return;
    changeStage(letterScreen, giftScreen);
  });
}
if (envelopeSealButton) {
  envelopeSealButton.addEventListener("click", () => {
    if (envelope.classList.contains("is-open")) return;
    envelope.classList.add("is-open");
    envelopePaper.hidden = false;
    letterHint.textContent = "دي ليكي يا زرزور 💌";
    celebrate();
  });
}
if (letterNextButton) {
  letterNextButton.addEventListener("click", () => {
    if (stageTransitioning) return;
    animateDuckButton(letterNextButton);
    changeStage(letterScreen, finaleScreen);
    celebrate();
  });
}
if (replayButton) {
  replayButton.addEventListener("click", () => {
    if (stageTransitioning) return;
    changeStage(finaleScreen, welcomeScreen);
  });
}