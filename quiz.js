// ==========================================
// Lab Assignment 4: Prompt Quizzer Game
// ==========================================

// 1. Quiz questions array storing objects with question and answer
const quizQuestions = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "Which planet is known as the Red Planet?", answer: "Mars" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Who is the President of Russia?", answer: "Vladimir Putin" },
  { question: "Which language is used for web development?", answer: "javascript" }
];

// 2. Function to run the quiz
function runQuiz() {
  let score = 0; // Initialize score counter

  // 3. Loop through each question in the array
  for (let i = 0; i < quizQuestions.length; i++) {
    // Take user input via prompt()
    const userAnswer = prompt(quizQuestions[i].question);

    // 4. Normalize input (lowercase & trim) and check answer
    if (
      userAnswer !== null &&
      userAnswer.toLowerCase().trim() === quizQuestions[i].answer.toLowerCase().trim()
    ) {
      alert("Correct!");
      score++; // Increase score by 1
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // 5. Display final score at the end
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}`);
}

// Start the quiz game
runQuiz();
