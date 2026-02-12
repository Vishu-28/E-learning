import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronRight, Lock, CheckCircle2, PlayCircle, Clock, Star } from 'lucide-react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Roadmap = () => {
    const { skillId } = useParams();
    const navigate = useNavigate();
    const [roadmap, setRoadmap] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRoadmap = async () => {
            try {
                const config = {
                    headers: {
                        'user-id': localStorage.getItem('user-id')
                    }
                };
                const res = await axios.get(`https://ai-based-skill-learning.onrender.com/api/curriculum/roadmap/${skillId}`, config);
                const current = res.data; // The API now returns the specific roadmap directly
                setRoadmap(current);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchRoadmap();
    }, [skillId]);

    if (loading) return <div className="flex justify-center items-center h-96"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-indigo-500"></div></div>;
    if (!roadmap) return <div>Roadmap not found.</div>;

    return (
        <div className="max-w-5xl mx-auto py-12">
            <div className="mb-20 flex justify-between items-end">
                <div>
                    <h1 className="text-6xl font-extrabold mb-4 gradient-text drop-shadow-[0_4px_12px_rgba(99,102,241,0.3)]">{roadmap.skillName}</h1>
                    <div className="flex items-center gap-6 text-gray-400 font-medium">
                        <span className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
                            <Clock size={18} className="text-indigo-400" /> {roadmap.educationLevel}
                        </span>
                        <span className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                            <Star size={18} className="text-yellow-400 fill-yellow-400" /> AI Curriculum
                        </span>
                    </div>
                </div>
                <div className="text-right glass-card px-8 py-5 rounded-3xl border-indigo-500/20">
                    <div className="text-xs uppercase tracking-widest text-indigo-400 font-bold mb-1">Success Score</div>
                    <div className="text-4xl font-extrabold gradient-text">{roadmap.progressPercentage}%</div>
                </div>
            </div>

            <div className="space-y-16">
                {['beginner', 'intermediate', 'advanced'].map((level) => (
                    <div key={level}>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10"></div>
                            <h2 className="text-2xl font-bold uppercase tracking-widest text-gray-500">{level}</h2>
                            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {roadmap.levels[level].map((module, mIdx) => (
                                <div key={mIdx} className="space-y-4">
                                    <h3 className="font-bold text-indigo-300 text-lg flex items-center gap-2">
                                        <span className="w-8 h-8 rounded bg-indigo-500/20 flex items-center justify-center text-xs">M{mIdx + 1}</span>
                                        {module.module_title}
                                    </h3>
                                    {module.topics.map((topic, tIdx) => (
                                        <TopicItem
                                            key={topic.topic_id}
                                            topic={topic}
                                            onLearn={() => navigate(`/learn/${roadmap._id}/${topic.topic_id}`)}
                                        />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const TopicItem = ({ topic, onLearn }) => {
    const isLocked = topic.status === 'locked';
    const isCompleted = topic.status === 'completed';

    return (
        <div className={`p-6 rounded-3xl border transition-all flex items-center justify-between group
      ${isLocked ? 'bg-white/[0.02] border-white/5 opacity-50 grayscale' : 'glass-card hover:border-indigo-500/50'}
    `}>
            <div className="flex items-center gap-5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110
          ${isCompleted ? 'bg-green-500/20 text-green-400 border border-green-500/30' : isLocked ? 'bg-gray-800 text-gray-600 border border-white/5' : 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'}
        `}>
                    {isCompleted ? <CheckCircle2 size={28} /> : isLocked ? <Lock size={24} /> : <PlayCircle size={28} className="animate-pulse" />}
                </div>
                <div>
                    <h4 className={`text-xl font-bold ${isLocked ? 'text-gray-500' : 'text-white'}`}>{topic.title}</h4>
                    <p className="text-sm text-gray-500 mt-1 font-medium">{topic.short_description || 'Master logical fundamentals'}</p>
                </div>
            </div>

            {!isLocked && (
                <button
                    onClick={onLearn}
                    className={`px-8 py-3 rounded-xl font-extrabold transition-all transform active:scale-95
            ${isCompleted ? 'bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20' : 'btn-primary'}
          `}
                >
                    {isCompleted ? 'Review' : 'Master Step'}
                </button>
            )}
        </div>
    );
};

export default Roadmap;
