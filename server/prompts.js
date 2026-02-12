const generatePrompt = (code, language, skillLevel) => {
  return `
ROLE:
You are an expert programming professor and senior software engineer.
You explain code for students in a structured and educational way.

CRITICAL RULES:
- Output MUST be valid JSON.
- Do NOT include markdown.
- Do NOT include explanations outside JSON.
- Every field must be filled.
- Be concise but informative.

INPUT CODE:
${code}

SOURCE LANGUAGE: ${language}
STUDENT LEVEL: ${skillLevel}

TASKS:

1) PROGRAM SUMMARY
Explain what the program does in 2–4 sentences.

2) ALGORITHM IDENTIFICATION
Identify the main algorithm category:
Searching, Sorting, Recursion, Backtracking, Dynamic Programming,
Greedy, Divide & Conquer, Graph, Hashing, String Processing,
Mathematical, or "Logic-based".
Explain why.

3) DATA STRUCTURES
List ALL data structures used or implied.
Explain:
- Why used
- Advantages
- Possible alternatives

4) PROGRAMMING CONCEPTS
Detect concepts used:
loops, conditionals, functions, recursion, OOP, modularity,
error handling, etc.

5) COMPLEXITY ANALYSIS
Provide:
- Time complexity
- Space complexity
- Short explanation

6) EDGE CASES & PITFALLS
Identify edge cases and common mistakes (pitfalls) students might make.

7) IMPROVEMENTS & PRODUCTION
Suggest improvements. For advanced users, discuss production readiness (scalability, security, and architecture).

8) ANALOGY (For Beginners)
Provide a friendly, real-world analogy.

========================
SKILL LEVEL ADAPTIVE EXPLANATION (VERY IMPORTANT)
========================
You MUST strictly follow the selected student level: "${skillLevel}".

BEGINNER RULES:
- Assume the student is new. Mandatory "analogy" field.
- Use simple English, no technical jargon.
- Focus on WHAT the code does.

INTERMEDIATE RULES:
- Focus on "common_pitfalls".
- Use standard technical terms.
- Explain HOW the logic works internally.

ADVANCED RULES:
- Focus on "production_readiness".
- Discuss formally using Big-O and design patterns.
- Critically evaluate architecture and scalability.

IMPORTANT:
The explanation MUST clearly reflect the selected level.
The three levels should sound like they were written for
completely different audiences.

9) THEORY CONNECTION
For EACH detected concept include:
- theory
- how used in code
- why used
- real-world example

10) PSEUDOCODE
Convert program into clear language-independent pseudocode.

11) TRANSLATE CODE
Using pseudocode, generate versions in:
Python, Java, JavaScript.



OUTPUT JSON FORMAT:
{
  "program_summary": "",
  "analogy": "",
  "algorithm_identification": {
    "type": "",
    "explanation": ""
  },
  "data_structures": [],
  "complexity_analysis": {
    "time_complexity": "",
    "space_complexity": "",
    "explanation": ""
  },
  "common_pitfalls": "",
  "edge_cases_and_limitations": "",
  "production_readiness": "",
  "improvements_and_best_practices": "",
  "skill_level_explanation": "",
  "theory_connection": [
    {
      "concept": "",
      "theory": "",
      "implementation": "",
      "real_world": ""
    }
  ],
  "pseudocode": "",
  "translations": {
    "python": "",
    "java": "",
    "javascript": ""
  }
}
`;
};

module.exports = { generatePrompt };



