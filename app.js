// The questions are local practice data. answer is the zero-based index of the correct choice.
const questions = [
  {
    text: "Which HTML tag is commonly used for the main heading?",
    choices: ["<h1>", "<p>", "<div>"],
    answer: 0
  },
  {
    text: "Which language is mainly used to style a web page?",
    choices: ["SQL", "CSS", "Python"],
    answer: 1
  },
  {
    text: "How many days are there in a week?",
    choices: ["5", "7", "9"],
    answer: 1
  }
];

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next");
const questionCountElement = document.getElementById("question-count");
const progressElement = document.getElementById("progress");
const progressFillElement = document.getElementById("progress-fill");
const progressLabelElement = document.getElementById("progress-label");
const quizCard = document.querySelector(".quiz-card");
const resultCard = document.getElementById("result");
const finalScoreElement = document.getElementById("final-score");
const resultMessageElement = document.getElementById("result-message");
const restartButton = document.getElementById("restart");

let currentIndex = 0;
let score = 0;
let hasAnswered = false;

function updateProgress(completed) {
  const percentage = Math.round((completed / questions.length) * 100);
  progressElement.setAttribute("aria-valuenow", String(completed));
  progressFillElement.style.width = `${percentage}%`;
  progressLabelElement.textContent = `${percentage}% complete`;
}

function renderQuestion() {
  const currentQuestion = questions[currentIndex];
  hasAnswered = false;

  questionCountElement.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  questionElement.textContent = currentQuestion.text;
  answersElement.replaceChildren();
  feedbackElement.textContent = "";
  feedbackElement.className = "feedback";
  nextButton.disabled = true;
  nextButton.textContent = currentIndex === questions.length - 1 ? "See my score" : "Next question";
  updateProgress(currentIndex);

  currentQuestion.choices.forEach((choice, choiceIndex) => {
    const answerButton = document.createElement("button");
    answerButton.type = "button";
    answerButton.className = "answer-button";
    answerButton.textContent = choice;
    answerButton.addEventListener("click", () => selectAnswer(choiceIndex));
    answersElement.appendChild(answerButton);
  });
}

function selectAnswer(selectedIndex) {
  if (hasAnswered) return; // Prevents counting a question more than once.

  hasAnswered = true;
  const currentQuestion = questions[currentIndex];
  const answerButtons = answersElement.querySelectorAll("button");
  const isCorrect = selectedIndex === currentQuestion.answer;

  if (isCorrect) {
    score += 1;
    feedbackElement.textContent = "Correct! Well done.";
    feedbackElement.classList.add("good");
  } else {
    feedbackElement.textContent = `Not quite. The correct answer is ${currentQuestion.choices[currentQuestion.answer]}.`;
    feedbackElement.classList.add("bad");
  }

  answerButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === currentQuestion.answer) button.classList.add("correct");
    if (index === selectedIndex && !isCorrect) button.classList.add("incorrect");
  });

  updateProgress(currentIndex + 1);
  nextButton.disabled = false;
}

function showResult() {
  quizCard.hidden = true;
  resultCard.hidden = false;
  finalScoreElement.textContent = `${score} / ${questions.length}`;
  if (score === questions.length) {
    resultMessageElement.textContent = "Excellent work! You answered every question correctly.";
  } else if (score === 0) {
    resultMessageElement.textContent = "Good effort. Review the questions and try again.";
  } else {
    resultMessageElement.textContent = "Nice attempt! Try again to improve your score.";
  }
  restartButton.focus();
}

nextButton.addEventListener("click", () => {
  if (!hasAnswered) return;

  if (currentIndex < questions.length - 1) {
    currentIndex += 1;
    renderQuestion();
    questionElement.focus();
  } else {
    showResult();
  }
});

restartButton.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  resultCard.hidden = true;
  quizCard.hidden = false;
  renderQuestion();
  questionElement.focus();
});

renderQuestion();
