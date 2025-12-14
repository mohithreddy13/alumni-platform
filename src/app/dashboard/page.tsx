'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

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
                    <div style={{ fontSize: '32px', marginBottom: '16px' }}>⏳</div>
                    <p style={{ color: 'var(--text-secondary)' }}>Loading your dashboard...</p>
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
                width: '260px',
                background: 'white',
                borderRight: '1px solid var(--border)',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column'
            }}>
                <Link href="/" style={{ fontSize: '24px', fontWeight: 800, color: 'var(--primary)', textDecoration: 'none', marginBottom: '40px' }}>
                    Alumni<span style={{ color: 'var(--text-primary)' }}>Connect</span>
                </Link>

                <nav style={{ flex: 1 }}>
                    {[
                        { id: 'overview', icon: '📊', label: 'Overview' },
                        { id: 'mentorship', icon: '🤝', label: 'Mentorship' },
                        { id: 'events', icon: '📅', label: 'Events' },
                        { id: 'jobs', icon: '💼', label: 'Jobs' },
                        { id: 'alumni', icon: '👥', label: 'Alumni Directory' },
                        { id: 'profile', icon: '👤', label: 'My Profile' }
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                width: '100%',
                                padding: '12px 16px',
                                border: 'none',
                                borderRadius: '10px',
                                background: activeTab === item.id ? 'rgba(79, 70, 229, 0.1)' : 'transparent',
                                color: activeTab === item.id ? 'var(--primary)' : 'var(--text-secondary)',
                                fontWeight: activeTab === item.id ? 600 : 500,
                                fontSize: '14px',
                                cursor: 'pointer',
                                marginBottom: '4px',
                                textAlign: 'left'
                            }}
                        >
                            <span>{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                        <div className="avatar">{user?.name?.[0]}</div>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '14px' }}>{user?.name}</div>
                            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{user?.role}</div>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            width: '100%',
                            padding: '10px 16px',
                            border: '1px solid var(--border)',
                            borderRadius: '8px',
                            background: 'transparent',
                            color: 'var(--text-secondary)',
                            fontSize: '14px',
                            cursor: 'pointer'
                        }}
                    >
                        🚪 Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ marginLeft: '260px', padding: '32px' }}>
                {activeTab === 'overview' && (
                    <>
                        <div style={{ marginBottom: '32px' }}>
                            <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>
                                Welcome back, {user?.name?.split(' ')[0]}! 👋
                            </h1>
                            <p style={{ color: 'var(--text-secondary)' }}>
                                Here&apos;s what&apos;s happening in your alumni network today.
                            </p>
                        </div>

                        {/* Stats Cards */}
                        <div className="grid-4" style={{ marginBottom: '32px' }}>
                            {[
                                { label: 'Active Alumni', value: '5,234', icon: '👥', color: 'var(--primary)' },
                                { label: 'Mentorships', value: '523', icon: '🤝', color: 'var(--secondary)' },
                                { label: 'Open Jobs', value: '156', icon: '💼', color: 'var(--accent)' },
                                { label: 'Events', value: '24', icon: '📅', color: '#8B5CF6' }
                            ].map((stat, i) => (
                                <div key={i} className="card" style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>{stat.icon}</div>
                                    <div style={{ fontSize: '32px', fontWeight: 800, color: stat.color }}>{stat.value}</div>
                                    <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* Recent Events and Jobs */}
                        <div className="grid-2">
                            <div className="card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Upcoming Events</h2>
                                    <Link href="/events" style={{ color: 'var(--primary)', fontSize: '14px', textDecoration: 'none' }}>
                                        View All →
                                    </Link>
                                </div>
                                {events.length > 0 ? events.map((event) => (
                                    <div key={event._id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                                        <div style={{ fontWeight: 600, fontSize: '14px' }}>{event.title}</div>
                                        <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '4px' }}>
                                            📅 {new Date(event.date).toLocaleDateString()} • {event.location}
                                        </div>
                                    </div>
                                )) : (
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>No upcoming events</p>
                                )}
                            </div>

                            <div className="card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Recent Jobs</h2>
                                    <Link href="/jobs" style={{ color: 'var(--primary)', fontSize: '14px', textDecoration: 'none' }}>
                                        View All →
                                    </Link>
                                </div>
                                {jobs.length > 0 ? jobs.map((job) => (
                                    <div key={job._id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                                        <div style={{ fontWeight: 600, fontSize: '14px' }}>{job.title}</div>
                                        <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '4px' }}>
                                            🏢 {job.company} • {job.location}
                                        </div>
                                    </div>
                                )) : (
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>No job postings yet</p>
                                )}
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'mentorship' && (
                    <>
                        <div style={{ marginBottom: '32px' }}>
                            <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>
                                🤖 AI Mentorship Matching
                            </h1>
                            <p style={{ color: 'var(--text-secondary)' }}>
                                Find the perfect mentor based on your skills and interests.
                            </p>
                        </div>

                        {user?.role === 'student' ? (
                            <div className="grid-2">
                                {mentorMatches.length > 0 ? mentorMatches.map((match, i) => (
                                    <div key={i} className="card">
                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                                            <div className="avatar avatar-lg">{match.mentor.name?.[0]}</div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                    <div>
                                                        <h3 style={{ fontSize: '18px', fontWeight: 700 }}>{match.mentor.name}</h3>
                                                        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                                                            {match.mentor.currentPosition} at {match.mentor.company}
                                                        </p>
                                                    </div>
                                                    <div className={`match-score ${match.matchScore >= 0.7 ? 'match-excellent' : match.matchScore >= 0.4 ? 'match-good' : 'match-moderate'}`}>
                                                        ✨ {Math.round(match.matchScore * 100)}% Match
                                                    </div>
                                                </div>
                                                <div style={{ marginTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                                    {match.mentor.skills?.slice(0, 4).map((skill, j) => (
                                                        <span key={j} className="badge badge-primary">{skill}</span>
                                                    ))}
                                                </div>
                                                <div style={{ marginTop: '12px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                                                    {match.matchReasons.slice(0, 2).join(' • ')}
                                                </div>
                                                <button className="btn btn-primary" style={{ marginTop: '16px', padding: '10px 20px' }}>
                                                    Request Mentorship
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '48px' }}>
                                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
                                        <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>No Matches Found Yet</h3>
                                        <p style={{ color: 'var(--text-secondary)' }}>Complete your profile with skills and interests to get matched with mentors.</p>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="card" style={{ textAlign: 'center', padding: '48px' }}>
                                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎓</div>
                                <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>Become a Mentor</h3>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
                                    Share your experience and help students grow in their careers.
                                </p>
                                <button className="btn btn-primary" style={{ padding: '14px 32px' }}>
                                    Enable Mentorship
                                </button>
                            </div>
                        )}
                    </>
                )}

                {activeTab === 'events' && (
                    <>
                        <div style={{ marginBottom: '32px' }}>
                            <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>📅 Events</h1>
                            <p style={{ color: 'var(--text-secondary)' }}>Discover and join alumni events, webinars, and networking sessions.</p>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
                            {['all', 'reunion', 'webinar', 'networking', 'workshop'].map((type) => (
                                <button key={type} onClick={() => setEventFilter(type)} className={eventFilter === type ? 'btn btn-primary' : 'btn btn-secondary'} style={{ textTransform: 'capitalize' }}>
                                    {type === 'all' ? 'All Events' : type}
                                </button>
                            ))}
                        </div>
                        <div className="grid-3">
                            {(eventFilter === 'all' ? allEvents : allEvents.filter(e => e.type === eventFilter)).map((event) => (
                                <div key={event._id} className="card">
                                    <div style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary)', marginBottom: '16px', textTransform: 'capitalize' }}>
                                        {event.type}
                                    </div>
                                    <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>{event.title}</h3>
                                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.6 }}>
                                        {event.description?.slice(0, 100)}...
                                    </p>
                                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                        📅 {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                    </div>
                                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>📍 {event.location}</div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>👥 {event.attendees?.length || 0}/{event.maxCapacity}</span>
                                        <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>Register</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {allEvents.length === 0 && (
                            <div className="card" style={{ textAlign: 'center', padding: '64px' }}>
                                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📅</div>
                                <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>No Events Yet</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Check back later for upcoming events!</p>
                            </div>
                        )}
                    </>
                )}

                {activeTab === 'jobs' && (
                    <>
                        <div style={{ marginBottom: '32px' }}>
                            <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>💼 Job Board</h1>
                            <p style={{ color: 'var(--text-secondary)' }}>Explore job opportunities and internships posted by alumni.</p>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
                            {['all', 'fulltime', 'internship', 'parttime'].map((type) => (
                                <button key={type} onClick={() => setJobFilter(type)} className={jobFilter === type ? 'btn btn-primary' : 'btn btn-secondary'}>
                                    {type === 'all' ? 'All Jobs' : type === 'fulltime' ? 'Full-time' : type === 'internship' ? 'Internship' : 'Part-time'}
                                </button>
                            ))}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {(jobFilter === 'all' ? allJobs : allJobs.filter(j => j.type === jobFilter)).map((job) => (
                                <div key={job._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                            <h3 style={{ fontSize: '18px', fontWeight: 700 }}>{job.title}</h3>
                                            <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, background: job.type === 'fulltime' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)', color: job.type === 'fulltime' ? 'var(--secondary)' : 'var(--accent)' }}>
                                                {job.type === 'fulltime' ? 'Full-time' : job.type === 'internship' ? 'Internship' : 'Part-time'}
                                            </span>
                                        </div>
                                        <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                                            🏢 {job.company} • 📍 {job.location}{job.salary && ` • 💰 ${job.salary}`}
                                        </div>
                                        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px', lineHeight: 1.6 }}>
                                            {job.description?.slice(0, 150)}...
                                        </p>
                                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                            {job.skills?.slice(0, 5).map((skill, i) => (
                                                <span key={i} className="badge badge-primary">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right', minWidth: '120px' }}>
                                        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                                            Deadline: {new Date(job.deadline).toLocaleDateString()}
                                        </div>
                                        <a href={job.applicationLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                                            Apply Now →
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {allJobs.length === 0 && (
                            <div className="card" style={{ textAlign: 'center', padding: '64px' }}>
                                <div style={{ fontSize: '48px', marginBottom: '16px' }}>💼</div>
                                <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>No Jobs Posted Yet</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Check back later for job opportunities!</p>
                            </div>
                        )}
                    </>
                )}

                {activeTab === 'alumni' && (
                    <>
                        <div style={{ marginBottom: '32px' }}>
                            <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>👥 Alumni Directory</h1>
                            <p style={{ color: 'var(--text-secondary)' }}>Connect with alumni from your institution.</p>
                        </div>
                        <div style={{ marginBottom: '24px' }}>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Search by name, position, company, or skills..."
                                value={alumniSearch}
                                onChange={(e) => setAlumniSearch(e.target.value)}
                                style={{ maxWidth: '500px' }}
                            />
                        </div>
                        <div className="grid-3">
                            {alumni.filter(a =>
                                alumniSearch === '' ||
                                a.name.toLowerCase().includes(alumniSearch.toLowerCase()) ||
                                a.currentPosition?.toLowerCase().includes(alumniSearch.toLowerCase()) ||
                                a.company?.toLowerCase().includes(alumniSearch.toLowerCase()) ||
                                a.skills.some(s => s.toLowerCase().includes(alumniSearch.toLowerCase()))
                            ).map((person) => (
                                <div key={person._id} className="card">
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                                        <div className="avatar avatar-lg" style={{ flexShrink: 0 }}>{person.name?.[0]}</div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                                <h3 style={{ fontSize: '16px', fontWeight: 700 }}>{person.name}</h3>
                                                {person.availableForMentorship && (
                                                    <span style={{ fontSize: '12px', padding: '2px 8px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--secondary)' }}>🎓 Mentor</span>
                                                )}
                                            </div>
                                            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                                {person.currentPosition && person.company ? `${person.currentPosition} at ${person.company}` : person.department || 'Alumni'}
                                            </p>
                                            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                                                🎓 {person.department} • Class of {person.graduationYear}
                                            </div>
                                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                                {person.skills?.slice(0, 3).map((skill, i) => (
                                                    <span key={i} className="badge badge-primary" style={{ fontSize: '11px' }}>{skill}</span>
                                                ))}
                                                {person.skills?.length > 3 && <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>+{person.skills.length - 3} more</span>}
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                                        <button className="btn btn-outline" style={{ width: '100%', padding: '8px', fontSize: '13px' }}>View Profile</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {alumni.length === 0 && (
                            <div className="card" style={{ textAlign: 'center', padding: '64px' }}>
                                <div style={{ fontSize: '48px', marginBottom: '16px' }}>👥</div>
                                <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>No Alumni Found</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Be the first to join!</p>
                            </div>
                        )}
                    </>
                )}

                {activeTab === 'profile' && (
                    <div>
                        <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '24px' }}>👤 My Profile</h1>
                        <div className="card" style={{ textAlign: 'center', padding: '48px' }}>
                            <div style={{ fontSize: '48px', marginBottom: '16px' }}>✏️</div>
                            <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>Edit Your Profile</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
                                Update your personal info, skills, and mentorship settings.
                            </p>
                            <Link href="/profile" className="btn btn-primary" style={{ padding: '14px 32px' }}>
                                Go to Profile Settings →
                            </Link>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
