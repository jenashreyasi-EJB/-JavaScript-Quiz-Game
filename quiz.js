
const quizQuestions = [
    {
        question: "What is the full form of HTML?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used to style web pages?",
        answer: "css"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answer: "//"
    },
    {
        question: "Which method converts a string to lowercase?",
        answer: "tolowercase"
    },
    {
        question: "Which loop is used to execute code a fixed number of times?",
        answer: "for"
    }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        let normalizedAnswer = userAnswer.toLowerCase().trim();

        if (normalizedAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct Answer! Well done.");
        } else {
            alert("Wrong Answer! The correct answer is: "
                + quizQuestions[i].answer);
        }
    }

    alert("Quiz Completed!\nYour Final Score: "
        + score + " / " + quizQuestions.length);
}

runQuiz();
