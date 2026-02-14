const quizData = [
    {
        question: "Where did we first meet?",
        a: "At a coffee shop",
        b: "In a park",
        c: "At a party",
        d: "Online",
        correct: "a" // Change this to the real answer
    },
    {
        question: "What is my favorite food?",
        a: "Pizza",
        b: "Sushi",
        c: "Pasta",
        d: "Tacos",
        correct: "b"
    },
    {
        question: "What is our anniversary date?",
        a: "Feb 14",
        b: "Jan 1",
        c: "Dec 25",
        d: "July 4",
        correct: "a"
    },
    {
        question: "Who said 'I love you' first?",
        a: "Me",
        b: "You",
        c: "Both at the same time",
        d: "We texted it",
        correct: "a"
    }
];

const quiz = document.getElementById('quiz');
const answerEls = document.querySelectorAll('.answer');
const questionEl = document.getElementById('question');
const a_text = document.getElementById('a_text');
const b_text = document.getElementById('b_text');
const c_text = document.getElementById('c_text');
const d_text = document.getElementById('d_text');
const submitBtn = document.getElementById('submit');

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
    deselectAnswers();

    const currentQuizData = quizData[currentQuiz];

    questionEl.innerText = currentQuizData.question;
    a_text.innerText = currentQuizData.a;
    b_text.innerText = currentQuizData.b;
    c_text.innerText = currentQuizData.c;
    d_text.innerText = currentQuizData.d;
}

function deselectAnswers() {
    answerEls.forEach(answerEl => answerEl.checked = false);
}

function getSelected() {
    let answer;
    answerEls.forEach(answerEl => {
        if (answerEl.checked) {
            answer = answerEl.id;
        }
    });
    return answer;
}

submitBtn.addEventListener('click', () => {
    const answer = getSelected();

    if (answer) {
        if (answer === quizData[currentQuiz].correct) {
            score++;
        }

        currentQuiz++;

        if (currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            quiz.innerHTML = `
                <div style="text-align: center;">
                    <h2>You answered ${score}/${quizData.length} correctly</h2>
                    <p style="margin: 1rem 0;">${score === quizData.length ? "Perfect! You know me so well! ❤️" : "Not bad, but I think we need a study date! 😉"}</p>
                    <button class="btn" onclick="location.reload()">Reload</button>
                    <a href="dashboard.html" class="btn btn-secondary" style="margin-top: 1rem;">Back to Dashboard</a>
                </div>
            `;
        }
    }
});
