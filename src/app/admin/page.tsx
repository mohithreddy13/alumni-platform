'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { useRouter } from 'next/navigation';
import {
    LayoutDashboard,
    Users,
    Calendar,
    Briefcase,
    BarChart,
    LogOut,
    Search,
    Trash2,
    Plus,
    X,
    MapPin,
    Clock,
    Check,
    AlertTriangle,
    Loader2,
    GraduationCap,
    TrendingUp,
    Building,
    Mail,
    Server,
    Shield,
    Database,
    Zap
} from 'lucide-react';

interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
    department?: string;
    graduationYear?: number;
    currentPosition?: string;
    company?: string;
    skills: string[];
    availableForMentorship: boolean;
    createdAt: string;
}

interface Event {
    _id: string;
    title: string;
    date: string;
    type: string;
    location: string;
    attendees: string[];
    maxCapacity: number;
}

interface Job {
    _id: string;
    title: string;
    company: string;
    type: string;
    deadline: string;
    postedBy: { name: string };
}

interface Stats {
    totalAlumni: number;
    totalStudents: number;
    totalEvents: number;
    totalJobs: number;
    activeMentors: number;
}

export default function AdminPage() {
    const router = useRouter();
    const [user, setUser] = useState<{ id: string; name: string; email: string; role: string } | null>(null);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [loading, setLoading] = useState(true);

    // Data states
    const [stats, setStats] = useState<Stats>({ totalAlumni: 0, totalStudents: 0, totalEvents: 0, totalJobs: 0, activeMentors: 0 });
    const [users, setUsers] = useState<User[]>([]);
    const [events, setEvents] = useState<Event[]>([]);
    const [jobs, setJobs] = useState<Job[]>([]);

    // Modal states
    const [showEventModal, setShowEventModal] = useState(false);
    const [showJobModal, setShowJobModal] = useState(false);
    const [eventForm, setEventForm] = useState({ title: '', description: '', date: '', location: '', type: 'webinar', maxCapacity: '100' });
    const [jobForm, setJobForm] = useState({ title: '', company: '', description: '', location: '', type: 'fulltime', skills: '', applicationLink: '', salary: '', deadline: '' });
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');

        if (!token || !userData) {
            router.push('/login');
            return;
        }

        const parsedUser = JSON.parse(userData);
        if (parsedUser.role !== 'admin') {
            router.push('/dashboard');
            return;
        }

        setUser(parsedUser);
        fetchAllData();
    }, [router]);

    const fetchAllData = async () => {
        try {
            const [alumniRes, eventsRes, jobsRes] = await Promise.all([
                fetch('/api/alumni'),
                fetch('/api/events'),
                fetch('/api/jobs')
            ]);

            const alumniData = alumniRes.ok ? await alumniRes.json() : { alumni: [] };
            const eventsData = eventsRes.ok ? await eventsRes.json() : { events: [] };
            const jobsData = jobsRes.ok ? await jobsRes.json() : { jobs: [] };

            setUsers(alumniData.alumni || []);
            setEvents(eventsData.events || []);
            setJobs(jobsData.jobs || []);

            const allUsers = alumniData.alumni || [];
            setStats({
                totalAlumni: allUsers.filter((u: User) => u.role === 'alumni').length,
                totalStudents: allUsers.filter((u: User) => u.role === 'student').length,
                totalEvents: (eventsData.events || []).length,
                totalJobs: (jobsData.jobs || []).length,
                activeMentors: allUsers.filter((u: User) => u.availableForMentorship).length
            });
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateEvent = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const res = await fetch('/api/events', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...eventForm,
                    maxCapacity: parseInt(eventForm.maxCapacity),
                    organizer: user?.id
                })
            });
            if (res.ok) {
                setMessage({ type: 'success', text: 'Event created successfully!' });
                setShowEventModal(false);
                setEventForm({ title: '', description: '', date: '', location: '', type: 'webinar', maxCapacity: '100' });
                fetchAllData();
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to create event' });
            console.error(error);
        } finally {
            setSaving(false);
        }
    };

    const handleCreateJob = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const res = await fetch('/api/jobs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...jobForm,
                    skills: jobForm.skills.split(',').map(s => s.trim()).filter(Boolean),
                    postedBy: user?.id
                })
            });
            if (res.ok) {
                setMessage({ type: 'success', text: 'Job posted successfully!' });
                setShowJobModal(false);
                setJobForm({ title: '', company: '', description: '', location: '', type: 'fulltime', skills: '', applicationLink: '', salary: '', deadline: '' });
                fetchAllData();
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to post job' });
            console.error(error);
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteEvent = async (id: string) => {
        if (!confirm('Are you sure you want to delete this event?')) return;
        try {
            const res = await fetch(`/api/events/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setMessage({ type: 'success', text: 'Event deleted!' });
                fetchAllData();
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleDeleteJob = async (id: string) => {
        if (!confirm('Are you sure you want to delete this job?')) return;
        try {
            const res = await fetch(`/api/jobs/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setMessage({ type: 'success', text: 'Job deleted!' });
                fetchAllData();
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleDeleteUser = async (id: string) => {
        if (!confirm('Are you sure you want to delete this user?')) return;
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`/api/alumni/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (res.ok) {
                setMessage({ type: 'success', text: 'User deleted successfully!' });
                fetchAllData();
            } else {
                const data = await res.json();
                console.error('Delete failed:', data);
                setMessage({ type: 'error', text: data.error || 'Failed to delete user' });
            }
        } catch (error) {
            console.error('Delete error:', error);
            setMessage({ type: 'error', text: 'An error occurred while deleting' });
        }
    };
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.push('/');
    };

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--text-primary)' }}>
                <div style={{ textAlign: 'center', color: 'white' }}>
                    <Loader2 className="animate-spin" size={48} style={{ margin: '0 auto 16px' }} />
                    <p style={{ opacity: 0.7 }}>Loading admin dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            {/* Sidebar */}
            <aside style={{
                position: 'fixed',
                left: 0,
                top: 0,
                bottom: 0,
                width: '280px',
                background: 'var(--text-primary)',
                padding: '32px 24px',
                display: 'flex',
                flexDirection: 'column',
                color: 'white',
                zIndex: 100
            }}>
                <Link href="/" style={{ marginBottom: '48px', display: 'block', textDecoration: 'none' }}>
                    <Logo dark />
                </Link>

                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
                    Admin Console
                </div>

                <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {[
                        { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
                        { id: 'users', icon: <Users size={20} />, label: 'Users' },
                        { id: 'events', icon: <Calendar size={20} />, label: 'Events' },
                        { id: 'jobs', icon: <Briefcase size={20} />, label: 'Jobs' },
                        { id: 'analytics', icon: <BarChart size={20} />, label: 'Analytics' }
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                width: '100%',
                                padding: '14px 16px',
                                border: 'none',
                                borderRadius: '12px',
                                background: activeTab === item.id ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                                color: activeTab === item.id ? 'white' : 'rgba(255,255,255,0.6)',
                                fontWeight: activeTab === item.id ? 600 : 500,
                                fontSize: '15px',
                                cursor: 'pointer',
                                textAlign: 'left',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            {item.icon}
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px', marginTop: 'auto' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', padding: '0 8px' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '12px',
                            background: 'var(--primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '16px',
                            fontWeight: 700,
                            color: 'white'
                        }}>
                            {user?.name?.[0]}
                        </div>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '14px', color: 'white' }}>{user?.name}</div>
                            <div style={{ fontSize: '12px', opacity: 0.5 }}>Administrator</div>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '12px',
                            background: 'transparent',
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: '14px',
                            cursor: 'pointer',
                            fontWeight: 500,
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <LogOut size={16} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ marginLeft: '280px', padding: '40px 48px', maxWidth: '1600px' }}>
                {/* Success/Error Message */}
                {message.text && (
                    <div className="animate-slideIn" style={{
                        position: 'fixed',
                        top: '32px',
                        right: '32px',
                        background: message.type === 'success' ? 'var(--success)' : 'var(--error)',
                        color: 'white',
                        padding: '16px 24px',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                        zIndex: 1000,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontWeight: 600
                    }}>
                        {message.type === 'success' ? <Check size={20} /> : <AlertTriangle size={20} />} {message.text}
                        <button onClick={() => setMessage({ type: '', text: '' })} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', marginLeft: '8px', opacity: 0.8 }}><X size={18} /></button>
                    </div>
                )}

                {/* Dashboard Tab */}
                {activeTab === 'dashboard' && (
                    <div className="animate-fadeIn">
                        <div style={{ marginBottom: '40px' }}>
                            <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px', letterSpacing: '-0.03em' }}>
                                Welcome back, {user?.name?.split(' ')[0]}! 👋
                            </h1>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>Here&apos;s what&apos;s happening on your alumni platform today.</p>
                        </div>

                        {/* Stats Cards */}
                        <div className="grid-4 animate-slideIn" style={{ marginBottom: '40px' }}>
                            {[
                                { label: 'Alumni', value: stats.totalAlumni, icon: <GraduationCap size={24} />, color: 'var(--primary)' },
                                { label: 'Students', value: stats.totalStudents, icon: <Users size={24} />, color: '#8B5CF6' },
                                { label: 'Events', value: stats.totalEvents, icon: <Calendar size={24} />, color: 'var(--secondary)' },
                                { label: 'Jobs', value: stats.totalJobs, icon: <Briefcase size={24} />, color: 'var(--accent)' }
                            ].map((stat, i) => (
                                <div key={i} className="card stat-card" style={{ padding: '24px' }}>
                                    <div style={{
                                        width: '48px', height: '48px', borderRadius: '12px',
                                        background: stat.color + '15', color: stat.color,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        margin: '0 auto 16px'
                                    }}>
                                        {stat.icon}
                                    </div>
                                    <div className="stat-number" style={{ fontSize: '36px', color: 'var(--text-primary)' }}>{stat.value}</div>
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* Quick Actions */}
                        <div className="card" style={{ padding: '32px', marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px', color: 'var(--text-primary)' }}>Quick Actions</h2>
                            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                                <button onClick={() => setShowEventModal(true)} className="btn btn-primary" style={{ padding: '14px 28px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Plus size={18} /> Create Event
                                </button>
                                <button onClick={() => setShowJobModal(true)} className="btn btn-secondary" style={{ padding: '14px 28px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Plus size={18} /> Post Job
                                </button>
                                <button onClick={() => setActiveTab('users')} className="btn btn-secondary" style={{ padding: '14px 28px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Users size={18} /> Manage Users
                                </button>
                                <button onClick={() => setActiveTab('analytics')} className="btn btn-secondary" style={{ padding: '14px 28px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <TrendingUp size={18} /> View Analytics
                                </button>
                            </div>
                        </div>

                        {/* Recent Activity Grid */}
                        <div className="grid-2">
                            {/* Recent Events */}
                            <div className="card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                    <h3 style={{ fontSize: '18px', fontWeight: 700 }}>Recent Events</h3>
                                    <button onClick={() => setActiveTab('events')} className="btn btn-outline" style={{ fontSize: '12px', padding: '6px 12px' }}>View All</button>
                                </div>
                                {events.slice(0, 4).map((event) => (
                                    <div key={event._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)', marginBottom: '4px' }}>{event.title}</div>
                                            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                <Calendar size={12} /> {new Date(event.date).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <span className="badge badge-primary" style={{ textTransform: 'capitalize' }}>{event.type}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Recent Jobs */}
                            <div className="card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                    <h3 style={{ fontSize: '18px', fontWeight: 700 }}>Recent Jobs</h3>
                                    <button onClick={() => setActiveTab('jobs')} className="btn btn-outline" style={{ fontSize: '12px', padding: '6px 12px' }}>View All</button>
                                </div>
                                {jobs.slice(0, 4).map((job) => (
                                    <div key={job._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)', marginBottom: '4px' }}>{job.title}</div>
                                            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                <Building size={12} /> {job.company}
                                            </div>
                                        </div>
                                        <span className={`badge ${job.type === 'fulltime' ? 'badge-success' : 'badge-warning'}`} style={{ textTransform: 'capitalize' }}>
                                            {job.type}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Users Tab */}
                {activeTab === 'users' && (
                    <div className="animate-fadeIn">
                        <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>User Management</h1>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>Manage alumni, students, and administrators</p>
                            </div>
                        </div>

                        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ background: 'var(--surface-alt)', borderBottom: '1px solid var(--border)' }}>
                                        <th style={{ padding: '20px 24px', textAlign: 'left', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>User</th>
                                        <th style={{ padding: '20px 24px', textAlign: 'left', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Role</th>
                                        <th style={{ padding: '20px 24px', textAlign: 'left', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Department</th>
                                        <th style={{ padding: '20px 24px', textAlign: 'left', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Company</th>
                                        <th style={{ padding: '20px 24px', textAlign: 'left', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Mentor</th>
                                        <th style={{ padding: '20px 24px', textAlign: 'center', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Profile</th>
                                        <th style={{ padding: '20px 24px', textAlign: 'right', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Remove</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((u) => (
                                        <tr key={u._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                            <td style={{ padding: '20px 24px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                                    <div className="avatar" style={{ width: '40px', height: '40px', fontSize: '16px' }}>
                                                        {u.name?.[0]}
                                                    </div>
                                                    <div>
                                                        <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)' }}>{u.name}</div>
                                                        <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{u.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ padding: '20px 24px' }}>
                                                <span className={`badge ${u.role === 'admin' ? 'badge-warning' : u.role === 'alumni' ? 'badge-primary' : 'badge-success'}`} style={{ textTransform: 'capitalize' }}>
                                                    {u.role}
                                                </span>
                                            </td>
                                            <td style={{ padding: '20px 24px', fontSize: '14px', color: 'var(--text-secondary)' }}>{u.department || '-'}</td>
                                            <td style={{ padding: '20px 24px', fontSize: '14px', color: 'var(--text-secondary)' }}>{u.company || '-'}</td>
                                            <td style={{ padding: '20px 24px' }}>
                                                {u.availableForMentorship ? (
                                                    <span style={{ color: 'var(--success)', fontWeight: 600, fontSize: '13px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                        <Check size={14} /> Active
                                                    </span>
                                                ) : (
                                                    <span style={{ color: 'var(--text-tertiary)' }}>—</span>
                                                )}
                                            </td>
                                            <td style={{ padding: '20px 24px', textAlign: 'center' }}>
                                                {u.role === 'alumni' ? (
                                                    <Link href={`/alumni/${u._id}`} style={{
                                                        color: 'var(--primary)',
                                                        textDecoration: 'none',
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '4px',
                                                        fontSize: '13px',
                                                        fontWeight: 600,
                                                        background: 'var(--surface-alt)',
                                                        padding: '6px 12px',
                                                        borderRadius: '6px'
                                                    }}>
                                                        View
                                                    </Link>
                                                ) : (
                                                    <span style={{ color: 'var(--text-tertiary)', fontSize: '13px' }}>-</span>
                                                )}
                                            </td>
                                            <td style={{ padding: '20px 24px', textAlign: 'right' }}>
                                                <button
                                                    onClick={() => handleDeleteUser(u._id)}
                                                    style={{
                                                        background: 'none',
                                                        border: 'none',
                                                        color: 'var(--error)',
                                                        cursor: 'pointer',
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '4px',
                                                        padding: '4px'
                                                    }}
                                                    title="Delete User"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Events Tab */}
                {activeTab === 'events' && (
                    <div className="animate-fadeIn">
                        <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>Event Management</h1>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>Create and manage alumni events</p>
                            </div>
                            <button onClick={() => setShowEventModal(true)} className="btn btn-primary" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Plus size={18} /> Create Event
                            </button>
                        </div>

                        <div className="grid-3">
                            {events.map((event) => (
                                <div key={event._id} className="card">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                                        <span className="badge badge-primary" style={{ textTransform: 'capitalize' }}>{event.type}</span>
                                        <button onClick={() => handleDeleteEvent(event._id)} style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer' }}>
                                            <X size={20} />
                                        </button>
                                    </div>
                                    <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>{event.title}</h3>
                                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <Calendar size={14} /> {new Date(event.date).toLocaleDateString()}
                                    </div>
                                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <MapPin size={14} /> {event.location}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                                        <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <Users size={14} /> {event.attendees?.length || 0} / {event.maxCapacity}
                                        </span>
                                        <div style={{ height: '4px', width: '100px', background: 'var(--surface-alt)', borderRadius: '2px', overflow: 'hidden' }}>
                                            <div style={{ height: '100%', width: `${((event.attendees?.length || 0) / event.maxCapacity) * 100}%`, background: 'var(--primary)', borderRadius: '2px' }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Jobs Tab */}
                {activeTab === 'jobs' && (
                    <div className="animate-fadeIn">
                        <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>Job Management</h1>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>Manage job and internship postings</p>
                            </div>
                            <button onClick={() => setShowJobModal(true)} className="btn btn-primary" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Plus size={18} /> Post Job
                            </button>
                        </div>

                        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ background: 'var(--surface-alt)', borderBottom: '1px solid var(--border)' }}>
                                        <th style={{ padding: '20px 24px', textAlign: 'left', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Job Title</th>
                                        <th style={{ padding: '20px 24px', textAlign: 'left', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Company</th>
                                        <th style={{ padding: '20px 24px', textAlign: 'left', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Type</th>
                                        <th style={{ padding: '20px 24px', textAlign: 'left', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Deadline</th>
                                        <th style={{ padding: '20px 24px', textAlign: 'right', fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {jobs.map((job) => (
                                        <tr key={job._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                            <td style={{ padding: '20px 24px', fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)' }}>{job.title}</td>
                                            <td style={{ padding: '20px 24px', fontSize: '14px', color: 'var(--text-secondary)' }}>{job.company}</td>
                                            <td style={{ padding: '20px 24px' }}>
                                                <span className={`badge ${job.type === 'fulltime' ? 'badge-success' : 'badge-warning'}`} style={{ textTransform: 'capitalize' }}>
                                                    {job.type}
                                                </span>
                                            </td>
                                            <td style={{ padding: '20px 24px', fontSize: '14px', color: 'var(--text-secondary)' }}>{new Date(job.deadline).toLocaleDateString()}</td>
                                            <td style={{ padding: '20px 24px', textAlign: 'right' }}>
                                                <button onClick={() => handleDeleteJob(job._id)} style={{ background: 'none', border: 'none', color: 'var(--error)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', float: 'right' }}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Analytics Tab */}
                {activeTab === 'analytics' && (
                    <div className="animate-fadeIn">
                        <div style={{ marginBottom: '40px' }}>
                            <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>Platform Analytics</h1>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>Insights and statistics about your alumni platform</p>
                        </div>

                        <div className="grid-3 animate-slideIn">
                            {/* Department Distribution */}
                            <div className="card">
                                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '24px' }}>By Department</h3>
                                {Object.entries(users.reduce((acc, u) => {
                                    const dept = u.department || 'Other';
                                    acc[dept] = (acc[dept] || 0) + 1;
                                    return acc;
                                }, {} as Record<string, number>)).map(([dept, count]) => (
                                    <div key={dept} style={{ marginBottom: '16px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '8px' }}>
                                            <span style={{ color: 'var(--text-secondary)' }}>{dept}</span>
                                            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{count}</span>
                                        </div>
                                        <div style={{ height: '8px', background: 'var(--surface-alt)', borderRadius: '4px', overflow: 'hidden' }}>
                                            <div style={{ height: '100%', width: `${(count / users.length) * 100}%`, background: 'var(--primary)', borderRadius: '4px' }} />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Event Types */}
                            <div className="card">
                                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '24px' }}>Event Types</h3>
                                {Object.entries(events.reduce((acc, e) => {
                                    acc[e.type] = (acc[e.type] || 0) + 1;
                                    return acc;
                                }, {} as Record<string, number>)).map(([type, count]) => (
                                    <div key={type} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid var(--surface-alt)' }}>
                                        <span style={{ fontSize: '14px', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{type}</span>
                                        <span className="badge badge-primary">{count}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Job Types */}
                            <div className="card">
                                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '24px' }}>Job Types</h3>
                                {Object.entries(jobs.reduce((acc, j) => {
                                    acc[j.type] = (acc[j.type] || 0) + 1;
                                    return acc;
                                }, {} as Record<string, number>)).map(([type, count]) => (
                                    <div key={type} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid var(--surface-alt)' }}>
                                        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{type === 'fulltime' ? 'Full-time' : type === 'internship' ? 'Internship' : 'Part-time'}</span>
                                        <span className="badge badge-success">{count}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Platform Status */}
                        <div className="card" style={{ marginTop: '32px' }}>
                            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '24px' }}>Platform Status</h3>
                            <div className="grid-4">
                                {[
                                    { label: 'Database', status: 'Healthy', icon: <Database size={24} /> },
                                    { label: 'API Server', status: 'Running', icon: <Server size={24} /> },
                                    { label: 'AI Matching', status: 'Active', icon: <Zap size={24} /> },
                                    { label: 'Authentication', status: 'Secure', icon: <Shield size={24} /> }
                                ].map((item, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', background: 'var(--surface-alt)', borderRadius: '12px' }}>
                                        <span style={{ color: 'var(--text-secondary)' }}>{item.icon}</span>
                                        <div>
                                            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{item.label}</div>
                                            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--success)' }}>● {item.status}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* Event Modal */}
            {showEventModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
                    <div className="card animate-fadeIn" style={{ width: '100%', maxWidth: '500px', maxHeight: '90vh', overflow: 'auto', padding: '32px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ fontSize: '24px', fontWeight: 800 }}>Create Event</h2>
                            <button onClick={() => setShowEventModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-tertiary)' }}><X size={24} /></button>
                        </div>
                        <form onSubmit={handleCreateEvent}>
                            <div className="form-group">
                                <label className="form-label">Event Title *</label>
                                <input type="text" className="form-input" value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description *</label>
                                <textarea className="form-input" rows={3} value={eventForm.description} onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })} required style={{ resize: 'none' }} />
                            </div>
                            <div className="grid-2" style={{ gap: '16px' }}>
                                <div className="form-group">
                                    <label className="form-label">Date *</label>
                                    <input type="datetime-local" className="form-input" value={eventForm.date} onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Type *</label>
                                    <select className="form-input" value={eventForm.type} onChange={(e) => setEventForm({ ...eventForm, type: e.target.value })}>
                                        <option value="webinar">Webinar</option>
                                        <option value="reunion">Reunion</option>
                                        <option value="networking">Networking</option>
                                        <option value="workshop">Workshop</option>
                                    </select>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
                                <div className="form-group">
                                    <label className="form-label">Location *</label>
                                    <input type="text" className="form-input" value={eventForm.location} onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Capacity</label>
                                    <input type="number" className="form-input" value={eventForm.maxCapacity} onChange={(e) => setEventForm({ ...eventForm, maxCapacity: e.target.value })} />
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
                                <button type="button" onClick={() => setShowEventModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={saving}>{saving ? 'Creating...' : 'Create Event'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Job Modal */}
            {showJobModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
                    <div className="card animate-fadeIn" style={{ width: '100%', maxWidth: '600px', maxHeight: '90vh', overflow: 'auto', padding: '32px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ fontSize: '24px', fontWeight: 800 }}>Post Job</h2>
                            <button onClick={() => setShowJobModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-tertiary)' }}><X size={24} /></button>
                        </div>
                        <form onSubmit={handleCreateJob}>
                            <div className="grid-2" style={{ gap: '16px' }}>
                                <div className="form-group">
                                    <label className="form-label">Job Title *</label>
                                    <input type="text" className="form-input" value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Company *</label>
                                    <input type="text" className="form-input" value={jobForm.company} onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })} required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description *</label>
                                <textarea className="form-input" rows={4} value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })} required style={{ resize: 'none' }} />
                            </div>
                            <div className="grid-2" style={{ gap: '16px' }}>
                                <div className="form-group">
                                    <label className="form-label">Location *</label>
                                    <input type="text" className="form-input" value={jobForm.location} onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Type *</label>
                                    <select className="form-input" value={jobForm.type} onChange={(e) => setJobForm({ ...jobForm, type: e.target.value })}>
                                        <option value="fulltime">Full-time</option>
                                        <option value="internship">Internship</option>
                                        <option value="parttime">Part-time</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Skills (comma separated)</label>
                                <input type="text" className="form-input" value={jobForm.skills} onChange={(e) => setJobForm({ ...jobForm, skills: e.target.value })} placeholder="Python, React, etc." />
                            </div>
                            <div className="grid-2" style={{ gap: '16px' }}>
                                <div className="form-group">
                                    <label className="form-label">Salary</label>
                                    <input type="text" className="form-input" value={jobForm.salary} onChange={(e) => setJobForm({ ...jobForm, salary: e.target.value })} placeholder="$100,000" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Deadline *</label>
                                    <input type="date" className="form-input" value={jobForm.deadline} onChange={(e) => setJobForm({ ...jobForm, deadline: e.target.value })} required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Application Link *</label>
                                <input type="url" className="form-input" value={jobForm.applicationLink} onChange={(e) => setJobForm({ ...jobForm, applicationLink: e.target.value })} required placeholder="https://..." />
                            </div>
                            <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
                                <button type="button" onClick={() => setShowJobModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={saving}>{saving ? 'Posting...' : 'Post Job'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
