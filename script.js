const quizData = [
    {
        question: "What does HTML stand for?",
        choices: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks and Text Markup Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which tag is used to create a hyperlink in HTML?",
        choices: ["<a>", "<link>", "<href>", "<hyperlink>"],
        answer: 0
    },
    {
        question: "Which property is used to change the background color in CSS?",
        choices: ["color", "background-color", "bgcolor", "background"],
        answer: 1
    },
    {
        question: "Which operator is used to assign a value in JavaScript?",
        choices: ["==", "=", "===", "=>"],
        answer: 1
    },
    {
        question: "Which function is used to log output to the console in JavaScript?",
        choices: ["console.print()", "console.log()", "print()", "log()"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.textContent = q.question;
    choicesEl.innerHTML = "";

    q.choices.forEach((choice, index) => {
        const li = document.createElement("li");
        li.textContent = choice;
        li.onclick = () => selectAnswer(index);
        choicesEl.appendChild(li);
    });
}

function selectAnswer(index) {
    if(index === quizData[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;
    if(currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quiz.style.display = "none";
    nextBtn.style.display = "none";
    resultEl.classList.remove("hide");
    scoreEl.textContent = `${score} / ${quizData.length}`;
}

nextBtn.addEventListener("click", () => {
    loadQuestion();
});

loadQuestion();
