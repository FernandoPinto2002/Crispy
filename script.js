const questions = [
  {
    question: "¿Cuál es el tema principal de Ven, Sígueme esta semana?",
    answers: [
      "La creación del mundo",
      "Jehová levantó un libertador",
      "El nacimiento de Moisés",
      "La construcción del templo"
    ],
    correct: 1
  },
  {
    question: "¿Qué libro estamos estudiando esta semana?",
    answers: ["Génesis", "Éxodo", "Jueces", "Salmos"],
    correct: 2
  },
  {
    question: "¿Qué ciclo se repite mucho en el libro de Jueces?",
    answers: [
      "El pueblo siempre obedecía perfectamente",
      "El pueblo se alejaba, sufría, clamaba al Señor, y Él los ayudaba",
      "El pueblo nunca necesitó ayuda",
      "El pueblo vivía sin desafíos"
    ],
    correct: 1
  },
  {
    question: "Según Jueces, ¿qué pasaba cuando Israel se olvidaba del Señor?",
    answers: [
      "Se acercaban más al templo",
      "Perdían protección espiritual",
      "Nunca tenían problemas",
      "Se volvían más fuertes automáticamente"
    ],
    correct: 1
  },
  {
    question: "¿Qué significa “olvidarse del Señor” en una familia hoy?",
    answers: [
      "Nunca ir a la tienda",
      "Dejar de orar, no escuchar y vivir distraídos espiritualmente",
      "Comer tarde",
      "Dormir mucho"
    ],
    correct: 1
  },
  {
    question: "¿Qué hizo el Señor cuando Su pueblo clamó por ayuda?",
    answers: [
      "Los ignoró",
      "Les quitó toda esperanza",
      "Levantó libertadores para ayudarlos",
      "Les dijo que no podían cambiar"
    ],
    correct: 2
  },
  {
    question: "¿Quién fue llamado por el Señor aunque se sentía débil o insuficiente?",
    answers: ["Gedeón", "Faraón", "Caín", "Esaú"],
    correct: 0
  },
  {
    question: "¿Qué nos enseña la historia de Gedeón?",
    answers: [
      "Que solo los perfectos pueden servir",
      "Que el Señor puede usar personas comunes para hacer cosas importantes",
      "Que no debemos intentar cambiar",
      "Que la fuerza física es lo único importante"
    ],
    correct: 1
  },
  {
    question: "¿Qué frase podría ayudarnos cuando hay tensión en casa?",
    answers: [
      "No me importa",
      "Tú siempre haces lo mismo",
      "Empecemos otra vez",
      "No voy a hablar contigo nunca"
    ],
    correct: 2
  },
  {
    question: "¿Cuál de estos es un ciclo bueno para una familia?",
    answers: [
      "Criticar todos los días",
      "Orar juntos y pedir perdón rápido",
      "Ignorarse",
      "Pelear por cosas pequeñas"
    ],
    correct: 1
  },
  {
    question: "¿Cuál de estos puede ser un mal ciclo familiar?",
    answers: [
      "Agradecer",
      "Escuchar",
      "Servir",
      "Responder con enojo"
    ],
    correct: 3
  },
  {
    question: "¿Qué nos enseña la historia de Sansón de forma general?",
    answers: [
      "Que la fuerza espiritual no importa",
      "Que nuestra verdadera fuerza viene de permanecer fieles al Señor",
      "Que no necesitamos convenios",
      "Que solo importa ser fuerte físicamente"
    ],
    correct: 1
  },
  {
    question: "¿Quién es nuestro verdadero Libertador?",
    answers: ["Sansón", "Gedeón", "Jesucristo", "Un rey terrenal"],
    correct: 2
  },
  {
    question: "¿Cuál sería un buen compromiso familiar para esta semana?",
    answers: [
      "Pelear menos, pero sin hacer nada concreto",
      "Orar juntos cada noche",
      "Ignorar los problemas",
      "No hablar de sentimientos"
    ],
    correct: 1
  },
  {
    question: "¿Cuál es la mejor aplicación de esta lección para nuestra familia?",
    answers: [
      "Solo aprender historia antigua",
      "Juzgar a Israel",
      "Reconocer nuestros ciclos y volver a Cristo",
      "Memorizar nombres difíciles solamente"
    ],
    correct: 2
  }
];

let currentQuestionIndex = 0;
let score = 0;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const endScreen = document.getElementById("end-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionNumber = document.getElementById("question-number");
const scoreText = document.getElementById("score");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");

const finalScore = document.getElementById("final-score");
const finalMessage = document.getElementById("final-message");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", goToNextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  currentQuestionIndex = 0;
  score = 0;

  showQuestion();
}

function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];

  questionNumber.textContent = `Pregunta ${currentQuestionIndex + 1} de ${questions.length}`;
  scoreText.textContent = `Puntos: ${score}`;
  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";
  feedback.textContent = "";
  nextBtn.classList.add("hidden");

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.classList.add("answer-btn");
    button.textContent = answer;

    button.addEventListener("click", () => selectAnswer(button, index));

    answersContainer.appendChild(button);
  });
}

function selectAnswer(selectedButton, selectedIndex) {
  const currentQuestion = questions[currentQuestionIndex];
  const allAnswerButtons = document.querySelectorAll(".answer-btn");

  allAnswerButtons.forEach((button) => {
    button.disabled = true;
  });

  if (selectedIndex === currentQuestion.correct) {
    selectedButton.classList.add("correct");
    feedback.textContent = "¡Correcto!";
    score += 100;
  } else {
    selectedButton.classList.add("wrong");
    feedback.textContent = "Casi. La respuesta correcta está marcada.";

    allAnswerButtons[currentQuestion.correct].classList.add("correct");
  }

  scoreText.textContent = `Puntos: ${score}`;
  nextBtn.classList.remove("hidden");
}

function goToNextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showEndScreen();
  }
}

function showEndScreen() {
  quizScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");

  finalScore.textContent = `Puntaje final: ${score} de ${questions.length * 100}`;

  if (score === questions.length * 100) {
    finalMessage.textContent = "¡Perfecto! Tu familia está lista para enseñar la noche de hogar.";
  } else if (score >= 1000) {
    finalMessage.textContent = "¡Muy bien! Aprendieron bastante sobre Jueces y cómo aplicarlo en familia.";
  } else if (score >= 600) {
    finalMessage.textContent = "Buen intento. Lo importante es conversar y aplicar la lección.";
  } else {
    finalMessage.textContent = "No pasa nada. Lo más importante es volver a Cristo y aprender juntos.";
  }
}

function restartQuiz() {
  endScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");

  currentQuestionIndex = 0;
  score = 0;
}