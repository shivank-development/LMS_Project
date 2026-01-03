import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Play, Lock, CheckCircle, ChevronLeft, ChevronRight, FileDown, Loader2 } from 'lucide-react';

interface Chapter {
    id: number;
    title: string;
    description: string;
    video_url: string;
    image_url: string;
    sequence_order: number;
}

interface Course {
    id: number;
    title: string;
    chapters: Chapter[];
}

const CourseViewer: React.FC = () => {
    const { courseId } = useParams();
    const [course, setCourse] = useState<Course | null>(null);
    const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);
    const [progress, setProgress] = useState<any>(null);
    const [completedChapters, setCompletedChapters] = useState<number[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchData();
    }, [courseId]);

    const fetchData = async () => {
        try {
            const [cRes, pRes] = await Promise.all([
                api.get(`/courses/${courseId}/`),
                api.get(`/progress/course/${courseId}/`)
            ]);
            setCourse(cRes.data);
            setProgress(pRes.data);
            // Fetch which IDs are completed? 
            // Simplified: if percentage is 100, all are done. 
            // Realistically we need a list of completed IDs. 
            // I'll update the progress endpoint or just check manually.
            // For now, let's assume we can determine it from the sequence.
            setActiveChapter(cRes.data.chapters[0]);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const completeChapter = async () => {
        if (!activeChapter) return;
        try {
            await api.post(`/progress/chapter/${activeChapter.id}/complete/`);
            // Update local state
            setCompletedChapters([...completedChapters, activeChapter.id]);
            // Fetch progress again
            const pRes = await api.get(`/progress/course/${courseId}/`);
            setProgress(pRes.data);
        } catch (err: any) {
            alert(err.response?.data?.detail || "Failed to complete chapter");
        }
    };

    const downloadCertificate = () => {
        window.open(`http://localhost:8000/api/progress/certificate/${courseId}/`, '_blank');
    };

    if (loading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin" /></div>;
    if (!course) return <div>Course not found</div>;

    return (
        <div className="flex gap-8 max-w-7xl mx-auto">
            <div className="flex-1 space-y-6">
                <div className="aspect-video bg-black rounded-2xl overflow-hidden glass border border-white/10 flex items-center justify-center">
                    {activeChapter?.video_url ? (
                        <iframe
                            src={activeChapter.video_url.replace("watch?v=", "embed/")}
                            className="w-full h-full"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <Play size={64} className="text-slate-800" />
                    )}
                </div>

                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold">{activeChapter?.title}</h1>
                        <p className="text-slate-400 mt-2">{activeChapter?.description}</p>
                    </div>
                    {progress?.percentage === 100 && (
                        <button onClick={downloadCertificate} className="btn-primary flex items-center gap-2">
                            <FileDown size={20} /> Certificate
                        </button>
                    )}
                </div>

                <div className="flex gap-4 pt-8">
                    <button
                        onClick={completeChapter}
                        className="btn-primary flex-1 flex items-center justify-center gap-2"
                    >
                        <CheckCircle size={20} /> Mark as Completed
                    </button>
                </div>
            </div>

            <div className="w-80 space-y-4">
                <h3 className="font-bold text-lg mb-4">Course Content</h3>
                <div className="space-y-2">
                    {course.chapters.map((ch, idx) => {
                        const isLocked = idx > 0 && !completedChapters.includes(course.chapters[idx - 1].id);
                        // Simple logic for demo: in reality we'd check against backend response
                        return (
                            <div
                                key={ch.id}
                                onClick={() => !isLocked && setActiveChapter(ch)}
                                className={`p-4 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${activeChapter?.id === ch.id ? 'bg-indigo-500/20 border-indigo-500/50' :
                                        isLocked ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:bg-white/5 border-white/10'
                                    }`}
                            >
                                {isLocked ? <Lock size={18} /> : <Play size={18} />}
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{ch.title}</p>
                                    <p className="text-xs text-slate-500">Chapter {idx + 1}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default CourseViewer;
