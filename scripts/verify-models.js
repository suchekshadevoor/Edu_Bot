import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from 'fs';
import path from 'path';

// Manual env parsing to avoid external dependencies
const envPath = path.resolve(process.cwd(), '.env.local');
const envPath2 = path.resolve(process.cwd(), '.env');
let apiKey = null;

function findKeyInFile(filePath) {
    try {
        if (fs.existsSync(filePath)) {
            const content = fs.readFileSync(filePath, 'utf-8');
            // Look for standard Google API key pattern (AIza...)
            const match = content.match(/(AIza[0-9A-Za-z-_]{35})/);
            if (match) return match[1];
        }
    } catch (e) {
        return null;
    }
    return null;
}

apiKey = findKeyInFile(envPath) || findKeyInFile(envPath2);

if (!apiKey) {
    console.error("❌ No API key found in .env.local or .env (looked for 'AIza...' pattern).");
    console.log("If you are using the in-app modal, the key is only in your browser.");
    process.exit(1);
}

console.log(`Using API Key: ${apiKey.substring(0, 4)}...${apiKey.substring(apiKey.length - 4)}`);

const genAI = new GoogleGenerativeAI(apiKey);

const candidates = [
    "gemini-1.5-flash",
    "gemini-1.5-flash-001",
    "gemini-1.5-flash-8b",
    "gemini-1.5-pro",
    "gemini-pro",
    "gemini-1.0-pro"
];

async function checkModels() {
    console.log("Checking model availability...");
    let workingModel = null;

    for (const modelName of candidates) {
        process.stdout.write(`Testing ${modelName.padEnd(25)} ... `);
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Say hello");
            const response = await result.response;
            await response.text();
            console.log("✅ WORKING");
            if (!workingModel) workingModel = modelName;
        } catch (e) {
            console.log("❌ FAILED");
            // console.log(`   Error: ${e.message}`); // Optional: uncomment for verbose
        }
    }

    if (workingModel) {
        console.log(`\n🎉 SUCCESS! The model '${workingModel}' is working for your key.`);
    } else {
        console.log("\n⚠️  ALL MODELS FAILED. This usually means:");
        console.log("1. The API key is invalid.");
        console.log("2. The API key has not enabled the 'Generative Language API'.");
        console.log("3. You are in a blocked region (e.g. Europe/UK sometimes requires specific handling).");
    }
}

checkModels();
