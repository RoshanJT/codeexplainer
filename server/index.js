const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send('Gemini Code Explainer API is running');
});

// Import routes
const explainRoute = require('./routes/explain');
const chatRoute = require('./routes/chat');

app.use('/explain', explainRoute);
app.use('/chat', chatRoute);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
