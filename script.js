// question of quiz
const quizData = [
    {
        question: "What will be the output of: console.log(typeof NaN)?",
        option: ["number", "NaN", "undefined", "object"],
        correct: 0
    },
    {
        question: "What is the output of: console.log([] + [])?",
        option: ["[]", "0", "\"\"", "undefined"],
        correct: 2
    },
    {
        question: "Which value is NOT falsy in JavaScript?",
        option: ["0", "''", "[]", "null"],
        correct: 2
    },
    {
        question: "What will be the output? console.log(0.1 + 0.2 === 0.3)",
        option: ["true", "false", "undefined", "NaN"],
        correct: 1
    },
    {
        question: "What is the output of: console.log(typeof null)?",
        option: ["null", "object", "undefined", "string"],
        correct: 1
    },
    {
        question: "What will be the output? console.log('5' - 2)",
        option: ["52", "3", "NaN", "undefined"],
        correct: 1
    },
    {
        question: "Which method creates a new array without modifying the original array?",
        option: ["splice()", "pop()", "shift()", "slice()"],
        correct: 3
    },
    {
        question: "What is the output? console.log([1,2,3] == '1,2,3')",
        option: ["true", "false", "Error", "undefined"],
        correct: 0
    },
    {
        question: "Which keyword creates a block-scoped variable?",
        option: ["var", "global", "let", "static"],
        correct: 2
    },
    {
        question: "What will be the output? console.log(typeof (() => {}))",
        option: ["object", "function", "arrow", "undefined"],
        correct: 1
    }
];

let quizQues = [...quizData];
let nextBtn = document.getElementById("nextBtn");
let timer = document.getElementById("timer");

// this block for handling transition from home page to quiz question
document.getElementById("start").addEventListener("click", () => {
    document.getElementById("home-page").style.display = "none";
    document.getElementById("quiz-page").style.display = "block";

    uploadQues();
});

// this block for uploading quiz question dynamically
let currentIndex = 0;
let ansBox = document.getElementById("ansBox");

function uploadQues(){
    nextBtn.style.display='none';

    document.getElementById("question").textContent =
    quizQues[currentIndex].question;

    // Progress Bar
    document.getElementById("progressFill").style.width =
    ((currentIndex + 1) / quizData.length) * 100 + "%";

    ansBox.innerHTML = "";

    let option = quizQues[currentIndex].option;

    option.forEach((elem,index)=>{
        let btn = document.createElement("button");
        btn.classList.add("ansBtn");
        btn.textContent = elem;

        ansBox.append(btn);

        btn.addEventListener("click",()=>{
            selectAnswer(index);
        });
    });

    questionNo();
    startTimer();
}

// this is for showing correct or wrong option to the user
let answer = false;
let score = 0;

function selectAnswer(index) {
    clearInterval(timerId);

    if (answer) return;

    answer = true;

    let button = document.querySelectorAll(".ansBtn");

    if (index === quizData[currentIndex].correct) {
        button[index].classList.add("correct");
        score++;
    } else {
        button[index].classList.add("incorrect");
        button[quizData[currentIndex].correct].classList.add("correct");
    }

    nextBtn.style.display = "block";
}

// this block for next button functionality
nextBtn.addEventListener("click", () => {
    currentIndex++;
    answer = false;

    if (currentIndex < quizData.length) {
        uploadQues();
    } else {
        showResult();
    }
});

// function for counting question number
function questionNo() {
    let quesNo = document.getElementById("quesNo");

    quesNo.innerText =
        `No of Question :${currentIndex + 1}/${quizData.length}`;

    quesNo.style.color = "#13254f";
    quesNo.style.fontWeight = "bold";
}

// this block for handle timing of the quiz question
let time = 15;
timer.textContent = time;

let timerId;

function startTimer() {
    clearInterval(timerId);

    let time = 15;
    timer.textContent = time;

    timerId = setInterval(() => {
        time--;
        timer.textContent = time;

        if (time === 0) {
            time = 16;
            clearInterval(timerId);

            answer = true;

            let allbutton = document.querySelectorAll(".ansBtn");

            allbutton[quizData[currentIndex].correct]
                .classList.add("correct");

            nextBtn.style.display = "block";
            timer.style.background = "red";
        }
    }, 1000);
}

// implement functionality for result page
function showResult() {
    document.getElementById("quiz-page").style.display = "none";
    document.getElementById("last").style.display = "flex";

    document.getElementById("marks").textContent = score;
}

function retest() {
    currentIndex = 0;
    score = 0;
    answer = false;

    clearInterval(timerId);
}

document.getElementById("retest").addEventListener("click", () => {
    retest();

    document.getElementById("home-page").style.display = "flex";
    document.getElementById("last").style.display = "none";
});