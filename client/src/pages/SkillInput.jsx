import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, Clock, Book, Send, Loader2 } from 'lucide-react';
import axios from 'axios';

const SkillInput = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        skill_name: '',
        education_level: 'High School',
        goal: '',
        duration: '20 hours'
    });

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const config = {
                headers: {
                    'user-id': localStorage.getItem('user-id')
                }
            };
            const res = await axios.post('https://ai-based-skill-learning.onrender.com/api/curriculum/generate', formData, config);
            navigate(`/roadmap/${res.data._id}`);
        } catch (err) {
            console.error(err);
            alert('Failed to generate roadmap. Check console.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">Start Your Journey</h1>
                <p className="text-gray-400">Tell us what you want to learn and our AI will build a custom path for you.</p>
            </div>

            <form onSubmit={onSubmit} className="space-y-6 glass-morphism p-10 rounded-3xl">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">What do you want to learn?</label>
                    <div className="relative">
                        <Book className="absolute left-4 top-3.5 text-indigo-500" size={20} />
                        <input
                            type="text"
                            placeholder="e.g. React.js, Quantum Physics, Cooking"
                            className="input-field pl-12 py-3"
                            required
                            value={formData.skill_name}
                            onChange={e => setFormData({ ...formData, skill_name: e.target.value })}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Education Level</label>
                    <select
                        className="input-field py-3"
                        value={formData.education_level}
                        onChange={e => setFormData({ ...formData, education_level: e.target.value })}
                    >
                        <option>High School</option>
                        <option>Undergraduate</option>
                        <option>Graduate</option>
                        <option>Professional</option>
                    </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Specific Goal (Optional)</label>
                        <div className="relative">
                            <Target className="absolute left-4 top-3.5 text-indigo-500" size={20} />
                            <input
                                type="text"
                                placeholder="e.g. Build a SaaS"
                                className="input-field pl-12 py-3"
                                value={formData.goal}
                                onChange={e => setFormData({ ...formData, goal: e.target.value })}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Target Duration</label>
                        <div className="relative">
                            <Clock className="absolute left-4 top-3.5 text-indigo-500" size={20} />
                            <input
                                type="text"
                                placeholder="e.g. 4 weeks"
                                className="input-field pl-12 py-3"
                                value={formData.duration}
                                onChange={e => setFormData({ ...formData, duration: e.target.value })}
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary py-4 text-lg font-bold flex items-center justify-center gap-3 disabled:opacity-50"
                >
                    {loading ? (
                        <><Loader2 className="animate-spin" /> Generating Roadmap...</>
                    ) : (
                        <><Send size={20} /> Generate My Path</>
                    )}
                </button>
            </form>
        </div>
    );
};

export default SkillInput;
