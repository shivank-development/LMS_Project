import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { Plus, Users, LayoutList, ChevronRight, Loader2 } from 'lucide-react';

const CourseManagement: React.FC = () => {
    const { courseId } = useParams();
    const [course, setCourse] = useState<any>(null);
    const [chapters, setChapters] = useState<any[]>([]);
    const [studentId, setStudentId] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCourse();
    }, [courseId]);

    const fetchCourse = async () => {
        try {
            const res = await api.get(`/courses/${courseId}/`);
            setCourse(res.data);
            setChapters(res.data.chapters);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const assignStudent = async () => {
        try {
            await api.post(`/courses/${courseId}/assign/`, { student_id: studentId });
            alert("Successfully assigned!");
            setStudentId('');
        } catch (err) {
            alert("Failed to assign student.");
        }
    };

    if (loading) return <div className="p-20 text-center"><Loader2 className="animate-spin mx-auto" /></div>;

    return (
        <div className="space-y-10">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                        {course.title}
                    </h1>
                    <p className="text-slate-400 mt-2">Manage curriculum and student enrollment</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <LayoutList size={20} className="text-indigo-400" />
                            Chapters
                        </h3>
                        <button className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                            <Plus size={16} /> Add Chapter
                        </button>
                    </div>

                    <div className="space-y-4">
                        {chapters.map((ch, idx) => (
                            <div key={ch.id} className="card glass flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center font-bold text-slate-500">
                                        {idx + 1}
                                    </div>
                                    <div>
                                        <p className="font-bold">{ch.title}</p>
                                        <p className="text-xs text-slate-400">Order: {ch.sequence_order}</p>
                                    </div>
                                </div>
                                <ChevronRight size={20} className="text-slate-600" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <Users size={20} className="text-purple-400" />
                        Assign Students
                    </h3>
                    <div className="card glass p-6 space-y-4">
                        <p className="text-sm text-slate-400">Enter user ID to assign this course</p>
                        <input
                            type="number"
                            placeholder="Student ID"
                            value={studentId}
                            onChange={e => setStudentId(e.target.value)}
                        />
                        <button
                            onClick={assignStudent}
                            className="w-full btn-primary"
                        >
                            Assign to Student
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseManagement;
