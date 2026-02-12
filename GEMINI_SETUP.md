# Google Gemini Setup Guide

Follow these steps to get a free API key for the Code Explainer.

## 1. Get API Key
1. Go to [Google AI Studio](https://aistudio.google.com/).
2. Click **"Get API key"** in the top-left corner.
3. Click **"Create API key"**.
4. You can create a key in a new project.
5. Copy the generated API string.

## 2. Configure Project
Open the `server/.env` file in this project and paste your key:

```env
GEMINI_API_KEY=AIzaSy...
PORT=3000
```

## 3. Run
Restart the server:
```bash
node index.js
```
