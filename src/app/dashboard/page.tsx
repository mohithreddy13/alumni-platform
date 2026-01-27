'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Logo from '@/components/Logo';
import {
    BarChart,
    Handshake,
    Calendar,
    Briefcase,
    Users,
    User as UserIcon,
    LogOut,
    MapPin,
    Clock,
    Search,
    Loader2,
    ChevronRight,
    TrendingUp,
    GraduationCap
} from 'lucide-react';

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
}

interface Event {
    _id: string;
    title: string;
    description: string;
    date: string;
    type: string;
    location: string;
    maxCapacity: number;
    attendees: string[];
}

interface Job {
    _id: string;
    title: string;
    company: string;
    description: string;
    type: string;
    location: string;
    skills: string[];
    salary?: string;
    deadline: string;
    applicationLink: string;
}

interface Alumni {
    _id: string;
    name: string;
    email: string;
    department?: string;
    graduationYear?: number;
    currentPosition?: string;
    company?: string;
    skills: string[];
    availableForMentorship: boolean;
}

interface MentorMatch {
    mentor: {
        _id: string;
        name: string;
        currentPosition?: string;
        company?: string;
        skills: string[];
    };
    matchScore: number;
    matchReasons: string[];
}

export default function DashboardPage() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [events, setEvents] = useState<Event[]>([]);
    const [allEvents, setAllEvents] = useState<Event[]>([]);
    const [jobs, setJobs] = useState<Job[]>([]);
    const [allJobs, setAllJobs] = useState<Job[]>([]);
    const [alumni, setAlumni] = useState<Alumni[]>([]);
    const [mentorMatches, setMentorMatches] = useState<MentorMatch[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [eventFilter, setEventFilter] = useState('all');
    const [jobFilter, setJobFilter] = useState('all');
    const [alumniSearch, setAlumniSearch] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');

        if (!token || !userData) {
            router.push('/login');
            return;
        }

        setUser(JSON.parse(userData));
        fetchData(JSON.parse(userData));
    }, [router]);

    const fetchData = async (userData: User) => {
        try {
            const [eventsRes, jobsRes, alumniRes] = await Promise.all([
                fetch('/api/events'),
                fetch('/api/jobs'),
                fetch('/api/alumni')
            ]);

            if (eventsRes.ok) {
                const eventsData = await eventsRes.json();
                setAllEvents(eventsData.events || []);
                setEvents(eventsData.events?.slice(0, 3) || []);
            }

            if (jobsRes.ok) {
                const jobsData = await jobsRes.json();
                setAllJobs(jobsData.jobs || []);
                setJobs(jobsData.jobs?.slice(0, 3) || []);
            }

            if (alumniRes.ok) {
                const alumniData = await alumniRes.json();
                setAlumni(alumniData.alumni || []);
            }

            // Fetch mentor matches for students
            if (userData.role === 'student') {
                const matchesRes = await fetch(`/api/mentorship/matches?userId=${userData.id}`);
                if (matchesRes.ok) {
                    const matchesData = await matchesRes.json();
                    setMentorMatches(matchesData.matches || []);
                }
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.push('/');
    };

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <Loader2 className="animate-spin text-primary" size={48} style={{ margin: '0 auto 16px' }} />
                    <p style={{ color: 'var(--text-secondary)' }}>Loading your dashboard...</p>
                </div>
            </div>
        );
    }

    const navigationItems = [
        { id: 'overview', icon: <BarChart size={20} />, label: 'Overview' },
        { id: 'mentorship', icon: <Handshake size={20} />, label: 'Mentorship' },
        { id: 'events', icon: <Calendar size={20} />, label: 'Events' },
        { id: 'jobs', icon: <Briefcase size={20} />, label: 'Jobs' },
        { id: 'alumni', icon: <Users size={20} />, label: 'Alumni Directory' },
        { id: 'profile', icon: <UserIcon size={20} />, label: 'My Profile' }
    ];

    // Calculate stats from real data
    const stats = {
        totalAlumni: alumni.length,
        activeMentors: alumni.filter(a => a.availableForMentorship).length,
        totalJobs: allJobs.length,
        totalEvents: allEvents.length
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            {/* Sidebar */}
            <aside style={{
                position: 'fixed',
                left: 0,
                top: 0,
                bottom: 0,
                width: '280px',
                background: 'var(--surface)',
                borderRight: '1px solid var(--border)',
                padding: '32px 24px',
                display: 'flex',
                flexDirection: 'column',
                zIndex: 50
            }}>
                <Link href="/" style={{ marginBottom: '48px', display: 'block', textDecoration: 'none' }}>
                    <Logo />
                </Link>

                <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {navigationItems.map((item) => (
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
                                background: activeTab === item.id ? 'var(--primary-subtle)' : 'transparent',
                                color: activeTab === item.id ? 'var(--primary)' : 'var(--text-secondary)',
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

                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '24px', marginTop: 'auto' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', padding: '0 8px' }}>
                        <div className="avatar" style={{ width: '40px', height: '40px', fontSize: '16px' }}>{user?.name?.[0]}</div>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)' }}>{user?.name}</div>
                            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{user?.role}</div>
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
                            border: '1px solid var(--border)',
                            borderRadius: '12px',
                            background: 'white',
                            color: 'var(--text-secondary)',
                            fontSize: '14px',
                            cursor: 'pointer',
                            fontWeight: 500,
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <LogOut size={18} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ marginLeft: '280px', padding: '40px 48px', maxWidth: '1600px' }}>
                {activeTab === 'overview' && (
                    <div className="animate-fadeIn">
                        <div style={{ marginBottom: '40px' }}>
                            <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px', letterSpacing: '-0.03em' }}>
                                Welcome back, {user?.name?.split(' ')[0]}! 👋
                            </h1>
                            <p style={{ fontSize: '16px', color: 'var(--text-secondary)' }}>
                                Here's what's happening in your alumni network today.
                            </p>
                        </div>

                        {/* Stats Cards */}
                        <div className="grid-4 animate-slideIn" style={{ marginBottom: '40px' }}>
                            {[
                                { label: 'Active Alumni', value: stats.totalAlumni, icon: <Users size={24} />, color: 'var(--primary)' },
                                { label: 'Agile Mentors', value: stats.activeMentors, icon: <Handshake size={24} />, color: 'var(--secondary)' },
                                { label: 'Open Jobs', value: stats.totalJobs, icon: <Briefcase size={24} />, color: 'var(--accent)' },
                                { label: 'Events', value: stats.totalEvents, icon: <Calendar size={24} />, color: '#8B5CF6' }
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

                        {/* Recent Events and Jobs */}
                        <div className="grid-2">
                            <div className="card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                    <h2 style={{ fontSize: '20px', fontWeight: 700 }}>Upcoming Events</h2>
                                    <Link href="/events" className="btn btn-outline" style={{ fontSize: '13px', padding: '8px 16px' }}>
                                        View All
                                    </Link>
                                </div>
                                {events.length > 0 ? events.map((event) => (
                                    <div key={event._id} style={{ display: 'flex', gap: '16px', padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
                                        <div style={{
                                            flexShrink: 0, width: '56px', height: '56px', borderRadius: '12px',
                                            background: 'var(--primary-subtle)', color: 'var(--primary)',
                                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                                        }}>
                                            <span style={{ fontSize: '12px', fontWeight: 600 }}>{new Date(event.date).toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}</span>
                                            <span style={{ fontSize: '18px', fontWeight: 700 }}>{new Date(event.date).getDate()}</span>
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)', marginBottom: '4px' }}>{event.title}</div>
                                            <div style={{ color: 'var(--text-secondary)', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                <MapPin size={14} /> {event.location}
                                            </div>
                                        </div>
                                    </div>
                                )) : (
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', textAlign: 'center', padding: '24px 0' }}>No upcoming events found</p>
                                )}
                            </div>

                            <div className="card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                    <h2 style={{ fontSize: '20px', fontWeight: 700 }}>Recent Jobs</h2>
                                    <Link href="/jobs" className="btn btn-outline" style={{ fontSize: '13px', padding: '8px 16px' }}>
                                        View All
                                    </Link>
                                </div>
                                {jobs.length > 0 ? jobs.map((job) => (
                                    <div key={job._id} style={{ padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
                                        <div style={{ fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)', marginBottom: '4px' }}>{job.title}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                                            <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{job.company}</span>
                                            <span style={{ color: 'var(--border)' }}>•</span>
                                            <span style={{ color: 'var(--text-secondary)' }}>{job.location}</span>
                                        </div>
                                    </div>
                                )) : (
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', textAlign: 'center', padding: '24px 0' }}>No job postings yet</p>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'mentorship' && (
                    <div className="animate-fadeIn">
                        <div style={{ marginBottom: '40px' }}>
                            <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>
                                AI Mentorship Matching
                            </h1>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
                                Find the perfect mentor based on your skills and interests.
                            </p>
                        </div>

                        {user?.role === 'student' ? (
                            <div className="grid-2">
                                {mentorMatches.length > 0 ? mentorMatches.map((match, i) => (
                                    <div key={i} className="card">
                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                                            <div className="avatar avatar-lg">{match.mentor.name?.[0]}</div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                                                    <div>
                                                        <h3 style={{ fontSize: '18px', fontWeight: 700 }}>{match.mentor.name}</h3>
                                                        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                                                            {match.mentor.currentPosition} at {match.mentor.company}
                                                        </p>
                                                    </div>
                                                    <div className={`match-score ${match.matchScore >= 0.7 ? 'match-excellent' : match.matchScore >= 0.4 ? 'match-good' : 'match-moderate'}`} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                        <TrendingUp size={14} />
                                                        {Math.round(match.matchScore * 100)}% Match
                                                    </div>
                                                </div>

                                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                                                    {match.mentor.skills?.slice(0, 4).map((skill, j) => (
                                                        <span key={j} className="badge badge-primary">{skill}</span>
                                                    ))}
                                                </div>

                                                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.5, background: 'var(--surface-alt)', padding: '12px', borderRadius: '8px' }}>
                                                    <strong>Why match?</strong> {match.matchReasons.slice(0, 2).join(' • ')}
                                                </div>
                                                <Link href={`/alumni/${match.mentor._id}`} className="btn btn-primary" style={{ width: '100%', display: 'block', textAlign: 'center', textDecoration: 'none' }}>
                                                    View Profile & Request
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '64px' }}>
                                        <div style={{ fontSize: '48px', marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>
                                            <Search size={48} className="text-gray-300" />
                                        </div>
                                        <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>No Matches Found Yet</h3>
                                        <p style={{ color: 'var(--text-secondary)' }}>Complete your profile with skills and interests to get matched.</p>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="card" style={{ textAlign: 'center', padding: '64px', maxWidth: '600px', margin: '0 auto' }}>
                                <div style={{ fontSize: '48px', marginBottom: '24px', display: 'flex', justifyContent: 'center' }}>
                                    <GraduationCap size={48} className="text-primary" />
                                </div>
                                <h3 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '12px' }}>Become a Mentor</h3>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '16px' }}>
                                    Share your experience and help students grow in their professional careers. This acts as a great way to give back to the community.
                                </p>
                                <button
                                    className="btn btn-primary"
                                    style={{ padding: '16px 48px', fontSize: '16px' }}
                                    onClick={async () => {
                                        try {
                                            const token = localStorage.getItem('token');
                                            const res = await fetch(`/api/alumni/${user?.id}`, {
                                                method: 'PUT',
                                                headers: {
                                                    'Content-Type': 'application/json',
                                                    'Authorization': `Bearer ${token}`
                                                },
                                                body: JSON.stringify({ availableForMentorship: true })
                                            });
                                            if (res.ok) {
                                                const updatedUser = { ...user, availableForMentorship: true };
                                                localStorage.setItem('user', JSON.stringify(updatedUser));
                                                setUser(updatedUser as User);
                                                // Redirect to profile to complete setup
                                                router.push('/profile?tab=mentorship');
                                            }
                                        } catch (error) {
                                            console.error('Failed to enable mentorship:', error);
                                        }
                                    }}
                                >
                                    Enable Mentorship Profile
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'events' && (
                    <div className="animate-fadeIn">
                        <div style={{ marginBottom: '40px' }}>
                            <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>Events</h1>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>Discover and join alumni events, webinars, and networking sessions.</p>
                        </div>

                        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
                            {['all', 'reunion', 'webinar', 'networking', 'workshop'].map((type) => (
                                <button key={type} onClick={() => setEventFilter(type)} className={eventFilter === type ? 'btn btn-primary' : 'btn btn-secondary'} style={{ textTransform: 'capitalize' }}>
                                    {type === 'all' ? 'All Events' : type}
                                </button>
                            ))}
                        </div>

                        <div className="grid-3">
                            {(eventFilter === 'all' ? allEvents : allEvents.filter(e => e.type === eventFilter)).map((event) => (
                                <div key={event._id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                                        <div className="badge badge-primary" style={{ textTransform: 'capitalize' }}>
                                            {event.type}
                                        </div>
                                        <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                                            {event.attendees?.length || 0} Attending
                                        </div>
                                    </div>

                                    <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px', lineHeight: 1.4 }}>{event.title}</h3>

                                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: 1.6, flex: 1 }}>
                                        {event.description?.slice(0, 100)}...
                                    </p>

                                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <div style={{ fontSize: '14px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Calendar size={16} /> {new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                        <div style={{ fontSize: '14px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <MapPin size={16} /> {event.location}
                                        </div>
                                    </div>

                                    <button className="btn btn-secondary" style={{ width: '100%', marginTop: '24px' }}>
                                        Register Now
                                    </button>
                                </div>
                            ))}
                        </div>
                        {allEvents.length === 0 && (
                            <div className="card" style={{ textAlign: 'center', padding: '64px' }}>
                                <div style={{ fontSize: '48px', marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>
                                    <Calendar size={48} className="text-gray-300" />
                                </div>
                                <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>No Events Yet</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Check back later for upcoming events!</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'jobs' && (
                    <div className="animate-fadeIn">
                        <div style={{ marginBottom: '40px' }}>
                            <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>Job Board</h1>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>Explore job opportunities and internships posted by alumni in top companies.</p>
                        </div>

                        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
                            {['all', 'fulltime', 'internship', 'parttime'].map((type) => (
                                <button key={type} onClick={() => setJobFilter(type)} className={jobFilter === type ? 'btn btn-primary' : 'btn btn-secondary'}>
                                    {type === 'all' ? 'All Jobs' : type === 'fulltime' ? 'Full-time' : type === 'internship' ? 'Internship' : 'Part-time'}
                                </button>
                            ))}
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {(jobFilter === 'all' ? allJobs : allJobs.filter(j => j.type === jobFilter)).map((job) => (
                                <div key={job._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '32px' }}>
                                    <div style={{ flex: 1, paddingRight: '24px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                            <h3 style={{ fontSize: '20px', fontWeight: 700 }}>{job.title}</h3>
                                            <span className={`badge ${job.type === 'fulltime' ? 'badge-success' : 'badge-warning'}`} style={{ textTransform: 'capitalize' }}>
                                                {job.type}
                                            </span>
                                        </div>

                                        <div style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Briefcase size={16} /> <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{job.company}</span>
                                            <span>•</span>
                                            <MapPin size={16} /> <span>{job.location}</span>
                                            {job.salary && (
                                                <>
                                                    <span>•</span>
                                                    <span>💰 {job.salary}</span>
                                                </>
                                            )}
                                        </div>

                                        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.6, maxWidth: '800px' }}>
                                            {job.description?.slice(0, 200)}...
                                        </p>

                                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                            {job.skills?.slice(0, 5).map((skill, i) => (
                                                <span key={i} className="badge badge-primary">{skill}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div style={{ textAlign: 'right', minWidth: '160px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '16px' }}>
                                        <a href={job.applicationLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '12px 24px', width: '100%' }}>
                                            Apply Now
                                        </a>
                                        <div style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <Clock size={14} /> Apply by {new Date(job.deadline).toLocaleDateString()}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {allJobs.length === 0 && (
                            <div className="card" style={{ textAlign: 'center', padding: '64px' }}>
                                <div style={{ fontSize: '48px', marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>
                                    <Briefcase size={48} className="text-gray-300" />
                                </div>
                                <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>No Jobs Posted Yet</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Check back later for job opportunities!</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'alumni' && (
                    <div className="animate-fadeIn">
                        <div style={{ marginBottom: '40px' }}>
                            <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>Alumni Directory</h1>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>Connect with alumni from your institution.</p>
                        </div>

                        <div style={{ marginBottom: '32px' }}>
                            <div style={{ position: 'relative', maxWidth: '600px' }}>
                                <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}>
                                    <Search size={20} />
                                </span>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Search by name, position, company, or skills..."
                                    value={alumniSearch}
                                    onChange={(e) => setAlumniSearch(e.target.value)}
                                    style={{ paddingLeft: '48px', height: '56px', fontSize: '16px' }}
                                />
                            </div>
                        </div>

                        <div className="grid-3">
                            {alumni.filter(a =>
                                alumniSearch === '' ||
                                a.name.toLowerCase().includes(alumniSearch.toLowerCase()) ||
                                a.currentPosition?.toLowerCase().includes(alumniSearch.toLowerCase()) ||
                                a.company?.toLowerCase().includes(alumniSearch.toLowerCase()) ||
                                a.skills.some(s => s.toLowerCase().includes(alumniSearch.toLowerCase()))
                            ).map((person) => (
                                <div key={person._id} className="card" style={{ padding: '32px' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '24px' }}>
                                        <div className="avatar avatar-lg" style={{ marginBottom: '16px' }}>{person.name?.[0]}</div>

                                        <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px' }}>{person.name}</h3>

                                        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: 500 }}>
                                            {person.currentPosition && person.company ? `${person.currentPosition} at ${person.company}` : person.department || 'Alumni'}
                                        </p>

                                        <div style={{ fontSize: '13px', color: 'var(--text-tertiary)', marginBottom: '16px' }}>
                                            Class of {person.graduationYear} • {person.department}
                                        </div>

                                        {person.availableForMentorship && (
                                            <span className="badge badge-success">
                                                Available for Mentorship
                                            </span>
                                        )}
                                    </div>

                                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '24px', textAlign: 'center' }}>
                                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '24px' }}>
                                            {person.skills?.slice(0, 3).map((skill, i) => (
                                                <span key={i} className="badge badge-primary">{skill}</span>
                                            ))}
                                            {person.skills?.length > 3 && <span className="badge" style={{ background: 'var(--surface-alt)' }}>+{person.skills.length - 3}</span>}
                                        </div>
                                        <button className="btn btn-outline" style={{ width: '100%' }}>View Profile</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {alumni.length === 0 && (
                            <div className="card" style={{ textAlign: 'center', padding: '64px' }}>
                                <div style={{ fontSize: '48px', marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>
                                    <Users size={48} className="text-gray-300" />
                                </div>
                                <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>No Alumni Found</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Be the first to join!</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div className="animate-fadeIn">
                        <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>My Profile</h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '16px', marginBottom: '32px' }}>Manage your personal information and settings.</p>

                        <div className="card" style={{ textAlign: 'center', padding: '64px', maxWidth: '600px', margin: '0 auto' }}>
                            <div style={{ fontSize: '64px', marginBottom: '24px', display: 'flex', justifyContent: 'center' }}>
                                <UserIcon size={64} className="text-primary" />
                            </div>
                            <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '12px' }}>Edit Your Profile</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '16px' }}>
                                Update your personal info, skills, and mentorship settings to get the most out of AlumniConnect.
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <Link href="/profile" className="btn btn-primary" style={{ padding: '16px 48px', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    Go to Profile Settings <ChevronRight size={18} />
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
