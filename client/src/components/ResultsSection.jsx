import React, { useState } from 'react';

const SectionCard = ({ title, children, className = "" }) => (
    <div className={`bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-700 ${className}`}>
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">
            {title}
        </h3>
        {children}
    </div>
);

const CodeBlock = ({ code }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative group">
            <button
                onClick={handleCopy}
                className="absolute right-2 top-2 p-2 rounded-lg bg-slate-800/50 text-slate-300 opacity-0 group-hover:opacity-100 transition-all hover:bg-slate-700 hover:text-white border border-slate-700"
                title="Copy Code"
            >
                {copied ? (
                    <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                ) : (
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                )}
            </button>
            <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto font-mono text-sm shadow-inner">
                <code>{code}</code>
            </pre>
        </div>
    );
};

const ResultsSection = ({ result }) => {
    if (!result) return null;

    const skillLevel = result.skillLevel || 'Beginner';

    const handleExportMarkdown = () => {
        let md = `# CodeBuddy Explanation (${skillLevel} Level)\n\n`;
        md += `## Program Summary\n${result.program_summary}\n\n`;

        if (result.analogy) {
            md += `## Real-world Analogy\n${result.analogy}\n\n`;
        }

        md += `## AI Explanation\n${result.skill_level_explanation}\n\n`;

        if (result.algorithm_identification) {
            md += `## Algorithm: ${result.algorithm_identification.type}\n${result.algorithm_identification.explanation}\n\n`;
        }

        if (result.data_structures && result.data_structures.length > 0) {
            md += `## Data Structures\n`;
            result.data_structures.forEach(ds => {
                md += `- **${ds.name}**: ${ds.explanation}\n`;
            });
            md += `\n`;
        }

        if (result.complexity_analysis) {
            md += `## Complexity Analysis\n`;
            md += `- **Time**: ${result.complexity_analysis.time_complexity}\n`;
            md += `- **Space**: ${result.complexity_analysis.space_complexity}\n`;
            md += `${result.complexity_analysis.explanation}\n\n`;
        }

        if (result.common_pitfalls) {
            md += `## Common Pitfalls\n${result.common_pitfalls}\n\n`;
        }

        if (result.production_readiness) {
            md += `## Production Readiness\n${result.production_readiness}\n\n`;
        }

        if (result.edge_cases_and_limitations) {
            md += `## Edge Cases & Limitations\n${result.edge_cases_and_limitations}\n\n`;
        }

        if (result.improvements_and_best_practices) {
            md += `## Best Practices\n${result.improvements_and_best_practices}\n\n`;
        }

        md += `## Logic (Pseudocode)\n\`\`\`\n${result.pseudocode}\n\`\`\`\n\n`;

        if (result.translations) {
            md += `## Code Translations\n`;
            Object.entries(result.translations).forEach(([lang, code]) => {
                md += `### ${lang}\n\`\`\`${lang.toLowerCase()}\n${code}\n\`\`\`\n\n`;
            });
        }

        const blob = new Blob([md], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `code-explanation-${skillLevel.toLowerCase()}.md`;
        a.click();
        URL.revokeObjectURL(url);
    };

    // Helper to check if complexity has actual data
    const hasComplexity = result.complexity_analysis &&
        (result.complexity_analysis.time_complexity || result.complexity_analysis.space_complexity);

    // Section definitions
    const sections = {
        explanation: (
            <SectionCard key="explanation" title="AI Explanation">
                <p className="text-slate-700 dark:text-slate-200 font-semibold mb-4 border-l-4 border-indigo-500 pl-3">
                    {result.program_summary}
                </p>
                <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                    {result.skill_level_explanation}
                </div>
            </SectionCard>
        ),
        analogy: result.analogy && (
            <SectionCard key="analogy" title="Real-world Analogy" className="border-l-4 border-l-emerald-500 bg-emerald-50/30 dark:bg-emerald-900/10">
                <div className="flex gap-4">
                    <div className="text-3xl">💡</div>
                    <p className="text-slate-700 dark:text-slate-300 italic leading-relaxed">
                        {result.analogy}
                    </p>
                </div>
            </SectionCard>
        ),
        algorithmComplexity: (
            <div key="algo-comp" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SectionCard title="Algorithm & Structures">
                    <div className="space-y-4">
                        {result.algorithm_identification && (
                            <div>
                                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Type</span>
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{result.algorithm_identification.type || 'Standard Implementation'}</p>
                            </div>
                        )}
                        <div>
                            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Data Structures</span>
                            <div className="flex flex-wrap gap-2 mt-1">
                                {result.data_structures && result.data_structures.map((ds, idx) => (
                                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium">
                                        {ds.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </SectionCard>

                {hasComplexity && (
                    <SectionCard title="Complexity Analysis">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                                <span className="text-xs font-semibold text-slate-500 uppercase block mb-1">Time</span>
                                <code className="text-indigo-600 dark:text-indigo-400 font-bold">{result.complexity_analysis.time_complexity || 'N/A'}</code>
                            </div>
                            <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                                <span className="text-xs font-semibold text-slate-500 uppercase block mb-1">Space</span>
                                <code className="text-indigo-600 dark:text-indigo-400 font-bold">{result.complexity_analysis.space_complexity || 'N/A'}</code>
                            </div>
                            <p className="col-span-2 text-xs text-slate-500 dark:text-slate-400 italic mt-1">{result.complexity_analysis.explanation}</p>
                        </div>
                    </SectionCard>
                )}
            </div>
        ),
        theory: (
            <SectionCard key="theory" title="Theory Breakdown">
                <div className="space-y-8">
                    {result.theory_connection && result.theory_connection.map((item, idx) => (
                        <div key={idx} className="border-l-4 border-indigo-500/20 dark:border-indigo-500/40 pl-5 py-2 relative">
                            <div className="absolute -left-1 top-0 bottom-0 w-1 bg-indigo-500 rounded-full"></div>
                            <h4 className="font-bold text-xl text-indigo-600 dark:text-indigo-400 mb-2">{item.concept}</h4>

                            <div className="space-y-3">
                                {item.theory && (
                                    <div>
                                        <span className="text-[10px] font-black uppercase tracking-tighter text-slate-400 dark:text-slate-500">The Theory</span>
                                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.theory}</p>
                                    </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                                    {item.implementation && (
                                        <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-lg border border-slate-100 dark:border-slate-800/50">
                                            <span className="text-[10px] font-black uppercase tracking-tighter text-indigo-400">Implementation</span>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.implementation}</p>
                                        </div>
                                    )}
                                    {item.real_world && (
                                        <div className="bg-emerald-50 dark:bg-emerald-900/10 p-3 rounded-lg border border-emerald-100/50 dark:border-emerald-800/30">
                                            <span className="text-[10px] font-black uppercase tracking-tighter text-emerald-500">Real World Life</span>
                                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{item.real_world}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        ),
        pitfallsProduction: (result.common_pitfalls || result.production_readiness) && (
            <div key="pitfalls-prod" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {result.common_pitfalls && (
                    <SectionCard title="Common Pitfalls" className="border-t-4 border-t-orange-500">
                        <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                            {result.common_pitfalls}
                        </p>
                    </SectionCard>
                )}
                {result.production_readiness && (
                    <SectionCard title="Production Readiness" className="border-t-4 border-t-purple-500">
                        <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                            {result.production_readiness}
                        </p>
                    </SectionCard>
                )}
            </div>
        ),
        edgeCasesBestPractices: (result.edge_cases_and_limitations || result.improvements_and_best_practices) && (
            <div key="edge-best" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {result.edge_cases_and_limitations && (
                    <SectionCard title="Edge Cases & Limitations" className="border-t-4 border-t-amber-500">
                        <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                            {result.edge_cases_and_limitations}
                        </p>
                    </SectionCard>
                )}
                {result.improvements_and_best_practices && (
                    <SectionCard title="Best Practices" className="border-t-4 border-t-blue-500">
                        <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                            {result.improvements_and_best_practices}
                        </p>
                    </SectionCard>
                )}
            </div>
        ),
        optimized: result.similar_optimized_code && (
            <SectionCard key="optimized" title="Optimized Version" className="border-t-4 border-t-emerald-500">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 italic">
                    An optimized implementation of the same logic:
                </p>
                <CodeBlock code={result.similar_optimized_code} />
            </SectionCard>
        ),
        logicTranslations: (
            <div key="logic-trans" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SectionCard title="Logic (Pseudocode)">
                    <div className="max-h-60 overflow-y-auto">
                        <CodeBlock code={result.pseudocode || "Generating..."} />
                    </div>
                </SectionCard>
                <SectionCard title="Translations">
                    <div className="space-y-4">
                        {result.translations && Object.entries(result.translations).map(([lang, code]) => (
                            <div key={lang}>
                                <span className="text-xs font-bold text-slate-500 uppercase mb-1 block">{lang}</span>
                                <div className="max-h-32 overflow-y-auto rounded-lg border border-slate-100 dark:border-slate-700">
                                    <CodeBlock code={code} />
                                </div>
                            </div>
                        ))}
                    </div>
                </SectionCard>
            </div>
        )
    };

    // Define order based on skill level
    const orderMap = {
        Beginner: ['analogy', 'explanation', 'theory', 'logicTranslations', 'algorithmComplexity'],
        Intermediate: ['explanation', 'pitfallsProduction', 'theory', 'algorithmComplexity', 'logicTranslations'],
        Advanced: ['algorithmComplexity', 'pitfallsProduction', 'optimized', 'explanation', 'theory', 'logicTranslations']
    };

    const currentOrder = orderMap[skillLevel] || orderMap.Beginner;

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Toolbar */}
            <div className="flex justify-between items-center mb-4">
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-sm ${skillLevel === 'Beginner' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                        skillLevel === 'Intermediate' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' :
                            'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                    }`}>
                    {skillLevel} View
                </span>

                <button
                    onClick={handleExportMarkdown}
                    className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm"
                >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Export Markdown
                </button>
            </div>

            {currentOrder.map(key => sections[key])}
        </div>
    );
};

export default ResultsSection;
