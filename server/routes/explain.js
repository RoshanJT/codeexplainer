const express = require('express');
const router = express.Router();
const { invokeGemini } = require('../gemini');
const { generatePrompt } = require('../prompts');

router.post('/', async (req, res) => {
    try {
        const { code, language, skillLevel } = req.body;

        if (!code) {
            return res.status(400).json({ error: 'Code is required' });
        }

        const prompt = generatePrompt(code, language, skillLevel);

        // Call Gemini
        const completion = await invokeGemini(prompt);

        let jsonStr = completion.trim();

        // 1. Remove Markdown code blocks if present
        jsonStr = jsonStr.replace(/^[^{]*```json\s*/im, '').replace(/```[^}]*$/im, '').trim();

        // 2. Find the bounds of the JSON object
        const firstBrace = jsonStr.indexOf('{');
        const lastBrace = jsonStr.lastIndexOf('}');

        if (firstBrace !== -1 && lastBrace !== -1) {
            jsonStr = jsonStr.substring(firstBrace, lastBrace + 1);
        }

        let result;
        try {
            result = JSON.parse(jsonStr);
        } catch (e) {
            console.error("Standard JSON parse failed. Attempting repair...");
            try {
                // Fix unescaped quotes within string values
                const repaired = jsonStr.replace(/(": ")(.*?)("[,}\n])/g, (match, p1, p2, p3) => {
                    return p1 + p2.replace(/"/g, '\\"') + p3;
                });
                result = JSON.parse(repaired);
            } catch (repairError) {
                return res.status(500).json({
                    error: 'AI formatting error',
                    details: 'The model produced invalid JSON. Try again with shorter code or a different skill level.',
                    raw: completion.substring(0, 1000)
                });
            }
        }

        result.skillLevel = skillLevel;
        res.json(result);

    } catch (error) {
        console.error("Route Error:", error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;
