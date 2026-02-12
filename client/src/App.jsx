import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SkillInput from './pages/SkillInput';
import Roadmap from './pages/Roadmap';
import TopicLearn from './pages/TopicLearn';
import Navbar from './components/Navbar';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-dark text-white font-sans selection:bg-indigo-500/30">
                <div className="mesh-gradient"></div>
                <Navbar />
                <main className="container mx-auto px-4 py-8">
                    <Routes>
                        <Route path="/" element={<Landing />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/setup" element={<SkillInput />} />
                        <Route path="/roadmap/:skillId" element={<Roadmap />} />
                        <Route path="/learn/:skillId/:topicId" element={<TopicLearn />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
