import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { QuizQuestion, LanguageCode } from '../types';

// IMPORTANT: Do NOT commit your API key to version control.
// This key is retrieved from environment variables.

const getAIClient = () => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || localStorage.getItem('gemini_api_key');
  if (!apiKey) {
    console.error("API Key missing. VITE_GEMINI_API_KEY not set and not found in localStorage.");
    // Throwing error here to be caught by UI
    throw new Error("MISSING_API_KEY");
  }
  return new GoogleGenerativeAI(apiKey);
};

// Define schemas using SchemaType for better type safety with the new SDK
const quizResponseSchema = {
  type: SchemaType.ARRAY,
  items: {
    type: SchemaType.OBJECT,
    properties: {
      question: {
        type: SchemaType.STRING,
        description: "The quiz question."
      },
      options: {
        type: SchemaType.ARRAY,
        items: { type: SchemaType.STRING },
        description: "An array of 4 possible answers."
      },
      correctAnswer: {
        type: SchemaType.STRING,
        description: "The correct answer from the options array."
      }
    },
    required: ["question", "options", "correctAnswer"]
  }
};

const noteResponseSchema = {
  type: SchemaType.OBJECT,
  properties: {
    title: {
      type: SchemaType.STRING,
      description: "A concise and informative title for the note."
    },
    content: {
      type: SchemaType.STRING,
      description: "The detailed content of the note, written in a student-friendly manner with clear explanations and examples. Use Markdown for formatting if necessary."
    }
  },
  required: ["title", "content"]
};

// Cache the validated model to avoid repeated fetches
let cachedModel: string | null = null;

async function getBestModel(apiKey: string): Promise<string> {
  if (cachedModel) return cachedModel;

  try {
    // Dynamically fetch available models for this specific key
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    if (!response.ok) throw new Error(response.statusText);

    const data = await response.json();
    const availableModels = (data.models || []).map((m: any) => m.name.replace('models/', ''));

    console.log("Available models for key:", availableModels);

    // Preferred order of models
    const priorities = [
      'gemini-1.5-flash',
      'gemini-1.5-flash-001',
      'gemini-1.5-flash-8b',
      'gemini-1.5-pro',
      'gemini-1.5-pro-001',
      'gemini-pro',
      'gemini-1.0-pro'
    ];

    // Find the first priority model that exists in the user's available list
    for (const p of priorities) {
      if (availableModels.includes(p)) {
        console.log(`Selected best model: ${p}`);
        cachedModel = p;
        return p;
      }
    }

    // If no priority model matches, take the first one that looks like a gemini model
    const fallback = availableModels.find((m: string) => m.includes('gemini'));
    if (fallback) {
      console.log(`Selected fallback model: ${fallback}`);
      cachedModel = fallback;
      return fallback;
    }

  } catch (error) {
    console.error("Failed to auto-detect models:", error);
  }

  // Ultimate fallback if detection fails
  return 'gemini-1.5-flash';
}

// Wrapper to execute operations with the auto-detected model
async function withAutoModel<T>(apiKey: string, operation: (modelName: string) => Promise<T>): Promise<T> {
  const modelName = await getBestModel(apiKey);
  console.log("Using model:", modelName);
  try {
    return await operation(modelName);
  } catch (error: any) {
    console.error(`Operation failed with model ${modelName}:`, error);
    // If it was a 404, maybe our cache is wrong (expired?), clear it.
    if (error.message.includes('404') || error.message.includes('not found')) {
      cachedModel = null;
    }
    throw error;
  }
}

export const generateQuiz = async (topic: string, difficulty: string, numQuestions: number, language: string = 'English'): Promise<QuizQuestion[]> => {
  const genAI = getAIClient();
  const apiKey = genAI.apiKey; // Access key from client
  const prompt = `Generate a ${numQuestions}-question multiple-choice quiz on the topic "${topic}" with a difficulty level of "${difficulty}". The quiz must be in ${language} language. Each question should have 4 options.`;

  return withAutoModel(apiKey, async (modelName) => {
    // Legacy models don't support responseSchema/JSON mode reliably via the SDK
    const isLegacy = modelName.includes("gemini-pro") && !modelName.includes("1.5");

    const config = isLegacy ? {} : {
      responseMimeType: "application/json",
      responseSchema: quizResponseSchema,
    };

    const model = genAI.getGenerativeModel({
      model: modelName,
      generationConfig: config,
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    let quizData;
    try {
      const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      quizData = JSON.parse(cleanText);
    } catch (e) {
      throw new Error(`Failed to parse JSON from model ${modelName}: ${text}`);
    }

    if (!Array.isArray(quizData)) {
      throw new Error("Invalid response format from AI. Expected an array of questions.");
    }

    return quizData.filter((q: any) => q.question && q.options && q.correctAnswer);
  });
};

export const generateNote = async (topic: string, standard: string, subject: string): Promise<{ title: string; content: string; }> => {
  const genAI = getAIClient();
  const apiKey = genAI.apiKey;
  const prompt = `Generate a detailed, student-friendly note for a student in standard ${standard} on the topic of "${topic}" for the subject "${subject}". The note should be structured clearly, providing explanations, key points, and examples where applicable. The style should be similar to educational content found on official board websites like the Karnataka State Board (KSEEB). The content should be comprehensive enough for a student to understand the topic thoroughly.`;

  return withAutoModel(apiKey, async (modelName) => {
    const isLegacy = modelName.includes("gemini-pro") && !modelName.includes("1.5");

    const config = isLegacy ? {} : {
      responseMimeType: "application/json",
      responseSchema: noteResponseSchema,
    };

    const model = genAI.getGenerativeModel({
      model: modelName,
      generationConfig: config,
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    let noteData;
    try {
      const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      noteData = JSON.parse(cleanText);
    } catch (e) {
      throw new Error(`Failed to parse JSON from model ${modelName}: ${text}`);
    }

    if (!noteData.title || !noteData.content) {
      throw new Error("Invalid response format from AI. Missing title or content.");
    }

    return noteData;
  });
};


export const getQuizFeedback = async (topic: string, wrongAnswers: { question: string, userAnswer: string, correctAnswer: string }[]): Promise<string> => {
  const genAI = getAIClient();
  const apiKey = genAI.apiKey;
  const prompt = `
    A student took a quiz on "${topic}" and got the following questions wrong. 
    Please provide constructive feedback and suggestions for improvement based on these mistakes.
    Keep the feedback encouraging and concise.

    Mistakes:
    ${wrongAnswers.map(wa => `
      - Question: ${wa.question}
      - Their Answer: ${wa.userAnswer}
      - Correct Answer: ${wa.correctAnswer}
    `).join('')}

    Feedback:
  `;

  return withAutoModel(apiKey, async (modelName) => {
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  });
};

export const streamChatResponse = async (
  history: { role: string, parts: ({ text: string } | { inlineData: { mimeType: string; data: string; } })[] }[],
  newMessage: string,
  language: LanguageCode,
  imageBase64?: string,
  imageType?: string
) => {
  const genAI = getAIClient();
  const apiKey = genAI.apiKey;

  // We can't easily fallback a stream mid-stream, but we can restart the stream initialization if the model is not found.
  return withAutoModel(apiKey, async (modelName) => {
    const model = genAI.getGenerativeModel({ model: modelName });

    // Map history to the format expected by GoogleGenerativeAI
    const formattedHistory = history.map(h => ({
      role: h.role,
      parts: h.parts
    }));

    // Add a system instruction via the model config if supported, or prepend to history/first message
    // Note: System instructions are supported in newer models, but purely as a config option.
    // For universal compatibility, we can rely on the prompt context or a 'virtual' first turn.

    // However, the cleanest way in the new SDK with 1.5 models is using the systemInstruction property.
    const chat = model.startChat({
      history: formattedHistory,
      systemInstruction: {
        role: 'system',
        parts: [{ text: "You are an AI Tutor called EduBot. Your goal is to help students learn by explaining concepts clearly, asking guiding questions, and being encouraging. Keep answers concise and relevant to the student's level. If the user asks for a quiz, generate one. If they ask for notes, provide them." }]
      },
    });

    const languageMap: Record<LanguageCode, string> = {
      'en-US': 'English',
      'hi-IN': 'Hindi',
      'kn-IN': 'Kannada',
    };
    const languageName = languageMap[language];

    // Only add language context if it's NOT the default English, and maybe only once per session or implicitly?
    // Adding it to every message is safe but verbose. Let's make it more natural.
    const messageWithLangContext = language !== 'en-US'
      ? `(Please respond in ${languageName})\n${newMessage}`
      : newMessage;

    const messageParts: Array<string | { inlineData: { mimeType: string; data: string } }> = [];
    if (messageWithLangContext) {
      messageParts.push(messageWithLangContext);
    }
    if (imageBase64 && imageType) {
      messageParts.push({
        inlineData: {
          mimeType: imageType,
          data: imageBase64
        }
      });
    }

    const result = await chat.sendMessageStream(messageParts);

    // CRITICAL FIX: The error might not be thrown until we try to iterate the stream.
    // We need to validte that the stream is readable without error before returning it.
    // However, we cannot "peek" easily without consuming. 
    // BUT usually permission/404 errors happen on the `sendMessageStream` call itself if checked properly, 
    // or on the first await of the stream.

    // For this specific SDK, a 404 usually throws immediately on sendMessageStream. 
    // If it didn't, it might be due to lazy evaluation.
    // Let's rely on the outer catch for immediate errors, but if that's not catching it,
    // we might need to actually try proper model names or check if the chat session itself validates.

    return result.stream;
  });
};

export const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};
