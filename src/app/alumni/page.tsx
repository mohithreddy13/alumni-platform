'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Alumni {
    _id: string;
    name: string;
    email: string;
    graduationYear?: number;
    department?: string;
    currentPosition?: string;
    company?: string;
    skills: string[];
    availableForMentorship: boolean;
}

export default function AlumniPage() {
    const [alumni, setAlumni] = useState<Alumni[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('all');

    const departments = [
        'Computer Science',
        'Information Technology',
        'Electronics',
        'Mechanical',
        'Civil',
        'Electrical',
        'MBA'
    ];

    useEffect(() => {
        fetchAlumni();
    }, []);

    const fetchAlumni = async () => {
        try {
            const res = await fetch('/api/alumni');
            if (res.ok) {
                const data = await res.json();
                setAlumni(data.alumni || []);
            }
        } catch (error) {
            console.error('Error fetching alumni:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredAlumni = alumni.filter(a => {
        const matchesSearch = a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            a.currentPosition?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            a.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            a.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesDepartment = departmentFilter === 'all' || a.department === departmentFilter;

        return matchesSearch && matchesDepartment;
    });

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
                    <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>👥 Alumni Directory</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
                        Connect with alumni from your institution.
                    </p>
                </div>

                {/* Search and Filters */}
                <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', flexWrap: 'wrap' }}>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Search by name, position, company, or skills..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ flex: 1, minWidth: '300px' }}
                    />
                    <select
                        className="form-input"
                        value={departmentFilter}
                        onChange={(e) => setDepartmentFilter(e.target.value)}
                        style={{ width: '200px' }}
                    >
                        <option value="all">All Departments</option>
                        {departments.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '48px' }}>
                        <p style={{ color: 'var(--text-secondary)' }}>Loading alumni...</p>
                    </div>
                ) : filteredAlumni.length > 0 ? (
                    <div className="grid-3">
                        {filteredAlumni.map((person) => (
                            <div key={person._id} className="card">
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                                    <div className="avatar avatar-lg" style={{ flexShrink: 0 }}>
                                        {person.name?.[0]}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                            <h3 style={{ fontSize: '16px', fontWeight: 700 }}>{person.name}</h3>
                                            {person.availableForMentorship && (
                                                <span style={{ fontSize: '12px', padding: '2px 8px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--secondary)' }}>
                                                    🎓 Mentor
                                                </span>
                                            )}
                                        </div>
                                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                            {person.currentPosition && person.company
                                                ? `${person.currentPosition} at ${person.company}`
                                                : person.department || 'Alumni'}
                                        </p>
                                        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                                            🎓 {person.department} • Class of {person.graduationYear}
                                        </div>
                                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                            {person.skills?.slice(0, 3).map((skill, i) => (
                                                <span key={i} className="badge badge-primary" style={{ fontSize: '11px' }}>{skill}</span>
                                            ))}
                                            {person.skills?.length > 3 && (
                                                <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                                                    +{person.skills.length - 3} more
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                                    <Link href={`/alumni/${person._id}`} className="btn btn-outline" style={{ width: '100%', padding: '8px', fontSize: '13px', display: 'block', textAlign: 'center', textDecoration: 'none' }}>
                                        View Profile
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="card" style={{ textAlign: 'center', padding: '64px' }}>
                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>👥</div>
                        <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>No Alumni Found</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            {searchTerm || departmentFilter !== 'all'
                                ? 'No alumni match your search criteria. Try different filters.'
                                : 'No alumni registered yet. Be the first to join!'}
                        </p>
                    </div>
                )}
            </main>
        </div>
    );
}
