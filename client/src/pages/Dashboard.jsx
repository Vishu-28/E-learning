import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Play, CheckCircle, Lock, Loader2 } from 'lucide-react';
import axios from 'axios';

const Dashboard = () => {
    const navigate = useNavigate();
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSkills = async () => {
            try {
                const config = {
                    headers: {
                        'user-id': localStorage.getItem('user-id')
                    }
                };
                const res = await axios.get('https://ai-based-skill-learning.onrender.com/api/user/dashboard', config);
                setSkills(res.data);
            } catch (err) {
                console.error('Failed to fetch dashboard data', err);
            } finally {
                setLoading(false);
            }
        };
        fetchSkills();
    }, []);

    if (loading) return <div className="flex justify-center items-center h-96"><Loader2 className="animate-spin text-indigo-500" size={40} /></div>;

    return (
        <div className="py-8">
            <div className="flex justify-between items-end mb-16">
                <div>
                    <h1 className="text-5xl font-extrabold mb-3 gradient-text">Learning Dashboard</h1>
                    <p className="text-gray-400 text-xl font-medium">Track your growth and master new skills.</p>
                </div>
                <button
                    onClick={() => navigate('/setup')}
                    className="btn-primary flex items-center gap-3"
                >
                    <PlusCircle size={24} />
                    New Skill
                </button>
            </div>

            {skills.length === 0 ? (
                <div className="text-center py-28 glass-card rounded-3xl border-dashed border-2 border-indigo-500/20">
                    <p className="text-gray-400 mb-8 text-2xl font-medium">No active roadmaps found.</p>
                    <button
                        onClick={() => navigate('/setup')}
                        className="btn-primary text-lg"
                    >
                        Create Your First Roadmap
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {skills.map(skill => (
                        <div key={skill._id} className="p-10 rounded-[2.5rem] glass-card">
                            <div className="flex justify-between items-start mb-10">
                                <div>
                                    <span className="text-indigo-400 font-bold uppercase tracking-widest text-xs mb-2 block">Active Path</span>
                                    <h2 className="text-4xl font-extrabold">{skill.skillName}</h2>
                                </div>
                                <span className="px-6 py-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 font-bold text-sm">
                                    {skill.educationLevel}
                                </span>
                            </div>

                            <div className="mb-10">
                                <div className="flex justify-between text-sm mb-3">
                                    <span className="text-gray-400 font-bold">Total Progress</span>
                                    <span className="text-white font-extrabold text-lg">{skill.progressPercentage || 0}%</span>
                                </div>
                                <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden p-1 border border-white/5">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-1000 shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                                        style={{ width: `${skill.progressPercentage || 0}%` }}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                                <div className="text-sm text-gray-500 font-medium">
                                    Updated: {new Date(skill.lastAccessed).toLocaleDateString()}
                                </div>
                                <button
                                    onClick={() => navigate(`/roadmap/${skill._id}`)}
                                    className="px-8 py-3 bg-white text-dark font-bold rounded-xl hover:bg-gray-200 transition-all flex items-center gap-3 shadow-xl"
                                >
                                    <Play size={20} fill="currentColor" />
                                    Resume Learning
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
