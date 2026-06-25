// ===== QUIZ DATA =====
const quizQuestions = [
    {
        question: "Which HTML tag is used to link an external CSS file?",
        options: ["<script>", "<style>", "<link>", "<css>"],
        correct: 2
    },
    {
        question: "Which CSS property is used to create space between flex items?",
        options: ["margin", "gap", "padding", "spacing"],
        correct: 1
    },
    {
        question: "Which JavaScript method is used to convert a JSON string into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "Object.parse()"],
        correct: 1
    },
    {
        question: "In React, what is used to manage state in a functional component?",
        options: ["this.state", "useEffect()", "useState()", "componentDidMount()"],
        correct: 2
    },
    {
        question: "What is the default port on which a Node.js Express server commonly listens during development?",
        options: ["80", "443", "3000", "8080 only"],
        correct: 2
    },
    {
        question: "Which Express.js method is used to handle a GET request?",
        options: ["app.post()", "app.get()", "app.fetch()", "app.request()"],
        correct: 1
    },
    {
        question: "In MongoDB, what is a single record in a collection called?",
        options: ["Row", "Tuple", "Document", "Field"],
        correct: 2
    },
    {
        question: "Which SQL command is used to retrieve data from a database table?",
        options: ["GET", "FETCH", "SELECT", "RETRIEVE"],
        correct: 2
    },
    {
        question: "Which HTTP method is typically used to update an existing resource in a RESTful API?",
        options: ["GET", "POST", "PUT", "DELETE"],
        correct: 2
    },
    {
        question: "Which Git command is used to create a copy of a remote repository on your local machine?",
        options: ["git init", "git clone", "git pull", "git fork"],
        correct: 1
    }
];

// ===== QUIZ STATE =====
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let answerSubmitted = false;

// ===== DOM ELEMENTS =====
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const startBtn = document.getElementById('startBtn');
const submitBtn = document.getElementById('submitBtn');
const restartBtn = document.getElementById('restartBtn');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const progressFill = document.getElementById('progressFill');
const questionNumber = document.getElementById('questionNumber');
const totalQuestions = document.getElementById('totalQuestions');
const currentScore = document.getElementById('currentScore');
const finalScore = document.getElementById('finalScore');
const scorePercentage = document.getElementById('scorePercentage');
const correctAnswers = document.getElementById('correctAnswers');
const resultsMessage = document.getElementById('resultsMessage');
const toast = document.getElementById('toast');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('Quiz Game loaded!');
    console.log('Start button:', startBtn);

    if (startBtn) {
        startBtn.addEventListener('click', startQuiz);
    }

    if (submitBtn) {
        submitBtn.addEventListener('click', submitAnswer);
    }

    if (restartBtn) {
        restartBtn.addEventListener('click', restartQuiz);
    }
});

// ===== START QUIZ =====
function startQuiz() {
    console.log('Starting quiz...');
    startScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    answerSubmitted = false;
    currentScore.textContent = '0';
    totalQuestions.textContent = quizQuestions.length;
    loadQuestion();
    showToast('Quiz started!');
}

// ===== LOAD QUESTION =====
function loadQuestion() {
    console.log('Loading question:', currentQuestion);

    const question = quizQuestions[currentQuestion];
    questionNumber.textContent = currentQuestion + 1;
    questionText.textContent = question.question;

    // Update progress
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
    progressFill.style.width = progress + '%';

    // Clear previous options
    optionsContainer.innerHTML = '';
    selectedAnswer = null;
    answerSubmitted = false;
    submitBtn.disabled = false;
    submitBtn.textContent = 'NEXT';

    // Create option buttons
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option';
        optionBtn.textContent = option;
        optionBtn.addEventListener('click', function() {
            selectOption(index);
        });
        optionsContainer.appendChild(optionBtn);
    });
}

// ===== SELECT OPTION =====
function selectOption(index) {
    if (answerSubmitted) return;

    selectedAnswer = index;

    // Update UI
    const options = document.querySelectorAll('.option');
    options.forEach((opt, i) => {
        opt.classList.remove('selected');
        if (i === index) {
            opt.classList.add('selected');
        }
    });

    console.log('Selected answer:', index);
}

// ===== SUBMIT ANSWER =====
function submitAnswer() {
    console.log('Submitting answer...');

    if (selectedAnswer === null) {
        showToast('Please select an answer!');
        return;
    }

    if (!answerSubmitted) {
        // Check answer
        const question = quizQuestions[currentQuestion];
        const options = document.querySelectorAll('.option');

        options.forEach((opt, index) => {
            opt.disabled = true;
            opt.style.pointerEvents = 'none';

            if (index === question.correct) {
                opt.classList.add('correct');
            } else if (index === selectedAnswer) {
                opt.classList.add('incorrect');
            }
        });

        // Update score
        if (selectedAnswer === question.correct) {
            score += 10;
            currentScore.textContent = score;
            showToast('Correct! ✅');
        } else {
            showToast('Wrong! ❌');
        }

        answerSubmitted = true;
        submitBtn.textContent = 'CONTINUE';
    } else {
        // Move to next question
        currentQuestion++;

        if (currentQuestion < quizQuestions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }
}

// ===== SHOW RESULTS =====
function showResults() {
    console.log('Showing results...');

    quizScreen.style.display = 'none';
    resultsScreen.style.display = 'block';

    const percentage = (score / (quizQuestions.length * 10)) * 100;
    finalScore.textContent = score;
    scorePercentage.textContent = Math.round(percentage) + '%';
    correctAnswers.textContent = score / 10;

    // Get performance message
    let message = '';
    let icon = '';

    if (percentage >= 90) {
        message = '🌟 Excellent! Outstanding performance! You are a true expert!';
        icon = '🌟';
    } else if (percentage >= 80) {
        message = '👏 Great! Very good knowledge. Keep it up!';
        icon = '👏';
    } else if (percentage >= 70) {
        message = '👍 Good! You did well. Practice makes perfect!';
        icon = '👍';
    } else if (percentage >= 60) {
        message = '💪 Not bad! Keep learning and you will improve!';
        icon = '💪';
    } else {
        message = '📚 Keep trying! Review and attempt again for better results!';
        icon = '📚';
    }

    resultsMessage.textContent = message;
    document.getElementById('resultsIcon').textContent = icon;
}

// ===== RESTART QUIZ =====
function restartQuiz() {
    console.log('Restarting quiz...');
    resultsScreen.style.display = 'none';
    startScreen.style.display = 'block';
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    answerSubmitted = false;
    currentScore.textContent = '0';
}

// ===== TOAST NOTIFICATION =====
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(function() {
        toast.classList.remove('show');
    }, 2000);
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', function(e) {
    // Number keys to select option (1-4)
    if (quizScreen.style.display !== 'none' && e.key >= '1' && e.key <= '4') {
        const index = parseInt(e.key) - 1;
        if (index < quizQuestions[currentQuestion].options.length) {
            selectOption(index);
        }
    }

    // Enter to submit
    if (quizScreen.style.display !== 'none' && e.key === 'Enter') {
        submitAnswer();
    }
});

// ===== INITIALIZE =====
console.log('Quiz Game script loaded successfully!');
console.log('Total Questions:', quizQuestions.length);