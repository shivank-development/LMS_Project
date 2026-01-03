import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Plus, Users, BookOpen, ChevronRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Course {
    id: number;
    title: string;
    description: string;
    chapter_count: number;
    created_at: string;
}

const MentorDashboard: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newCourse, setNewCourse] = useState({ title: '', description: '' });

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

    const createCourse = async () => {
        try {
            await api.post('/courses/', newCourse);
            setShowModal(false);
            fetchCourses();
        } catch (err) {
            alert("Failed to create course");
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">My Courses</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} /> New Course
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map(c => (
                    <div key={c.id} className="card glass group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400">
                                <BookOpen size={24} />
                            </div>
                            <span className="text-xs text-slate-500">{new Date(c.created_at).toLocaleDateString()}</span>
                        </div>
                        <h3 className="text-xl font-bold mb-2">{c.title}</h3>
                        <p className="text-slate-400 text-sm line-clamp-2 mb-6">{c.description}</p>

                        <div className="flex items-center justify-between pt-4 border-t border-white/10">
                            <div className="flex items-center gap-2 text-slate-400 text-sm">
                                <ChevronRight size={16} />
                                <span>{c.chapter_count} Chapters</span>
                            </div>
                            <Link
                                to={`/courses/${c.id}`}
                                className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold flex items-center gap-1"
                            >
                                Manage <ChevronRight size={16} />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {loading && <div className="text-center py-20 text-slate-400"><Loader2 className="animate-spin mx-auto mb-4" /> Loading courses...</div>}

            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="glass w-full max-w-lg p-8 space-y-6">
                        <h2 className="text-2xl font-bold">Create New Course</h2>
                        <div className="space-y-4">
                            <input
                                placeholder="Course Title"
                                className="h-12"
                                onChange={e => setNewCourse({ ...newCourse, title: e.target.value })}
                            />
                            <textarea
                                placeholder="Description"
                                className="w-full p-4 bg-[#1e293b] border border-white/10 rounded-lg text-white"
                                rows={4}
                                onChange={e => setNewCourse({ ...newCourse, description: e.target.value })}
                            ></textarea>
                        </div>
                        <div className="flex gap-4">
                            <button onClick={() => setShowModal(false)} className="flex-1 bg-white/5 hover:bg-white/10 text-white">Cancel</button>
                            <button onClick={createCourse} className="flex-1 btn-primary">Create Course</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MentorDashboard;
