import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const StudentEve = () => {
    const navigate = useNavigate();
    const [interviewData, setInterviewData] = useState(null);

    useEffect(() => {
        const data = localStorage.getItem('interviewData');
        if (data) {
            setInterviewData(JSON.parse(data));
        } else {
            navigate('/dashboard');
        }
    }, [navigate]);

    if (!interviewData) return (
        <div className="flex h-screen items-center justify-center bg-gray-50 text-gray-900">
            Loading...
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 overflow-y-auto">
            {/* Header */}
            <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 shrink-0 shadow-sm sticky top-0 z-10">
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
                    <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">
                        AI
                    </div>
                    <span className="text-xl font-bold tracking-tight">InterviewAI</span>
                </div>
            </header>

            <main className="p-6 lg:p-8 max-w-4xl mx-auto space-y-8">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Interview Completed</h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Review the questions generated and your provided answers below.
                    </p>
                </div>

                <div className="space-y-6">
                    {interviewData.answers && interviewData.answers.map((item, index) => (
                        <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all hover:shadow-md">
                            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                                <h3 className="text-lg font-medium text-gray-900 flex items-start gap-2">
                                    <span className="font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">Q{index + 1}</span> 
                                    <span>{item.question}</span>
                                </h3>
                            </div>
                            <div className="p-6">
                                <div className="text-base text-gray-700 whitespace-pre-wrap flex flex-col gap-2">
                                    <span className="font-semibold text-gray-900 text-sm uppercase tracking-wider">Your Answer</span>
                                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 min-h-15">
                                        {item.answer ? item.answer : <span className="text-gray-400 italic">No answer provided</span>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-start">
                    <button 
                        onClick={() => navigate('/dashboard')}
                        className="inline-flex items-center gap-2 rounded-md bg-white border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-all cursor-pointer"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Dashboard
                    </button>
                </div>
            </main>
        </div>
    );
};

export default StudentEve;