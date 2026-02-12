import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import axios from 'axios';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('https://ai-based-skill-learning.onrender.com/api/auth/login', formData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user-id', res.data.user.id);
            navigate('/dashboard');
        } catch (err) {
            alert(err.response?.data?.msg || 'Login failed');
        }
    };

    return (
        <div className="flex items-center justify-center py-20">
            <div className="w-full max-w-md glass-card p-10 rounded-3xl">
                <h2 className="text-4xl font-extrabold mb-3 gradient-text">Welcome Back</h2>
                <p className="text-gray-400 mb-10 font-medium">Continue your learning path.</p>

                <form onSubmit={onSubmit} className="space-y-8">
                    <div>
                        <div className="relative">
                            <Mail className="absolute left-4 top-3 text-gray-500" size={18} />
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="input-field pl-12"
                                required
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>
                    <div>
                        <div className="relative">
                            <Lock className="absolute left-4 top-3 text-gray-500" size={18} />
                            <input
                                type="password"
                                placeholder="Password"
                                className="input-field pl-12"
                                required
                                value={formData.password}
                                onChange={e => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <button type="submit" className="w-full btn-primary py-3 font-bold flex items-center justify-center gap-2">
                        Login <ArrowRight size={18} />
                    </button>
                </form>

                <p className="text-center mt-8 text-gray-400">
                    Don't have an account? <Link to="/register" className="text-indigo-400 hover:underline">Sign Up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
