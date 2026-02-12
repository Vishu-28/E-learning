import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Brain, Zap, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center pt-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center max-w-4xl"
            >
                <span className="px-4 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6 inline-block">
                    Next-Gen Adaptive Learning
                </span>
                <h1 className="text-6xl md:text-8xl font-extrabold mb-8 leading-[1.1] tracking-tight">
                    Master any skill with <br />
                    <span className="gradient-text drop-shadow-2xl">
                        AI-Powered Roadmaps
                    </span>
                </h1>
                <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
                    Generate personalized learning paths, dive deep with AI-generated modules, and track your progress with interactive quizzes.
                </p>

                <div className="flex gap-6 justify-center">
                    <button
                        onClick={() => navigate('/register')}
                        className="btn-primary text-xl px-10"
                    >
                        Get Started <ArrowRight size={22} />
                    </button>
                    <button className="btn-secondary text-xl px-10">
                        View Demo
                    </button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 w-full max-w-6xl">
                <FeatureCard
                    icon={<Brain className="text-indigo-400" />}
                    title="Personalized Curriculums"
                    desc="AI analyzes your level and goals to create a structured path from beginner to advanced."
                />
                <FeatureCard
                    icon={<Zap className="text-purple-400" />}
                    title="Adaptive Learning"
                    desc="Content and quizzes that adjust based on your performance, powered by Groq & Gemini."
                />
                <FeatureCard
                    icon={<Target className="text-pink-400" />}
                    title="Progress Tracking"
                    desc="Visualize your journey with streaks, XP, and badges as you master new modules."
                />
            </div>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="p-8 rounded-3xl glass-card group">
        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-indigo-500/10 transition-colors shadow-inner">
            <div className="group-hover:scale-110 transition-transform duration-500 animate-float">
                {icon}
            </div>
        </div>
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        <p className="text-gray-400 leading-relaxed font-medium">{desc}</p>
    </div>
);

export default Landing;
