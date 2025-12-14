'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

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
            const res = await fetch(`/api/alumni/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setMessage({ type: 'success', text: 'User deleted!' });
                fetchAllData();
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.push('/');
    };

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0F172A' }}>
                <div style={{ textAlign: 'center', color: 'white' }}>
                    <div style={{ fontSize: '40px', marginBottom: '16px' }}>⏳</div>
                    <p style={{ opacity: 0.7 }}>Loading admin dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: '#F1F5F9' }}>
            {/* Sidebar */}
            <aside style={{
                position: 'fixed',
                left: 0,
                top: 0,
                bottom: 0,
                width: '260px',
                background: 'linear-gradient(180deg, #1E293B 0%, #0F172A 100%)',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                color: 'white',
                zIndex: 100
            }}>
                <Link href="/" style={{ fontSize: '24px', fontWeight: 800, color: 'white', textDecoration: 'none', marginBottom: '8px' }}>
                    Alumni<span style={{ opacity: 0.7 }}>Connect</span>
                </Link>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '40px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Admin Console
                </div>

                <nav style={{ flex: 1 }}>
                    {[
                        { id: 'dashboard', icon: '📊', label: 'Dashboard' },
                        { id: 'users', icon: '👥', label: 'Users' },
                        { id: 'events', icon: '📅', label: 'Events' },
                        { id: 'jobs', icon: '💼', label: 'Jobs' },
                        { id: 'analytics', icon: '📈', label: 'Analytics' }
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                width: '100%',
                                padding: '14px 16px',
                                border: 'none',
                                borderRadius: '10px',
                                background: activeTab === item.id ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                                color: activeTab === item.id ? '#818CF8' : 'rgba(255,255,255,0.6)',
                                fontWeight: 500,
                                fontSize: '14px',
                                cursor: 'pointer',
                                marginBottom: '4px',
                                textAlign: 'left',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            <span style={{ fontSize: '18px' }}>{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                        <div style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '18px',
                            fontWeight: 700
                        }}>
                            {user?.name?.[0]}
                        </div>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '14px' }}>{user?.name}</div>
                            <div style={{ fontSize: '12px', opacity: 0.5 }}>Administrator</div>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '10px',
                            background: 'transparent',
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: '14px',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        🚪 Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ marginLeft: '260px', padding: '32px' }}>
                {/* Success/Error Message */}
                {message.text && (
                    <div style={{
                        position: 'fixed',
                        top: '24px',
                        right: '24px',
                        background: message.type === 'success' ? '#22C55E' : '#EF4444',
                        color: 'white',
                        padding: '16px 24px',
                        borderRadius: '12px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                        zIndex: 1000,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        animation: 'slideIn 0.3s ease'
                    }}>
                        {message.type === 'success' ? '✅' : '❌'} {message.text}
                        <button onClick={() => setMessage({ type: '', text: '' })} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '18px' }}>×</button>
                    </div>
                )}

                {/* Dashboard Tab */}
                {activeTab === 'dashboard' && (
                    <>
                        <div style={{ marginBottom: '32px' }}>
                            <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#1E293B', marginBottom: '8px' }}>
                                Welcome back, {user?.name?.split(' ')[0]}! 👋
                            </h1>
                            <p style={{ color: '#64748B' }}>Here&apos;s what&apos;s happening on your alumni platform today.</p>
                        </div>

                        {/* Stats Cards */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px', marginBottom: '32px' }}>
                            {[
                                { label: 'Alumni', value: stats.totalAlumni, icon: '🎓', color: '#6366F1', bg: '#EEF2FF' },
                                { label: 'Students', value: stats.totalStudents, icon: '📚', color: '#8B5CF6', bg: '#F3E8FF' },
                                { label: 'Events', value: stats.totalEvents, icon: '📅', color: '#10B981', bg: '#D1FAE5' },
                                { label: 'Jobs', value: stats.totalJobs, icon: '💼', color: '#F59E0B', bg: '#FEF3C7' },
                                { label: 'Mentors', value: stats.activeMentors, icon: '🤝', color: '#EC4899', bg: '#FCE7F3' }
                            ].map((stat, i) => (
                                <div key={i} style={{
                                    background: 'white',
                                    borderRadius: '16px',
                                    padding: '24px',
                                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                                        <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
                                            {stat.icon}
                                        </div>
                                    </div>
                                    <div style={{ fontSize: '32px', fontWeight: 800, color: stat.color }}>{stat.value}</div>
                                    <div style={{ fontSize: '14px', color: '#64748B' }}>{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* Quick Actions */}
                        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', color: '#1E293B' }}>Quick Actions</h2>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                <button onClick={() => setShowEventModal(true)} className="btn btn-primary" style={{ padding: '12px 24px' }}>
                                    + Create Event
                                </button>
                                <button onClick={() => setShowJobModal(true)} className="btn btn-secondary" style={{ padding: '12px 24px' }}>
                                    + Post Job
                                </button>
                                <button onClick={() => setActiveTab('users')} className="btn btn-secondary" style={{ padding: '12px 24px' }}>
                                    👥 Manage Users
                                </button>
                                <button onClick={() => setActiveTab('analytics')} className="btn btn-secondary" style={{ padding: '12px 24px' }}>
                                    📈 View Analytics
                                </button>
                            </div>
                        </div>

                        {/* Recent Activity Grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                            {/* Recent Events */}
                            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B' }}>Recent Events</h3>
                                    <button onClick={() => setActiveTab('events')} style={{ background: 'none', border: 'none', color: '#6366F1', cursor: 'pointer', fontSize: '14px' }}>View All →</button>
                                </div>
                                {events.slice(0, 4).map((event) => (
                                    <div key={event._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #F1F5F9' }}>
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: '14px', color: '#1E293B' }}>{event.title}</div>
                                            <div style={{ fontSize: '12px', color: '#64748B' }}>{new Date(event.date).toLocaleDateString()}</div>
                                        </div>
                                        <span style={{ padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 600, background: '#EEF2FF', color: '#6366F1', textTransform: 'capitalize' }}>{event.type}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Recent Jobs */}
                            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B' }}>Recent Jobs</h3>
                                    <button onClick={() => setActiveTab('jobs')} style={{ background: 'none', border: 'none', color: '#6366F1', cursor: 'pointer', fontSize: '14px' }}>View All →</button>
                                </div>
                                {jobs.slice(0, 4).map((job) => (
                                    <div key={job._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #F1F5F9' }}>
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: '14px', color: '#1E293B' }}>{job.title}</div>
                                            <div style={{ fontSize: '12px', color: '#64748B' }}>{job.company}</div>
                                        </div>
                                        <span style={{ padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 600, background: job.type === 'fulltime' ? '#D1FAE5' : '#FEF3C7', color: job.type === 'fulltime' ? '#10B981' : '#F59E0B' }}>
                                            {job.type === 'fulltime' ? 'Full-time' : job.type === 'internship' ? 'Internship' : 'Part-time'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}

                {/* Users Tab */}
                {activeTab === 'users' && (
                    <>
                        <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#1E293B', marginBottom: '8px' }}>User Management</h1>
                                <p style={{ color: '#64748B' }}>Manage alumni, students, and administrators</p>
                            </div>
                        </div>

                        <div style={{ background: 'white', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ background: '#F8FAFC' }}>
                                        <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase' }}>User</th>
                                        <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase' }}>Role</th>
                                        <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase' }}>Department</th>
                                        <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase' }}>Company</th>
                                        <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase' }}>Mentor</th>
                                        <th style={{ padding: '16px 20px', textAlign: 'right', fontSize: '12px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((u) => (
                                        <tr key={u._id} style={{ borderTop: '1px solid #F1F5F9' }}>
                                            <td style={{ padding: '16px 20px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600 }}>
                                                        {u.name?.[0]}
                                                    </div>
                                                    <div>
                                                        <div style={{ fontWeight: 600, fontSize: '14px', color: '#1E293B' }}>{u.name}</div>
                                                        <div style={{ fontSize: '12px', color: '#64748B' }}>{u.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ padding: '16px 20px' }}>
                                                <span style={{ padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 600, background: u.role === 'admin' ? '#FEE2E2' : u.role === 'alumni' ? '#EEF2FF' : '#D1FAE5', color: u.role === 'admin' ? '#EF4444' : u.role === 'alumni' ? '#6366F1' : '#10B981', textTransform: 'capitalize' }}>
                                                    {u.role}
                                                </span>
                                            </td>
                                            <td style={{ padding: '16px 20px', fontSize: '14px', color: '#64748B' }}>{u.department || '-'}</td>
                                            <td style={{ padding: '16px 20px', fontSize: '14px', color: '#64748B' }}>{u.company || '-'}</td>
                                            <td style={{ padding: '16px 20px' }}>
                                                {u.availableForMentorship ? (
                                                    <span style={{ color: '#10B981' }}>✓ Active</span>
                                                ) : (
                                                    <span style={{ color: '#94A3B8' }}>—</span>
                                                )}
                                            </td>
                                            <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                                                <button onClick={() => handleDeleteUser(u._id)} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', fontSize: '13px' }}>Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* Events Tab */}
                {activeTab === 'events' && (
                    <>
                        <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#1E293B', marginBottom: '8px' }}>Event Management</h1>
                                <p style={{ color: '#64748B' }}>Create and manage alumni events</p>
                            </div>
                            <button onClick={() => setShowEventModal(true)} className="btn btn-primary" style={{ padding: '12px 24px' }}>
                                + Create Event
                            </button>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                            {events.map((event) => (
                                <div key={event._id} style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                        <span style={{ padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 600, background: '#EEF2FF', color: '#6366F1', textTransform: 'capitalize' }}>{event.type}</span>
                                        <button onClick={() => handleDeleteEvent(event._id)} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', fontSize: '18px' }}>×</button>
                                    </div>
                                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B', marginBottom: '8px' }}>{event.title}</h3>
                                    <div style={{ fontSize: '13px', color: '#64748B', marginBottom: '4px' }}>📅 {new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
                                    <div style={{ fontSize: '13px', color: '#64748B', marginBottom: '12px' }}>📍 {event.location}</div>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <span style={{ fontSize: '12px', color: '#64748B' }}>👥 {event.attendees?.length || 0}/{event.maxCapacity}</span>
                                        <div style={{ height: '4px', width: '100px', background: '#F1F5F9', borderRadius: '2px', overflow: 'hidden' }}>
                                            <div style={{ height: '100%', width: `${((event.attendees?.length || 0) / event.maxCapacity) * 100}%`, background: '#6366F1', borderRadius: '2px' }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {/* Jobs Tab */}
                {activeTab === 'jobs' && (
                    <>
                        <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#1E293B', marginBottom: '8px' }}>Job Management</h1>
                                <p style={{ color: '#64748B' }}>Manage job and internship postings</p>
                            </div>
                            <button onClick={() => setShowJobModal(true)} className="btn btn-primary" style={{ padding: '12px 24px' }}>
                                + Post Job
                            </button>
                        </div>

                        <div style={{ background: 'white', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ background: '#F8FAFC' }}>
                                        <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase' }}>Job Title</th>
                                        <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase' }}>Company</th>
                                        <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase' }}>Type</th>
                                        <th style={{ padding: '16px 20px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase' }}>Deadline</th>
                                        <th style={{ padding: '16px 20px', textAlign: 'right', fontSize: '12px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {jobs.map((job) => (
                                        <tr key={job._id} style={{ borderTop: '1px solid #F1F5F9' }}>
                                            <td style={{ padding: '16px 20px', fontWeight: 600, fontSize: '14px', color: '#1E293B' }}>{job.title}</td>
                                            <td style={{ padding: '16px 20px', fontSize: '14px', color: '#64748B' }}>{job.company}</td>
                                            <td style={{ padding: '16px 20px' }}>
                                                <span style={{ padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 600, background: job.type === 'fulltime' ? '#D1FAE5' : '#FEF3C7', color: job.type === 'fulltime' ? '#10B981' : '#F59E0B' }}>
                                                    {job.type === 'fulltime' ? 'Full-time' : job.type === 'internship' ? 'Internship' : 'Part-time'}
                                                </span>
                                            </td>
                                            <td style={{ padding: '16px 20px', fontSize: '14px', color: '#64748B' }}>{new Date(job.deadline).toLocaleDateString()}</td>
                                            <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                                                <button onClick={() => handleDeleteJob(job._id)} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', fontSize: '13px' }}>Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {/* Analytics Tab */}
                {activeTab === 'analytics' && (
                    <>
                        <div style={{ marginBottom: '32px' }}>
                            <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#1E293B', marginBottom: '8px' }}>Platform Analytics</h1>
                            <p style={{ color: '#64748B' }}>Insights and statistics about your alumni platform</p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '32px' }}>
                            {/* Department Distribution */}
                            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', color: '#1E293B' }}>By Department</h3>
                                {Object.entries(users.reduce((acc, u) => {
                                    const dept = u.department || 'Other';
                                    acc[dept] = (acc[dept] || 0) + 1;
                                    return acc;
                                }, {} as Record<string, number>)).map(([dept, count]) => (
                                    <div key={dept} style={{ marginBottom: '12px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
                                            <span style={{ color: '#64748B' }}>{dept}</span>
                                            <span style={{ fontWeight: 600, color: '#1E293B' }}>{count}</span>
                                        </div>
                                        <div style={{ height: '6px', background: '#F1F5F9', borderRadius: '3px', overflow: 'hidden' }}>
                                            <div style={{ height: '100%', width: `${(count / users.length) * 100}%`, background: 'linear-gradient(90deg, #6366F1 0%, #8B5CF6 100%)', borderRadius: '3px' }} />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Event Types */}
                            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', color: '#1E293B' }}>Event Types</h3>
                                {Object.entries(events.reduce((acc, e) => {
                                    acc[e.type] = (acc[e.type] || 0) + 1;
                                    return acc;
                                }, {} as Record<string, number>)).map(([type, count]) => (
                                    <div key={type} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                        <span style={{ fontSize: '13px', color: '#64748B', textTransform: 'capitalize' }}>{type}</span>
                                        <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, background: '#EEF2FF', color: '#6366F1' }}>{count}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Job Types */}
                            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', color: '#1E293B' }}>Job Types</h3>
                                {Object.entries(jobs.reduce((acc, j) => {
                                    acc[j.type] = (acc[j.type] || 0) + 1;
                                    return acc;
                                }, {} as Record<string, number>)).map(([type, count]) => (
                                    <div key={type} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                        <span style={{ fontSize: '13px', color: '#64748B' }}>{type === 'fulltime' ? 'Full-time' : type === 'internship' ? 'Internship' : 'Part-time'}</span>
                                        <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, background: '#D1FAE5', color: '#10B981' }}>{count}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Platform Status */}
                        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                            <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', color: '#1E293B' }}>Platform Status</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
                                {[
                                    { label: 'Database', status: 'Healthy', icon: '🗄️' },
                                    { label: 'API Server', status: 'Running', icon: '⚡' },
                                    { label: 'AI Matching', status: 'Active', icon: '🤖' },
                                    { label: 'Authentication', status: 'Secure', icon: '🔐' }
                                ].map((item, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: '#F8FAFC', borderRadius: '12px' }}>
                                        <span style={{ fontSize: '24px' }}>{item.icon}</span>
                                        <div>
                                            <div style={{ fontSize: '12px', color: '#64748B' }}>{item.label}</div>
                                            <div style={{ fontSize: '14px', fontWeight: 600, color: '#10B981' }}>● {item.status}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </main>

            {/* Event Modal */}
            {showEventModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div style={{ background: 'white', borderRadius: '20px', padding: '32px', width: '100%', maxWidth: '500px', maxHeight: '90vh', overflow: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ fontSize: '20px', fontWeight: 700 }}>Create Event</h2>
                            <button onClick={() => setShowEventModal(false)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#64748B' }}>×</button>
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
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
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
                            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                                <button type="button" onClick={() => setShowEventModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={saving}>{saving ? 'Creating...' : 'Create Event'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Job Modal */}
            {showJobModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div style={{ background: 'white', borderRadius: '20px', padding: '32px', width: '100%', maxWidth: '500px', maxHeight: '90vh', overflow: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ fontSize: '20px', fontWeight: 700 }}>Post Job</h2>
                            <button onClick={() => setShowJobModal(false)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#64748B' }}>×</button>
                        </div>
                        <form onSubmit={handleCreateJob}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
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
                                <textarea className="form-input" rows={3} value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })} required style={{ resize: 'none' }} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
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
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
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
                            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                                <button type="button" onClick={() => setShowJobModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={saving}>{saving ? 'Posting...' : 'Post Job'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <style jsx global>{`
        @keyframes slideIn {
          from { transform: translateX(100px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
        </div>
    );
}
