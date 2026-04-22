import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        education: "",
        skills: "",
        experience: "",
        interviewType: "MNC"
    });
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const isLastQuestion = questions.length > 0 && currentIndex === questions.length - 1;
    const currentAnswer = answers[currentIndex]?.answer?.trim();
    const canSubmit = isLastQuestion && currentAnswer;

    const handleSubmit = () => {
        const currAnswer = answers[currentIndex]?.answer?.trim();

        if (!currAnswer) {
            setError("Answer is required!");
            return;
        }

        setError("");

        const dataToSave = {
            questions,
            answers
        };

        localStorage.setItem("interviewData", JSON.stringify(dataToSave));

        // Updated to match the new route
        navigate("/student"); 
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const generatePrompt = async (e) => {
        e.preventDefault();

        const { name, education, skills, experience, interviewType } = formData;

        const promptText = `Generate 10 interview questions for this following candidate:
name: ${name}
Education: ${education}
Skills: ${skills}
Experience: ${experience}
Target Company Type: ${interviewType}

Questions should be designed according to the candidate's experience level, skills and target company and only give me the numeric list of 10 questions.
`

        try {
            setLoading(true);

            const response = await axios.post('https://api.groq.com/openai/v1/chat/completions', {
                model: "llama-3.3-70b-versatile",
                messages: [{
                    "role": "system",
                    "content": "ABC TEST"
                }, {
                    "role": "user",
                    "content": promptText
                }],
                temperature: 0.7,
                max_tokens: 800,
                top_p: 1,
                stream: false
            }, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${import.meta.env.API_KEY}`
                }
            });

            const text = response.data.choices[0].message.content;

            const questionsList = text
                .split("\n")
                .filter(q => q.trim() !== "");

            const formattedQuestions = questionsList.map(q => ({
                question: q,
                answer: ""
            }));

            setQuestions(formattedQuestions);
            setAnswers(formattedQuestions);
            setCurrentIndex(0);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        navigate('/login');
    }

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden text-gray-900">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex md:flex-col">
                <div className="h-16 flex items-center px-6 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">
                            AI
                        </div>
                        <span className="text-xl font-bold tracking-tight">InterviewAI</span>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 bg-blue-50 text-blue-700 rounded-lg font-medium transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        Dashboard
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Candidates
                    </a>
                    <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Interviews
                    </a>
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-3 py-2.5 w-full text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg font-medium transition-colors cursor-pointer border-none bg-transparent"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
                    <div className="flex items-center md:hidden">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">AI</div>
                        </div>
                    </div>

                    <h1 className="text-lg font-semibold border-none pb-0 hidden md:block text-gray-800">
                        Overview
                    </h1>

                    <div className="flex items-center gap-4">
                        <button className="text-gray-400 hover:text-gray-500 bg-transparent border-none cursor-pointer">
                            <span className="sr-only">Notifications</span>
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                            </svg>
                        </button>
                        <div className="h-8 w-8 rounded-full bg-gray-200 border-2 border-white shadow-sm overflow-hidden">
                            <img src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff" alt="User" className="h-full w-full object-cover" />
                        </div>
                    </div>
                </header>

                {/* Content Body */}
                <div className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <div className="max-w-4xl mx-auto space-y-8">

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 border-none pb-0">Interview Prompt Generator</h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Fill out the details below to generate specialized interview questions for a candidate.
                            </p>
                        </div>

                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="px-6 py-6 border-b border-gray-100 bg-gray-50/50">
                                <h3 className="text-base font-semibold leading-6 text-gray-900 border-none pb-0">
                                    Candidate Information
                                </h3>
                            </div>

                            <div className="p-6">
                                <form className="space-y-6" onSubmit={generatePrompt}>
                                    <div className="grid grid-cols-1 gap-y-6 gap-x-6 sm:grid-cols-2">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                            <div className="mt-1.5">
                                                <input
                                                    type="text"
                                                    name="name"
                                                    id="name"
                                                    placeholder='e.g. John Doe'
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    className="block w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 transition-all"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="education" className="block text-sm font-medium text-gray-700">Education</label>
                                            <div className="mt-1.5">
                                                <input
                                                    type="text"
                                                    name="education"
                                                    id="education"
                                                    placeholder='e.g. B.Tech Computer Science'
                                                    value={formData.education}
                                                    onChange={handleChange}
                                                    className="block w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 transition-all"
                                                />
                                            </div>
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label htmlFor="skills" className="block text-sm font-medium text-gray-700">Technical Skills</label>
                                            <div className="mt-1.5">
                                                <input
                                                    type="text"
                                                    name="skills"
                                                    id="skills"
                                                    placeholder='e.g. React, Node.js, Python, System Design'
                                                    value={formData.skills}
                                                    onChange={handleChange}
                                                    className="block w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 transition-all"
                                                />
                                            </div>
                                        </div>

                                        <div className="sm:col-span-1">
                                            <label htmlFor="experience" className="block text-sm font-medium text-gray-700">Years of Experience</label>
                                            <div className="mt-1.5">
                                                <input
                                                    type="text"
                                                    name="experience"
                                                    id="experience"
                                                    placeholder='e.g. 5 Years'
                                                    value={formData.experience}
                                                    onChange={handleChange}
                                                    className="block w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 transition-all"
                                                />
                                            </div>
                                        </div>

                                        <div className="sm:col-span-1">
                                            <label htmlFor="interviewType" className="block text-sm font-medium text-gray-700">Target Company Type</label>
                                            <div className="mt-1.5">
                                                <select
                                                    id="interviewType"
                                                    name="interviewType"
                                                    value={formData.interviewType}
                                                    onChange={handleChange}
                                                    className="block w-full rounded-md border-0 py-2.5 px-3.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 transition-all bg-white"
                                                >
                                                    <option value="MNC">Multinational (MNC)</option>
                                                    <option value="midCap">Mid-Cap / Enterprise</option>
                                                    <option value="startup">High-growth Startup</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-5 mt-5 border-t border-gray-100 flex items-center justify-end">
                                        <button
                                            type="submit"
                                            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all cursor-pointer"
                                            disabled={loading}
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                            </svg>
                                            {loading ? "Generating..." : "Generate Prompt"}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {questions.length > 0 && (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-8">
                                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                                    <h3 className="text-base font-semibold leading-6 text-gray-900 border-none pb-0">
                                        Question {currentIndex + 1} of {questions.length}
                                    </h3>
                                </div>
                                <div className="p-6">
                                    <div className="mb-6">
                                        <p className="text-lg font-medium text-gray-800">
                                            {questions[currentIndex].question}
                                        </p>
                                    </div>
                                    <textarea
                                        className="block w-full rounded-md border-0 py-3 px-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 transition-all"
                                        rows={6}
                                        placeholder="Type your answer here..."
                                        value={answers[currentIndex]?.answer || ""}
                                        onChange={(e) => {
                                            const updatedAnswers = [...answers];
                                            updatedAnswers[currentIndex].answer = e.target.value;
                                            setAnswers(updatedAnswers);
                                        }}
                                    />
                                    {error && (
                                        <p className="text-red-500 text-sm mt-2">{error}</p>
                                    )}
                                    <div className="mt-6 flex items-center justify-between">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const currAnswer = answers[currentIndex]?.answer.trim();
                                                if (!currAnswer) {
                                                    setError("Answer is required!");
                                                    return;
                                                }
                                                setError("");
                                                setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))
                                            }}
                                            disabled={currentIndex === questions.length - 1}
                                            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Next
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleSubmit}
                                            disabled={!canSubmit}
                                            className="inline-flex items-center gap-2 rounded-md bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-red-700 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Submit
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Dashboard