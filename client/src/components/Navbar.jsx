import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Layout, LogOut } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const isAuthenticated = !!localStorage.getItem('user-id');

    const handleLogout = () => {
        localStorage.removeItem('user-id');
        localStorage.removeItem('token');
        navigate('/login');
        window.location.reload(); // Refresh to update navbar state
    };

    return (
        <nav className="py-4 glass-card sticky top-6 z-50 mx-4 rounded-2xl mb-8">
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link to="/" className="text-2xl font-extrabold flex items-center gap-3">
                    <BookOpen className="text-indigo-400 drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                    <span className="gradient-text">AI Curriculum</span>
                </Link>

                <div className="flex gap-6 items-center text-gray-300">
                    {isAuthenticated ? (
                        <>
                            <Link to="/dashboard" className="hover:text-white flex items-center gap-1 transition-colors font-medium">
                                <Layout size={18} />
                                Dashboard
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="px-5 py-2 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all flex items-center gap-2 font-bold text-sm"
                            >
                                <LogOut size={16} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="px-5 py-2 rounded-xl border border-indigo-500/50 hover:bg-indigo-500/10 transition-all font-bold text-sm">
                                Login
                            </Link>
                            <Link to="/register" className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-all font-bold text-sm shadow-lg shadow-indigo-600/20">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
