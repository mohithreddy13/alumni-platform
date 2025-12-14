'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface UserProfile {
    _id: string;
    name: string;
    email: string;
    role: string;
    graduationYear?: number;
    department?: string;
    skills: string[];
    interests: string[];
    currentPosition?: string;
    company?: string;
    location?: string;
    bio?: string;
    linkedIn?: string;
    availableForMentorship: boolean;
}

export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [activeSection, setActiveSection] = useState('personal');

    const [formData, setFormData] = useState({
        name: '',
        graduationYear: '',
        department: '',
        currentPosition: '',
        company: '',
        location: '',
        bio: '',
        linkedIn: '',
        skills: '',
        interests: '',
        availableForMentorship: false
    });

    const departments = [
        'Computer Science',
        'Information Technology',
        'Electronics',
        'Mechanical',
        'Civil',
        'Electrical',
        'Chemical',
        'Biotechnology',
        'MBA',
        'Other'
    ];

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');

        if (!token || !userData) {
            router.push('/login');
            return;
        }

        fetchProfile(JSON.parse(userData).id, token);
    }, [router]);

    const fetchProfile = async (userId: string, token: string) => {
        try {
            const res = await fetch(`/api/alumni/${userId}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                const data = await res.json();
                const profile = data.alumni;
                setUser(profile);
                setFormData({
                    name: profile.name || '',
                    graduationYear: profile.graduationYear?.toString() || '',
                    department: profile.department || '',
                    currentPosition: profile.currentPosition || '',
                    company: profile.company || '',
                    location: profile.location || '',
                    bio: profile.bio || '',
                    linkedIn: profile.linkedIn || '',
                    skills: profile.skills?.join(', ') || '',
                    interests: profile.interests?.join(', ') || '',
                    availableForMentorship: profile.availableForMentorship || false
                });
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`/api/alumni/${user?._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: formData.name,
                    graduationYear: formData.graduationYear ? parseInt(formData.graduationYear) : null,
                    department: formData.department,
                    currentPosition: formData.currentPosition,
                    company: formData.company,
                    location: formData.location,
                    bio: formData.bio,
                    linkedIn: formData.linkedIn,
                    skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
                    interests: formData.interests.split(',').map(s => s.trim()).filter(Boolean),
                    availableForMentorship: formData.availableForMentorship
                })
            });

            if (res.ok) {
                setMessage({ type: 'success', text: 'Profile updated successfully!' });
                // Update local storage
                const userData = JSON.parse(localStorage.getItem('user') || '{}');
                userData.name = formData.name;
                localStorage.setItem('user', JSON.stringify(userData));
            } else {
                throw new Error('Failed to update profile');
            }
        } catch (error) {
            console.error('Error updating profile:', error);
            setMessage({ type: 'error', text: 'Failed to update profile. Please try again.' });
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.push('/');
    };

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background)' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '40px', marginBottom: '16px' }}>⏳</div>
                    <p style={{ color: 'var(--text-secondary)' }}>Loading your profile...</p>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            {/* Header */}
            <header style={{
                background: 'white',
                borderBottom: '1px solid var(--border)',
                padding: '16px 0',
                position: 'sticky',
                top: 0,
                zIndex: 100
            }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Link href="/" style={{ fontSize: '24px', fontWeight: 800, color: 'var(--primary)', textDecoration: 'none' }}>
                        Alumni<span style={{ color: 'var(--text-primary)' }}>Connect</span>
                    </Link>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                        <Link href="/dashboard" className="btn btn-secondary">← Dashboard</Link>
                        <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '10px 20px' }}>
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="container" style={{ padding: '48px 24px', maxWidth: '1000px' }}>
                {/* Profile Header */}
                <div style={{
                    background: 'linear-gradient(135deg, var(--primary) 0%, #8B5CF6 100%)',
                    borderRadius: '24px',
                    padding: '40px',
                    color: 'white',
                    marginBottom: '32px',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        position: 'absolute',
                        top: '-50px',
                        right: '-50px',
                        width: '200px',
                        height: '200px',
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: '50%'
                    }} />
                    <div style={{
                        position: 'absolute',
                        bottom: '-30px',
                        left: '30%',
                        width: '100px',
                        height: '100px',
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '50%'
                    }} />

                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px', position: 'relative' }}>
                        <div style={{
                            width: '100px',
                            height: '100px',
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.2)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '40px',
                            fontWeight: 700,
                            backdropFilter: 'blur(10px)',
                            border: '3px solid rgba(255,255,255,0.3)'
                        }}>
                            {user?.name?.[0]?.toUpperCase()}
                        </div>
                        <div>
                            <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '4px' }}>{user?.name}</h1>
                            <p style={{ opacity: 0.9, fontSize: '15px' }}>{user?.email}</p>
                            <div style={{ display: 'flex', gap: '12px', marginTop: '12px', flexWrap: 'wrap' }}>
                                <span style={{
                                    background: 'rgba(255,255,255,0.2)',
                                    padding: '6px 14px',
                                    borderRadius: '20px',
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    textTransform: 'capitalize'
                                }}>
                                    🎓 {user?.role}
                                </span>
                                {user?.department && (
                                    <span style={{
                                        background: 'rgba(255,255,255,0.2)',
                                        padding: '6px 14px',
                                        borderRadius: '20px',
                                        fontSize: '13px',
                                        fontWeight: 500
                                    }}>
                                        📚 {user?.department}
                                    </span>
                                )}
                                {user?.graduationYear && (
                                    <span style={{
                                        background: 'rgba(255,255,255,0.2)',
                                        padding: '6px 14px',
                                        borderRadius: '20px',
                                        fontSize: '13px',
                                        fontWeight: 500
                                    }}>
                                        🗓️ Class of {user?.graduationYear}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Success/Error Message */}
                {message.text && (
                    <div style={{
                        background: message.type === 'success' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        color: message.type === 'success' ? '#22C55E' : '#EF4444',
                        padding: '16px 20px',
                        borderRadius: '12px',
                        marginBottom: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontSize: '14px',
                        fontWeight: 500
                    }}>
                        <span>{message.type === 'success' ? '✅' : '❌'}</span>
                        {message.text}
                    </div>
                )}

                {/* Navigation Tabs */}
                <div style={{
                    display: 'flex',
                    gap: '8px',
                    marginBottom: '32px',
                    background: 'white',
                    padding: '8px',
                    borderRadius: '16px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                }}>
                    {[
                        { id: 'personal', label: '👤 Personal Info', icon: '👤' },
                        { id: 'professional', label: '💼 Professional', icon: '💼' },
                        { id: 'skills', label: '🎯 Skills & Interests', icon: '🎯' },
                        { id: 'mentorship', label: '🤝 Mentorship', icon: '🤝' }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveSection(tab.id)}
                            style={{
                                flex: 1,
                                padding: '14px 20px',
                                border: 'none',
                                borderRadius: '12px',
                                background: activeSection === tab.id ? 'var(--primary)' : 'transparent',
                                color: activeSection === tab.id ? 'white' : 'var(--text-secondary)',
                                fontWeight: 600,
                                fontSize: '14px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    <div className="card" style={{ padding: '32px' }}>
                        {activeSection === 'personal' && (
                            <>
                                <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    👤 Personal Information
                                </h2>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                    <div className="form-group">
                                        <label className="form-label">Full Name *</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Graduation Year</label>
                                        <input
                                            type="number"
                                            className="form-input"
                                            min="1950"
                                            max="2030"
                                            value={formData.graduationYear}
                                            onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                                            placeholder="e.g., 2020"
                                        />
                                    </div>
                                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                        <label className="form-label">Department</label>
                                        <select
                                            className="form-input"
                                            value={formData.department}
                                            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                        >
                                            <option value="">Select Department</option>
                                            {departments.map(d => <option key={d} value={d}>{d}</option>)}
                                        </select>
                                    </div>
                                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                        <label className="form-label">Location</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            value={formData.location}
                                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                            placeholder="e.g., San Francisco, CA"
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {activeSection === 'professional' && (
                            <>
                                <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    💼 Professional Details
                                </h2>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                    <div className="form-group">
                                        <label className="form-label">Current Position</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            value={formData.currentPosition}
                                            onChange={(e) => setFormData({ ...formData, currentPosition: e.target.value })}
                                            placeholder="e.g., Software Engineer"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Company</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            value={formData.company}
                                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                            placeholder="e.g., Google"
                                        />
                                    </div>
                                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                        <label className="form-label">LinkedIn Profile</label>
                                        <input
                                            type="url"
                                            className="form-input"
                                            value={formData.linkedIn}
                                            onChange={(e) => setFormData({ ...formData, linkedIn: e.target.value })}
                                            placeholder="https://linkedin.com/in/yourprofile"
                                        />
                                    </div>
                                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                        <label className="form-label">Bio</label>
                                        <textarea
                                            className="form-input"
                                            rows={4}
                                            value={formData.bio}
                                            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                            placeholder="Tell us about yourself, your journey, and what you're passionate about..."
                                            style={{ resize: 'none' }}
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {activeSection === 'skills' && (
                            <>
                                <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    🎯 Skills & Interests
                                </h2>
                                <div className="form-group">
                                    <label className="form-label">Skills</label>
                                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                        Enter your skills separated by commas (e.g., Python, Machine Learning, React)
                                    </p>
                                    <textarea
                                        className="form-input"
                                        rows={3}
                                        value={formData.skills}
                                        onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                                        placeholder="Python, JavaScript, React, Node.js, Machine Learning..."
                                        style={{ resize: 'none' }}
                                    />
                                    {formData.skills && (
                                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
                                            {formData.skills.split(',').map((skill, i) => skill.trim() && (
                                                <span key={i} className="badge badge-primary" style={{ padding: '6px 12px' }}>
                                                    {skill.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="form-group" style={{ marginTop: '24px' }}>
                                    <label className="form-label">Interests</label>
                                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                        Enter your interests separated by commas (e.g., AI, Startups, Web Development)
                                    </p>
                                    <textarea
                                        className="form-input"
                                        rows={3}
                                        value={formData.interests}
                                        onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                                        placeholder="Artificial Intelligence, Startups, Open Source, Web3..."
                                        style={{ resize: 'none' }}
                                    />
                                    {formData.interests && (
                                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
                                            {formData.interests.split(',').map((interest, i) => interest.trim() && (
                                                <span key={i} className="badge badge-success" style={{ padding: '6px 12px' }}>
                                                    {interest.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </>
                        )}

                        {activeSection === 'mentorship' && (
                            <>
                                <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    🤝 Mentorship Settings
                                </h2>
                                <div style={{
                                    background: formData.availableForMentorship ? 'rgba(34, 197, 94, 0.1)' : 'var(--background)',
                                    borderRadius: '16px',
                                    padding: '24px',
                                    border: formData.availableForMentorship ? '2px solid rgba(34, 197, 94, 0.3)' : '1px solid var(--border)'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                                        <div
                                            onClick={() => setFormData({ ...formData, availableForMentorship: !formData.availableForMentorship })}
                                            style={{
                                                width: '56px',
                                                height: '32px',
                                                borderRadius: '16px',
                                                background: formData.availableForMentorship ? '#22C55E' : '#E2E8F0',
                                                position: 'relative',
                                                cursor: 'pointer',
                                                transition: 'background 0.2s ease',
                                                flexShrink: 0
                                            }}
                                        >
                                            <div style={{
                                                width: '24px',
                                                height: '24px',
                                                borderRadius: '50%',
                                                background: 'white',
                                                position: 'absolute',
                                                top: '4px',
                                                left: formData.availableForMentorship ? '28px' : '4px',
                                                transition: 'left 0.2s ease',
                                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                            }} />
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>
                                                Available for Mentorship
                                            </h3>
                                            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                                {formData.availableForMentorship
                                                    ? "You're visible to students looking for mentors. They can send you mentorship requests based on skill matching."
                                                    : "Enable this to help students and juniors in their career journey. Your profile will appear in mentor recommendations."
                                                }
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {formData.availableForMentorship && (
                                    <div style={{ marginTop: '24px', padding: '20px', background: 'var(--background)', borderRadius: '12px' }}>
                                        <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px', color: 'var(--text-secondary)' }}>
                                            💡 Tips for better mentorship matching:
                                        </h4>
                                        <ul style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '20px' }}>
                                            <li>Add detailed skills to help match with relevant students</li>
                                            <li>Write a compelling bio about your career journey</li>
                                            <li>Keep your current position and company updated</li>
                                            <li>Add interests to connect with like-minded individuals</li>
                                        </ul>
                                    </div>
                                )}
                            </>
                        )}

                        {/* Save Button */}
                        <div style={{ marginTop: '32px', display: 'flex', gap: '16px', justifyContent: 'flex-end' }}>
                            <Link href="/dashboard" className="btn btn-secondary" style={{ padding: '14px 28px' }}>
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={saving}
                                style={{ padding: '14px 36px', minWidth: '160px' }}
                            >
                                {saving ? (
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span style={{
                                            width: '16px',
                                            height: '16px',
                                            border: '2px solid rgba(255,255,255,0.3)',
                                            borderTopColor: 'white',
                                            borderRadius: '50%',
                                            animation: 'spin 1s linear infinite'
                                        }} />
                                        Saving...
                                    </span>
                                ) : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </form>

                {/* Profile Completion Status */}
                <div className="card" style={{ marginTop: '24px', padding: '24px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>📊 Profile Completion</h3>
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                        {[
                            { filled: !!formData.name, label: 'Name' },
                            { filled: !!formData.department, label: 'Department' },
                            { filled: !!formData.currentPosition, label: 'Position' },
                            { filled: !!formData.skills, label: 'Skills' },
                            { filled: !!formData.bio, label: 'Bio' }
                        ].map((item, i) => (
                            <div
                                key={i}
                                style={{
                                    flex: 1,
                                    height: '8px',
                                    borderRadius: '4px',
                                    background: item.filled ? 'var(--primary)' : 'var(--border)'
                                }}
                                title={item.label}
                            />
                        ))}
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        Complete your profile to get better mentor matches and visibility
                    </p>
                </div>
            </main>

            <style jsx global>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
}
