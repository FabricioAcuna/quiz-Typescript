"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Hej från TypeScript!");
const node_readline_1 = __importDefault(require("node:readline"));
const rl = node_readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
});
// rl.question("Vad heter du? ", (answer) => {
//   console.log("Hej " + answer);
//   rl.close();
// });
// Fråga användaren och returnera svaret som Promise<string>
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}
async function main() {
    const r1 = node_readline_1.default.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    const questions = [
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
    function checkAnswer(question, userAnswer) {
        if (userAnswer.trim().toLowerCase() === question.correctAnswer.toLowerCase()) {
            console.log("Rätt svar!");
            return true;
        }
        else {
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
