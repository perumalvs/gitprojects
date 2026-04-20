const quiz = document.getElementById("git-quiz");
const result = document.getElementById("quiz-result");

const answers = {
  q1: "a",
  q2: "b",
  q3: "c"
};

quiz.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(quiz);
  let score = 0;

  Object.keys(answers).forEach((key) => {
    if (data.get(key) === answers[key]) {
      score += 1;
    }
  });

  if (score === 3) {
    result.textContent = "Perfect: 3/3. You are ready to start committing with confidence.";
    result.style.color = "var(--ok)";
    return;
  }

  result.textContent = `You scored ${score}/3. Review the command cards and try again.`;
  result.style.color = "var(--ink)";
});
