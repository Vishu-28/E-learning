import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, HelpCircle, ArrowLeft, ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const TopicLearn = () => {
    const { skillId, topicId } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showQuiz, setShowQuiz] = useState(false);
    const [currentModule, setCurrentModule] = useState(0);
    const [quizAnswers, setQuizAnswers] = useState({});
    const [quizSubmitted, setQuizSubmitted] = useState(false);
    const [score, setScore] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const config = {
                    headers: {
                        'user-id': localStorage.getItem('user-id')
                    }
                };
                const res = await axios.get(`https://ai-based-skill-learning.onrender.com/api/curriculum/topic/${skillId}/${topicId}`, config);
                setData(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [skillId, topicId]);

    const handleQuizSubmit = async () => {
        let correct = 0;
        data.quiz.questions.forEach((q, idx) => {
            const userAnswer = quizAnswers[idx]?.trim();
            const correctAnswer = q.correct_answer?.trim();

            // Match by exact text OR by index letter (A, B, C, D)
            if (userAnswer === correctAnswer) {
                correct++;
            } else {
                const optIndex = q.options.indexOf(userAnswer);
                const letter = String.fromCharCode(65 + optIndex);
                if (letter === correctAnswer) correct++;
            }
        });

        setScore(correct);
        setQuizSubmitted(true);

        try {
            const config = {
                headers: {
                    'user-id': localStorage.getItem('user-id')
                }
            };
            await axios.post('https://ai-based-skill-learning.onrender.com/api/user/quiz-submit', {
                skillId,
                topicId,
                score: correct
            }, config);
        } catch (err) {
            console.error('Failed to submit score', err);
        }
    };

    if (loading) return <div className="flex flex-col justify-center items-center h-screen gap-4">
        <Loader2 className="animate-spin text-indigo-500" size={48} />
        <p className="text-gray-400 font-medium">Generating your lesson content via AI...</p>
    </div>;

    if (!showQuiz) {
        const activeModule = data.learning_modules[currentModule];
        return (
            <div className="max-w-4xl mx-auto py-8">
                <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                    <ArrowLeft size={20} /> Back to Roadmap
                </button>

                <div className="mb-16">
                    <h1 className="text-5xl font-extrabold mb-6 gradient-text">{data.topic_title}</h1>
                    <div className="flex gap-3 h-2 mb-2">
                        {data.learning_modules.map((_, idx) => (
                            <div key={idx} className={`flex-1 rounded-full transition-all duration-700 shadow-[0_0_10px_rgba(99,102,241,0.3)] ${idx <= currentModule ? 'bg-indigo-500' : 'bg-white/5 border border-white/5'}`}></div>
                        ))}
                    </div>
                    <p className="text-right text-xs font-bold uppercase tracking-widest text-indigo-400">Step {currentModule + 1} of {data.learning_modules.length}</p>
                </div>

                <motion.div
                    key={currentModule}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-12 rounded-[2.5rem] mb-12 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-10 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl -z-10 animate-float"></div>
                    <h2 className="text-3xl font-extrabold mb-8 text-white flex items-center gap-4">
                        <span className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-sm">0{currentModule + 1}</span>
                        {activeModule.module_title}
                    </h2>
                    <div className="prose prose-invert max-w-none text-gray-300 text-lg leading-relaxed mb-10 whitespace-pre-line font-medium">
                        {activeModule.content}
                    </div>

                    {activeModule.examples && activeModule.examples.length > 0 && (
                        <div className="bg-white/5 p-8 rounded-3xl border border-white/10 mb-10 shadow-inner">
                            <h4 className="font-extrabold flex items-center gap-3 mb-6 text-xl text-indigo-400"><BookOpen size={24} /> Practical Examples</h4>
                            <ul className="space-y-4">
                                {activeModule.examples.map((ex, i) => <li key={i} className="text-gray-300 bg-white/5 p-4 rounded-xl border border-white/5 border-l-4 border-l-indigo-500">{ex}</li>)}
                            </ul>
                        </div>
                    )}

                    <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 p-10 rounded-[2rem] border border-indigo-500/20 shadow-2xl">
                        <h4 className="font-extrabold flex items-center gap-3 mb-4 text-xl text-indigo-300"><HelpCircle size={24} /> Interactive Exercise</h4>
                        <p className="text-gray-300 text-lg italic leading-relaxed">"{activeModule.exercise}"</p>
                    </div>
                </motion.div>

                <div className="flex justify-between items-center">
                    <button
                        disabled={currentModule === 0}
                        onClick={() => setCurrentModule(m => m - 1)}
                        className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 disabled:opacity-30 flex items-center gap-2"
                    >
                        <ArrowLeft size={18} /> Previous
                    </button>
                    {currentModule < data.learning_modules.length - 1 ? (
                        <button
                            onClick={() => setCurrentModule(m => m + 1)}
                            className="px-8 py-3 bg-indigo-600 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all"
                        >
                            Next Module <ArrowRight size={18} />
                        </button>
                    ) : (
                        <button
                            onClick={() => setShowQuiz(true)}
                            className="px-10 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl font-bold flex items-center gap-2 hover:shadow-lg transition-all"
                        >
                            Take Topic Quiz <ArrowRight size={18} />
                        </button>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto py-12">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-2">Topic Quiz: {data.topic_title}</h2>
                <p className="text-gray-400">Score at least 7/10 to unlock the next topic!</p>
            </div>

            {!quizSubmitted ? (
                <div className="space-y-8">
                    {data.quiz.questions.map((q, qIdx) => (
                        <div key={qIdx} className="glass-morphism p-8 rounded-2xl border border-white/10">
                            <h3 className="text-xl font-bold mb-6 flex gap-4">
                                <span className="text-indigo-400">Q{qIdx + 1}.</span>
                                {q.question}
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {q.options.map((opt, oIdx) => (
                                    <button
                                        key={oIdx}
                                        onClick={() => setQuizAnswers({ ...quizAnswers, [qIdx]: opt })}
                                        className={`p-4 rounded-xl border text-left transition-all ${quizAnswers[qIdx] === opt ? 'bg-indigo-500/20 border-indigo-500' : 'bg-white/5 border-white/5 hover:border-white/20'}`}
                                    >
                                        <span className="font-bold mr-2">{String.fromCharCode(65 + oIdx)}.</span> {opt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                    <button
                        onClick={handleQuizSubmit}
                        className="w-full btn-primary py-5 text-xl font-bold rounded-2xl shadow-xl shadow-indigo-600/30"
                    >
                        Submit Quiz
                    </button>
                </div>
            ) : (
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center glass-morphism p-12 rounded-3xl border-2 border-indigo-500/30"
                >
                    <div className="w-24 h-24 rounded-full bg-indigo-500/20 flex items-center justify-center mx-auto mb-8">
                        {score >= 7 ? <CheckCircle size={48} className="text-green-400" /> : <AlertCircle size={48} className="text-yellow-400" />}
                    </div>
                    <h3 className="text-4xl font-extrabold mb-2">Your Score: {score}/10</h3>
                    <p className="text-xl text-gray-400 mb-8">
                        {score >= 7 ? "Outstanding! You've mastered this topic and unlocked the next one." : "Almost there! Keep studying and try again to unlock the next topic."}
                    </p>
                    <div className="flex gap-4 justify-center">
                        <button onClick={() => navigate(`/roadmap/${skillId}`)} className="px-8 py-3 bg-white text-dark font-bold rounded-xl">Back to Roadmap</button>
                        {score < 7 && <button onClick={() => window.location.reload()} className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl">Try Again</button>}
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default TopicLearn;
