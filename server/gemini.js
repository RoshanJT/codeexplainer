const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function invokeGemini(prompt) {
    try {
        const model = genAI.getGenerativeModel({
            model: "gemma-3-27b-it"
        });

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return text;

    } catch (err) {
        console.error("Gemini error:", err);
        throw err;
    }
}

module.exports = { invokeGemini };
