import { QuizQuestion } from '../types';

export const generateMockQuiz = (topic: string, numQuestions: number): QuizQuestion[] => {
    // Generic template questions that work for almost any topic
    // In a real app, you might have specific sets for Science, Math, etc.

    const mockQuestions: QuizQuestion[] = [
        {
            question: `What is a key concept in ${topic}?`,
            options: [
                "It is unrelated to the subject.",
                "It involves critical thinking.",
                "It is purely fictional.",
                "None of the above."
            ],
            correctAnswer: "It involves critical thinking."
        },
        {
            question: `Which of the following aligns best with ${topic}?`,
            options: [
                "Random guessing",
                "Systematic study and application",
                "Ignoring the evidence",
                "Avoiding the topic"
            ],
            correctAnswer: "Systematic study and application"
        },
        {
            question: `Why is learning about ${topic} important?`,
            options: [
                "It helps understand the world better.",
                "It creates confusion.",
                "It is a waste of time.",
                "It has no real-world application."
            ],
            correctAnswer: "It helps understand the world better."
        },
        {
            question: `In the context of ${topic}, what comes first?`,
            options: [
                "Conclusion",
                "Hypothesis or Basic Understanding",
                "Final Result",
                "Advanced Theory"
            ],
            correctAnswer: "Hypothesis or Basic Understanding"
        },
        {
            question: `Who usually studies ${topic}?`,
            options: [
                "Students and Professionals",
                "Nobody",
                "Only machines",
                "Aliens"
            ],
            correctAnswer: "Students and Professionals"
        }
    ];

    // Return requested number of questions (cycling if needed, though here we just slice/repeat)
    const result: QuizQuestion[] = [];
    for (let i = 0; i < numQuestions; i++) {
        const template = mockQuestions[i % mockQuestions.length];
        // Slight variation to ID or just return as is
        result.push(template);
    }

    return result;
};
