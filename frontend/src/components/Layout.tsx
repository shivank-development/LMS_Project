import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, BookOpen, User as UserIcon, Shield, LayoutDashboard } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex min-h-screen bg-[#0f172a]">
            {/* Sidebar */}
            {user && (
                <aside className="w-64 bg-[#1e293b] border-r border-white/10 p-6 flex flex-col">
                    <div className="flex items-center gap-3 mb-10 px-2">
                        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                            <BookOpen size={20} color="white" />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                            LMS Portal
                        </span>
                    </div>

                    <nav className="flex-1 space-y-2">
                        <Link to="/" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                            <LayoutDashboard size={20} className="text-indigo-400" />
                            <span>Dashboard</span>
                        </Link>

                        {user.role === 'ADMIN' && (
                            <Link to="/admin" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                                <Shield size={20} className="text-red-400" />
                                <span>Admin Panel</span>
                            </Link>
                        )}

                        {(user.role === 'MENTOR' || user.role === 'ADMIN') && (
                            <Link to="/courses/manage" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                                <BookOpen size={20} className="text-purple-400" />
                                <span>Manage Courses</span>
                            </Link>
                        )}

                        <Link to="/profile" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                            <UserIcon size={20} className="text-emerald-400" />
                            <span>Profile</span>
                        </Link>
                    </nav>

                    <button
                        onClick={handleLogout}
                        className="mt-auto flex items-center gap-3 p-3 rounded-lg hover:bg-red-500/10 text-red-400 transition-colors"
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </aside>
            )}

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                {user && (
                    <header className="h-16 border-b border-white/10 px-8 flex items-center justify-between glass sticky top-0 z-10">
                        <h2 className="text-lg font-medium">Welcome back, {user.username}</h2>
                        <div className="px-3 py-1 bg-indigo-500/20 text-indigo-400 text-xs font-bold rounded-full border border-indigo-500/30">
                            {user.role}
                        </div>
                    </header>
                )}
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
