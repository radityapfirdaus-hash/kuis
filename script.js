const questions = [
    {
        question: "Apa warna favorit Adit?",
        answers: ["Oren", "Merah", "Hijau", "Ungu", "Kuning"],
        correct: 2
    },
    {
        question: "Apa makanan favorit Adit?",
        answers: ["Nasi goreng", "Mie ayam", "Seblak", "Bakso", "Ayam geprek"],
        correct: 0
    },
    {
        question: "Siapa nama kucing Adit?",
        answers: ["Milo", "Mochi", "Bobby", "Oyen", "Bubu"],
        correct: 2
    },
    {
        question: "Apa warna kucing Adit?",
        answers: ["Putih", "Abu-abu", "Oren", "Hitam", "Cokelat"],
        correct: 3
    },
    {
        question: "Apa warna handuk Adit?",
        answers: ["Merah", "Biru", "Hitam", "Hijau", "Putih"],
        correct: 0
    },
    {
        question: "Kapan ulang tahun Adit?",
        answers: [
            "28 Januari 2009",
            "18 Januari 2008",
            "28 Februari 2008",
            "28 Januari 2008",
            "18 Februari 2009"
        ],
        correct: 0
    },
    {
        question: "Berapa tinggi badan Adit?",
        answers: ["175 cm", "178 cm", "180 cm", "184 cm", "185 cm"],
        correct: 3
    },
    {
        question: "Apa salah satu hobi Adit?",
        answers: [
            "Menulis buku",
            "Mancing",
            "Menggambar",
            "Joging",
            "Nonton TV"
        ],
        correct: 0
    },
    {
        question: "Apa cita-cita Adit?",
        answers: [
            "Pemain bola",
            "Gamers",
            "Masuk ITB",
            "Tiang listrik",
            "Actor"
        ],
        correct: 2
    },
    {
        question: "Kenapa Adit bisa suka Kalipa?",
        answers: [
            "Kalipa imut",
            "Kalipa lucu",
            "Kalipa cantik",
            "Kalipa gemash",
            "Semua benar"
        ],
        correct: 4
    },
    {
        question: "Penyanyi favorit Adit?",
        answers: [
            "Bruno Mars",
            "Justin Bieber",
            "Rex Orange County",
            "Daniel Caesar",
            "Frank Ocean"
        ],
        correct: 2
    },
    {
        question: "Adit sekolah di jurusan apa?",
        answers: [
            "Teknik Mesin",
            "Teknik Elektronika",
            "Teknik Komputer",
            "Teknik Otomotif",
            "Teknik Bangunan"
        ],
        correct: 0
    },
    {
        question: "Lagu favorit Adit?",
        answers: [
            "Apocalypse — Cigarettes After Sex",
            "Best Friend — Rex Orange County",
            "About You — The 1975",
            "Until I Found You — Stephen Sanchez",
            "I Wanna Be Yours — Arctic Monkeys"
        ],
        correct: 1
    },
    {
        question: "Penyanyi Indonesia favorit Adit?",
        answers: [
            "Hindia",
            "Nadin Amizah",
            "Tulus",
            "Pamungkas",
            "Sal Priadi"
        ],
        correct: 3
    },
    {
        question: "Seberapa sayang Adit sama Kalipa?",
        answers: [
            "Biasa aja",
            "Lumayan",
            "Sayang dikit",
            "Sayang banget",
            "Super ultra mega hyper max pro plus 999999%"
        ],
        correct: 4
    }
];


const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const rankScreen = document.getElementById("rank-screen");
const trophyScreen = document.getElementById("trophy-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const rankBtn = document.getElementById("rank-btn");
const trophyBtn = document.getElementById("trophy-btn");

const rankBackBtn = document.getElementById("rank-back-btn");
const trophyBackBtn = document.getElementById("trophy-back-btn");

const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers");
const currentNumber = document.getElementById("current-number");
const starProgress = document.getElementById("star-progress");
const feedback = document.getElementById("feedback");

const scoreElement = document.getElementById("score");
const resultMessage = document.getElementById("result-message");

const rankIcon = document.getElementById("rank-icon");
const rankName = document.getElementById("rank-name");
const rankScore = document.getElementById("rank-score");
const rankTitle = document.getElementById("rank-title");
const rankDescription = document.getElementById("rank-description");

const particles = document.getElementById("particles");
const trophyParticles = document.getElementById("trophy-particles");


let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;


function showScreen(screen) {

    [
        startScreen,
        quizScreen,
        resultScreen,
        rankScreen,
        trophyScreen
    ].forEach(item => item.classList.remove("active"));

    screen.classList.add("active");
}


function createStars() {

    starProgress.innerHTML = "";

    questions.forEach((_, index) => {

        const star = document.createElement("span");

        if (index <= currentQuestion) {
            star.textContent = "★";
            star.classList.add("filled");
        } else {
            star.textContent = "☆";
        }

        starProgress.appendChild(star);
    });
}


function loadQuestion() {

    const question = questions[currentQuestion];

    selectedAnswer = null;
    answered = false;

    nextBtn.disabled = true;

    feedback.textContent = "";
    feedback.className = "feedback";

    currentNumber.textContent =
        String(currentQuestion + 1).padStart(2, "0");

    questionText.textContent =
        question.question;

    createStars();

    answersContainer.innerHTML = "";

    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-btn";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${answer}`;

        button.addEventListener(
            "click",
            () => selectAnswer(index)
        );

        answersContainer.appendChild(button);
    });
}


function selectAnswer(index) {

    if (answered) return;

    answered = true;
    selectedAnswer = index;

    const question = questions[currentQuestion];

    const buttons =
        document.querySelectorAll(".answer-btn");

    buttons.forEach(button =>
        button.classList.add("locked")
    );

    buttons[index].classList.add("selected");

    if (index === question.correct) {

        buttons[index].classList.add("correct");

        feedback.textContent = "✓ CORRECT!";
        feedback.classList.add("correct");

    } else {

        buttons[index].classList.add("wrong");

        buttons[question.correct].classList.add("correct");

        feedback.textContent = "✕ WRONG!";
        feedback.classList.add("wrong");
    }

    nextBtn.disabled = false;
}


function nextQuestion() {

    if (!answered) return;

    if (
        selectedAnswer ===
        questions[currentQuestion].correct
    ) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();
    }
}


function showResult() {

    scoreElement.textContent = score;

    if (score === 15) {

        resultMessage.textContent =
            "BRO KNOWS EVERYTHING!";

    } else if (score >= 12) {

        resultMessage.textContent =
            "Gila, kamu kenal banget sama Adit!";

    } else if (score >= 9) {

        resultMessage.textContent =
            "Lumayan kenal sama Adit!";

    } else if (score >= 5) {

        resultMessage.textContent =
            "Masih banyak yang harus dipelajari!";

    } else {

        resultMessage.textContent =
            "Waduh, kenal Adit dari mana nih?";
    }

    showScreen(resultScreen);
}


function showRank() {

    let icon;
    let name;
    let title;
    let description;

    if (score <= 3) {

        icon = "🌱";
        name = "STRANGER";
        title = "0–3 POINTS";
        description =
            "Kayaknya kita perlu kenalan lagi deh...";

    } else if (score <= 6) {

        icon = "🌤️";
        name = "BARELY KNOW HIM";
        title = "4–6 POINTS";
        description =
            "Udah tahu sedikit, tapi masih banyak misterinya.";

    } else if (score <= 9) {

        icon = "⭐";
        name = "GETTING CLOSER";
        title = "7–9 POINTS";
        description =
            "Not bad, mulai kelihatan paham nih.";

    } else if (score <= 12) {

        icon = "💫";
        name = "ADIT SPECIALIST";
        title = "10–12 POINTS";
        description =
            "Wih, lu lumayan hafal soal Adit.";

    } else if (score <= 14) {

        icon = "👑";
        name = "ADIT EXPERT";
        title = "13–14 POINTS";
        description =
            "Hampir nggak ada yang bisa lu lewatkan.";

    } else {

        icon = "🏆";
        name = "ADIT ENCYCLOPEDIA";
        title = "15 / 15 PERFECT";
        description =
            "BRO KNOWS EVERYTHING. Literally everything.";
    }

    rankIcon.textContent = icon;
    rankName.textContent = name;
    rankTitle.textContent = title;
    rankDescription.textContent = description;
    rankScore.textContent = `${score} / 15`;

    if (score === 15) {
        trophyBtn.classList.remove("hidden");
    } else {
        trophyBtn.classList.add("hidden");
    }

    showScreen(rankScreen);
}


function showTrophy() {

    showScreen(trophyScreen);

    createTrophyParticles();
}


function createTrophyParticles() {

    trophyParticles.innerHTML = "";

    const symbols = [
        "✦",
        "★",
        "♡",
        "✧",
        "·"
    ];

    for (let i = 0; i < 45; i++) {

        const particle =
            document.createElement("div");

        particle.className = "falling";

        particle.textContent =
            symbols[
                Math.floor(
                    Math.random() * symbols.length
                )
            ];

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        particle.style.animationDelay =
            Math.random() * 2 + "s";

        particle.style.fontSize =
            (12 + Math.random() * 18) + "px";

        trophyParticles.appendChild(particle);
    }
}


function startQuiz() {

    currentQuestion = 0;
    score = 0;

    particles.innerHTML = "";

    showScreen(quizScreen);

    loadQuestion();
}


startBtn.addEventListener(
    "click",
    startQuiz
);

nextBtn.addEventListener(
    "click",
    nextQuestion
);

rankBtn.addEventListener(
    "click",
    showRank
);

rankBackBtn.addEventListener(
    "click",
    () => showScreen(resultScreen)
);

trophyBtn.addEventListener(
    "click",
    showTrophy
);

trophyBackBtn.addEventListener(
    "click",
    () => showScreen(rankScreen)
);