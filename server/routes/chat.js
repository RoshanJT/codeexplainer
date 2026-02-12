const express = require('express');
const router = express.Router();
const { invokeGemini } = require('../gemini');

router.post('/', async (req, res) => {
    try {
        const { code, explanation, question, skillLevel } = req.body;

        if (!question) {
            return res.status(400).json({ error: 'Question is required' });
        }

        const prompt = `
ROLE:
You are an expert programming professor. A student just received an explanation for a piece of code and has a follow-up question.

CONTEXT:
Code:
${code}

Previous ${skillLevel} Explanation:
${explanation}

STUDENT QUESTION:
${question}

TASK:
Answer the student's question concisely and accurately based on the code and previous explanation. 
Maintain the ${skillLevel} level tone.
Use Markdown for formatting.
        `;

        const answer = await invokeGemini(prompt);
        res.json({ answer });

    } catch (error) {
        console.error("Chat Route Error:", error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;
