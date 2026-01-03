import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { User, Mail, Lock, Loader2, GraduationCap } from 'lucide-react';

const Register: React.FC = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'STUDENT'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.post('/auth/register/', formData);
            navigate('/login');
        } catch (err: any) {
            console.error("Registration Error:", err);
            const data = err.response?.data;
            if (typeof data === 'object') {
                const messages = Object.entries(data).map(([key, value]) => {
                    return `${key}: ${Array.isArray(value) ? value.join(', ') : value}`;
                });
                setError(messages.join(' | ') || 'Registration failed.');
            } else {
                setError(err.response?.statusText || err.message || 'Registration failed.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0f172a] p-4">
            <div className="w-full max-w-md glass p-8 space-y-8">
                <div className="text-center">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                        Get Started
                    </h1>
                    <p className="text-slate-400 mt-2">Create your account to start learning</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg">
                            {error}
                        </div>
                    )}

                    <div className="relative">
                        <User className="absolute left-3 top-3 text-slate-500" size={20} />
                        <input
                            type="text"
                            placeholder="Username"
                            className="pl-10 h-12"
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            required
                        />
                    </div>

                    <div className="relative">
                        <Mail className="absolute left-3 top-3 text-slate-500" size={20} />
                        <input
                            type="email"
                            placeholder="Email address"
                            className="pl-10 h-12"
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-slate-500" size={20} />
                        <input
                            type="password"
                            placeholder="Password"
                            className="pl-10 h-12"
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    </div>

                    <div className="relative">
                        <GraduationCap className="absolute left-3 top-3 text-slate-500" size={20} />
                        <select
                            className="w-full pl-10 h-12 bg-[#1e293b] border border-white/10 rounded-lg text-white"
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        >
                            <option value="STUDENT">I am a Student</option>
                            <option value="MENTOR">I am a Mentor</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary h-12 flex items-center justify-center gap-2 mt-4"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : 'Create Account'}
                    </button>
                </form>

                <p className="text-center text-slate-400">
                    Already have an account?{' '}
                    <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
