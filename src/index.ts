console.log("Hej från TypeScript!");

import readline from "node:readline";
import type { Interface } from "node:readline"; // Här importeras bara typer

const rl: Interface = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// rl.question("Vad heter du? ", (answer) => {
//   console.log("Hej " + answer);
//   rl.close();
// });

// Fråga användaren och returnera svaret som Promise<string>
function ask(rl: readline.Interface, prompt: string): Promise<string> {
  return new Promise((resolve) => rl.question(prompt + " ", resolve));
}

async function main() {
  const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  // const svar = await ask(r1, "vad heter du?");
  // console.log("Du skrev: " + svar);

  type Question = {
    text: string;
    correctAnswer: string;
  };

  const questions: Question[] = [
    {
      text: "Vad är Sveriges huvudstad?",
      correctAnswer: "Stockholm",
    },
    {
      text: "Vad är Norges huvudstad?",
      correctAnswer: "Oslo",
    },
    {
      text: "Vad är Frankrikes huvudstad?",
      correctAnswer: "Paris",
    },
    {
      text: "Vilket år var Vm i Sydafrika?",
      correctAnswer: "2010",
    },
  ];

  function checkAnswer(question: Question, userAnswer: string): boolean {
    if (
      userAnswer.trim().toLowerCase() === question.correctAnswer.toLowerCase()
    ) {
      console.log("Rätt svar!");
      return true;
    } else {
      console.log("Fel svar. Det rätta svaret är:", question.correctAnswer);
      return false;
    }
  }

  let score = 0;

  for (const question of questions) {
    const userAnswer = await ask(rl, question.text);
    const isCorrect = checkAnswer(question, userAnswer);
    if (isCorrect) {
      score++;
    }
  }

  console.log(`Du fick ${score} av ${questions.length} rätt!`);

  r1.close();
}

main();
