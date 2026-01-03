import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { BookOpen, PlayCircle, CheckCircle2, Trophy, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface Course {
    id: number;
    title: string;
    description: string;
    mentor_name: string;
    chapter_count: number;
}

const StudentDashboard: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const res = await api.get('/courses/');
            setCourses(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">My Learning Journey</h1>
                <p className="text-slate-400">Continue where you left off</p>
            </div>

            {courses.length === 0 && !loading && (
                <div className="glass p-12 text-center space-y-4">
                    <BookOpen size={48} className="mx-auto text-slate-500 mb-4" />
                    <h2 className="text-xl font-bold">No courses assigned yet</h2>
                    <p className="text-slate-400">Please wait for your mentor to assign you to a course.</p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map(c => (
                    <div key={c.id} className="card glass overflow-hidden flex flex-col">
                        <div className="h-32 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center border-b border-white/10">
                            <PlayCircle size={48} className="text-indigo-400/50" />
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                            <h3 className="text-xl font-bold mb-2">{c.title}</h3>
                            <p className="text-sm text-slate-400 mb-1">Instructor: {c.mentor_name}</p>
                            <p className="text-xs text-indigo-400 font-bold mb-6">{c.chapter_count} Chapters</p>

                            <div className="mt-auto pt-6 border-t border-white/10 flex items-center justify-between">
                                <Link
                                    to={`/learning/${c.id}`}
                                    className="btn-primary py-2 px-4 text-sm"
                                >
                                    Continue Learning
                                </Link>
                                <Trophy size={20} className="text-slate-600" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {loading && <div className="text-center py-20 text-slate-400"><Loader2 className="animate-spin mx-auto mb-4" /> Loading journey...</div>}
        </div>
    );
};

export default StudentDashboard;
