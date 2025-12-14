'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Job {
    _id: string;
    title: string;
    company: string;
    description: string;
    location: string;
    type: string;
    skills: string[];
    salary?: string;
    deadline: string;
    applicationLink: string;
}

export default function JobsPage() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await fetch('/api/jobs');
            if (res.ok) {
                const data = await res.json();
                setJobs(data.jobs || []);
            }
        } catch (error) {
            console.error('Error fetching jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredJobs = filter === 'all'
        ? jobs
        : jobs.filter(j => j.type === filter);

    const getTypeLabel = (type: string) => {
        switch (type) {
            case 'fulltime': return 'Full-time';
            case 'internship': return 'Internship';
            case 'parttime': return 'Part-time';
            default: return type;
        }
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'fulltime': return '#10B981';
            case 'internship': return '#3B82F6';
            case 'parttime': return '#F59E0B';
            default: return '#6B7280';
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            {/* Header */}
            <header style={{
                background: 'white',
                borderBottom: '1px solid var(--border)',
                padding: '16px 0'
            }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Link href="/" style={{ fontSize: '24px', fontWeight: 800, color: 'var(--primary)', textDecoration: 'none' }}>
                        Alumni<span style={{ color: 'var(--text-primary)' }}>Connect</span>
                    </Link>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <Link href="/dashboard" className="btn btn-secondary">Dashboard</Link>
                        <Link href="/login" className="btn btn-primary">Sign In</Link>
                    </div>
                </div>
            </header>

            <main className="container" style={{ padding: '48px 24px' }}>
                <div style={{ marginBottom: '32px' }}>
                    <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>💼 Job Board</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
                        Explore job opportunities and internships posted by alumni.
                    </p>
                </div>

                {/* Filters */}
                <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
                    {['all', 'fulltime', 'internship', 'parttime'].map((type) => (
                        <button
                            key={type}
                            onClick={() => setFilter(type)}
                            className={filter === type ? 'btn btn-primary' : 'btn btn-secondary'}
                        >
                            {type === 'all' ? 'All Jobs' : getTypeLabel(type)}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '48px' }}>
                        <p style={{ color: 'var(--text-secondary)' }}>Loading jobs...</p>
                    </div>
                ) : filteredJobs.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {filteredJobs.map((job) => (
                            <div key={job._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                        <h3 style={{ fontSize: '18px', fontWeight: 700 }}>{job.title}</h3>
                                        <span style={{
                                            padding: '4px 12px',
                                            borderRadius: '20px',
                                            fontSize: '12px',
                                            fontWeight: 600,
                                            background: `${getTypeColor(job.type)}20`,
                                            color: getTypeColor(job.type)
                                        }}>
                                            {getTypeLabel(job.type)}
                                        </span>
                                    </div>
                                    <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                                        🏢 {job.company} • 📍 {job.location}
                                        {job.salary && ` • 💰 ${job.salary}`}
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
                                    <a
                                        href={job.applicationLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary"
                                        style={{ padding: '8px 16px', fontSize: '13px' }}
                                    >
                                        Apply Now →
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="card" style={{ textAlign: 'center', padding: '64px' }}>
                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>💼</div>
                        <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>No Jobs Found</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            {filter !== 'all' ? `No ${getTypeLabel(filter).toLowerCase()} positions available. Try a different filter.` : 'No jobs posted yet. Check back later!'}
                        </p>
                    </div>
                )}
            </main>
        </div>
    );
}
