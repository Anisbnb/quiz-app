const startBtn = document.getElementById("start-btn");
const startBtnSection = document.getElementById("start-btn-section");
const header = document.querySelector("header");
const timer = document.querySelector("#timer");
const quiz = document.querySelector(".quiz");
const qNumber = document.querySelector(".question");
const qText = document.querySelector(".question-text");
const answersUl = document.querySelector("ul");
const validate = document.querySelector("#validate-btn");
const nextBtn = document.querySelector("#next-btn");
const results = document.querySelector(".results");
const resultsList = document.querySelector("#results-list");
const toSlow = document.querySelector(".to-slow");
const endQuizBtn = document.querySelector("#end-quiz");

var index = 0;
var qIndex = 0;
var QbeenAnswered = false;
var AbeenValidated = false;
var quizEnded = false;
var time = 30;
var score= 0;


let QnA = [
  {
    question: "What's the capital of Algeria ?",
    qIdx: 0,
    answers: ["Algiers", "Oran", "Constantine", "Annaba"],
    correctIdx: 0,
  },
  {
    question: "What's the capital of tunisia ?",
    qIdx: 1,
    answers: ["Tunis", "Sfax", "Sousse", "Kairouan"],
    correctIdx: 0,
  },
  {
    question: "who was in Paris?",
    qIdx: 2,
    answers: ["white people", "Obama", "Niggaz", "Les reubeus"],
    correctIdx: 1,
  },
];

let userAnswers = [];

let startQuiz = () => {
  startBtnSection.classList.add("hide");
  quiz.classList.remove("hide");
  nextBtn.classList.add("hide");
  header.classList.add('hide');
  timer.classList.remove('hide');
  if(time > 0){
  timerun();
  const answersList = QnA[qIndex].answers
    .map((el, idx) => {
      return `<li class='option' data-idx='${idx}' onclick='selected(${idx})'>${el}</li>`;
    })
    .join("");
  qNumber.innerText = `Question ${QnA[qIndex].qIdx + 1} :`;
  answersUl.innerHTML = answersList;
  qText.innerText = QnA[qIndex].question;
}else{
  console.log("quiz ended");
}
};
let selected = (idx) => {
  const Elements = document.querySelectorAll(".option");
  Elements.forEach((el) => {
    index = el.dataset.idx;
    idx == index
      ? el.classList.add("selected")
      : el.classList.remove("selected");
  });
};

let validateAnswer = () => {
  if (qIndex < QnA.length){
  const selectedElement = document.querySelector(".selected");
  const correctElement = document.querySelector(
    `.option[data-idx='${QnA[qIndex].correctIdx}']`
  );
  if (!selectedElement) {
    return;
  }

  let selectedIdx = document.querySelector(".selected").dataset.idx;
  userAnswers.push({ q: qIndex, a: selectedIdx, ca: QnA[qIndex].correctIdx });
  const correctIdx = QnA[qIndex].correctIdx;

  if (QbeenAnswered == false) {
    nextBtn.classList.remove("hide");
    if (selectedIdx == correctIdx) {
      selectedElement.classList.add("correct");
      validate.classList.add("done");
    } else {
      selectedElement.classList.add("false");
      correctElement.classList.add("correct");
      validate.classList.add("done");
    }
    QbeenAnswered = true;

    qIndex++;
  }
  if (qIndex == QnA.length) {
    endQuizBtn.classList.remove("hide");
    nextBtn.classList.add("hide");
    quizEnded = true;
  }
  };

}
let nextQuestion = () => {
  startQuiz();
  if (QbeenAnswered == true) {
    validate.classList.remove("done");
    QbeenAnswered = false;
  }
};

let displayAnswers = () => {
  results.classList.remove("hide");
  timer.classList.add("hide");
  toSlow.classList.add("hide");
  
  const hmimed = userAnswers
    .map((el, idx) => {
      let ua = el.a
      let cra = el.ca
      return `<ul class='answers-uls'><h3>Q${el.q}:${
        QnA[el.q].question
      }</h3><li>your answer was number ${ua}: ${QnA[el.q].answers[ua]}</li>
            <li>correct answer was number ${cra + 1}: ${QnA[el.q].answers[cra]}</li>
      </ul>`;
    })
    .join("");
  
  resultsList.innerHTML = hmimed;
  
};

let timerun = () =>{
  const initialTime = 30;
   time = initialTime;

  const timerInterval = setInterval(() => {
    if (time <= 0) {
      clearInterval(timerInterval);
      quiz.classList.add("hide");
      timer.classList.add("hide");
      toSlow.classList.remove("hide");
    } else {
      time--;
      timer.innerText = `Time left: ${time}s`;
      if (quizEnded == true) {
        clearInterval(timerInterval);
      }
    }
  }, 1000);
};

let calculateScore = () => {
  const correctAnswers = userAnswers.filter(
    (el) => el.a == el.ca
  ).length;
  const totalQuestions = QnA.length;
  score = (correctAnswers / totalQuestions) * 100;
  console.log(`Your score is: ${score}%`);
};


let retry = () =>{
  userAnswers = [];
  index = 0;
  qIndex = 0;
  QbeenAnswered = false;
  AbeenValidated = false;
  quizEnded = false;
  time = 30;
  score= 0;
  quiz.classList.add("hide");
  header.classList.remove('hide');
  startBtnSection.classList.remove("hide");
  toSlow.classList.add("hide");
  results.classList.add("hide");
}

let endQuiz = () =>{
  quiz.classList.add("hide");
  results.classList.remove("hide");
  displayAnswers();
  displayScores();
  calculateScore();
  document.querySelector('#score').innerHTML = `Your score is: ${score}%`;
}

let saveUserData = (userName) => {
  
  const date = Date.now()
  const data = {
    name: userName,
    score: score
  };
  localStorage.setItem( JSON.stringify(date) ,JSON.stringify(data));
  console.log(date)
};

let displayScores = () => {
  const scores = Object.keys(localStorage)
    .map((key) => JSON.parse(localStorage.getItem(key)))
    .sort((a, b) => b.score - a.score);

  const scoresList = scores
    .map((el) => `<li>${el.name}: ${el.score}%</li>`)
    .join("");
  document.querySelector('#scores').classList.remove('hide');
  document.querySelector("#scores").innerHTML = `<ul>${scoresList}</ul>`;
};

