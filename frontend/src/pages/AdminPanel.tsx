import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { UserCheck, Trash2, Users, BookOpen, CheckCircle } from 'lucide-react';

interface User {
    id: number;
    username: string;
    email: string;
    role: string;
    is_approved: boolean;
}

const AdminPanel: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await api.get('/auth/users/');
            setUsers(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const approveMentor = async (id: number) => {
        try {
            await api.put(`/auth/users/${id}/approve/`);
            fetchUsers();
        } catch (err) {
            alert("Failed to approve mentor");
        }
    };

    const deleteUser = async (id: number) => {
        if (!confirm("Are you sure?")) return;
        try {
            await api.delete(`/auth/users/${id}/`);
            fetchUsers();
        } catch (err) {
            alert("Failed to delete user");
        }
    };

    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card glass flex items-center gap-4">
                    <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400">
                        <Users size={24} />
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm">Total Users</p>
                        <h3 className="text-2xl font-bold">{users.length}</h3>
                    </div>
                </div>
                <div className="card glass flex items-center gap-4">
                    <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400">
                        <BookOpen size={24} />
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm">Active Courses</p>
                        <h3 className="text-2xl font-bold">12</h3> {/* Mock for now */}
                    </div>
                </div>
                <div className="card glass flex items-center gap-4">
                    <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-400">
                        <CheckCircle size={24} />
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm">Completions</p>
                        <h3 className="text-2xl font-bold">45</h3> {/* Mock for now */}
                    </div>
                </div>
            </div>

            <div className="glass overflow-hidden border border-white/10 rounded-xl">
                <table className="w-full text-left">
                    <thead className="bg-white/5 border-b border-white/10">
                        <tr>
                            <th className="p-4 font-semibold">User</th>
                            <th className="p-4 font-semibold">Role</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {users.map(u => (
                            <tr key={u.id} className="hover:bg-white/5 transition-colors">
                                <td className="p-4">
                                    <div className="font-medium">{u.username}</div>
                                    <div className="text-xs text-slate-400">{u.email}</div>
                                </td>
                                <td className="p-4">
                                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${u.role === 'ADMIN' ? 'bg-red-500/20 text-red-400' :
                                            u.role === 'MENTOR' ? 'bg-purple-500/20 text-purple-400' :
                                                'bg-indigo-500/20 text-indigo-400'
                                        }`}>
                                        {u.role}
                                    </span>
                                </td>
                                <td className="p-4">
                                    {u.role === 'MENTOR' ? (
                                        u.is_approved ?
                                            <span className="text-emerald-400 text-sm flex items-center gap-1"><CheckCircle size={14} /> Approved</span> :
                                            <span className="text-amber-400 text-sm">Pending</span>
                                    ) : (
                                        <span className="text-slate-400 text-sm">Active</span>
                                    )}
                                </td>
                                <td className="p-4 text-right space-x-2">
                                    {u.role === 'MENTOR' && !u.is_approved && (
                                        <button
                                            onClick={() => approveMentor(u.id)}
                                            className="p-2 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-lg transition-all"
                                            title="Approve Mentor"
                                        >
                                            <UserCheck size={18} />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => deleteUser(u.id)}
                                        className="p-2 bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-all"
                                        title="Delete User"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {loading && <div className="p-8 text-center text-slate-400">Loading users...</div>}
            </div>
        </div>
    );
};

export default AdminPanel;
