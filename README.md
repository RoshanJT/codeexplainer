# Learner-Centric Multilingual AI Code Explainer

An AI-powered web application that explains code snippets in simple, learner-friendly language using **Google Gemini**.

## Features
- **Multilingual Support**: Explanations in English, Hindi, Kannada, Malayalam, etc.
- **Adaptive Skill Levels**: Beginner, Intermediate, and Advanced explanations.
- **Concept Detection**: Automatically identifies loops, recursion, OOP, etc.
- **Pseudocode Generation**: Language-independent step-by-step logic.
- **Code Translation**: Converts code to Python, Java, and JavaScript.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS
- **Backend**: Node.js, Express
- **AI**: Google Gemini (Free Tier)

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- Google Gemini API Key

### 1. Clone & Install
```bash
# Clone the repo (if using git)
# or just navigate to the project folder

# Install Server Dependencies
cd server
npm install

# Install Client Dependencies
cd ../client
npm install
```

### 2. Configure Environment
Create a `.env` file in the `server` directory (copy from `.env.example`):
```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3000
```
> **Get a Key**: Visit [Google AI Studio](https://aistudio.google.com/) to get a free key.

### 3. Run the Application
You can now run both the backend and frontend with a **single command** from the root folder:

```bash
npm start
```

Open `http://localhost:5173` in your browser.

## Customization
- **Prompt Engineering**: modify `server/prompts.js` to tweak the AI persona.
- **Styling**: `client/tailwind.config.js` and components in `client/src/components`.
