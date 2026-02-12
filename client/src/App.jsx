import React, { useState } from 'react';
import InputSection from './components/InputSection';
import ResultsSection from './components/ResultsSection';
import ChatSection from './components/ChatSection';

function App() {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [lastSubmission, setLastSubmission] = useState(null);

    const handleExplain = async (formData) => {
        setLoading(true);
        setError(null);
        setResult(null);
        setLastSubmission(formData);

        try {
            const response = await fetch('http://localhost:3000/explain', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error('Failed to fetch explanation');
            }

            const data = await response.json();
            setResult(data);
        } catch (err) {
            console.error(err);
            setError('Something went wrong. Please check if the backend is running and Gemini API key is valid.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-4 md:p-8 font-sans transition-colors">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Header */}
                <header className="text-center py-8">
                    <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent mb-4">
                        CodeBuddy
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Demystify code with AI-powered, learner-centric explanations tailored to your skill level.
                    </p>
                </header>

                {/* Components */}
                <InputSection onSubmit={handleExplain} loading={loading} />

                {error && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 p-4 rounded-xl text-center shadow-lg">
                        {error}
                    </div>
                )}

                <ResultsSection result={result} />

                {result && lastSubmission && (
                    <ChatSection
                        originalCode={lastSubmission.code}
                        explanation={result.skill_level_explanation}
                        skillLevel={lastSubmission.skillLevel}
                    />
                )}

                {/* Footer */}
                <footer className="text-center pt-12 pb-6 text-slate-400 text-sm">
                    <p>Powered by Google Gemini</p>
                </footer>
            </div>
        </div>
    );
}

export default App;
