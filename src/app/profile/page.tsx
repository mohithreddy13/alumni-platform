'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
    ArrowLeft,
    LogOut,
    GraduationCap,
    BookOpen,
    Calendar,
    User,
    Briefcase,
    Target,
    Handshake,
    MapPin,
    Loader2,
    Check,
    X,
    ChevronDown,
    Save
} from 'lucide-react';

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

function ProfileContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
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

        const tab = searchParams.get('tab');
        if (tab) {
            setActiveSection(tab);
        }

        fetchProfile(JSON.parse(userData).id, token);
    }, [router, searchParams]);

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
                    <Loader2 className="animate-spin text-primary" size={48} style={{ margin: '0 auto 16px' }} />
                    <p style={{ color: 'var(--text-secondary)' }}>Loading your profile...</p>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            {/* Header */}
            <header style={{
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid var(--border)',
                padding: '16px 0',
                position: 'sticky',
                top: 0,
                zIndex: 100
            }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px', maxWidth: '1200px', margin: '0 auto' }}>
                    <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
                        <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>A</div>
                        <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                            Alumni<span style={{ color: 'var(--primary)' }}>Connect</span>
                        </span>
                    </Link>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                        <Link href="/dashboard" className="btn btn-secondary" style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <ArrowLeft size={16} /> Dashboard
                        </Link>
                        <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <LogOut size={16} /> Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="container animate-fadeIn" style={{ padding: '40px 24px', maxWidth: '1000px', margin: '0 auto' }}>
                {/* Profile Header */}
                <div style={{
                    background: 'linear-gradient(135deg, var(--primary) 0%, #4F46E5 100%)',
                    borderRadius: '24px',
                    padding: '40px',
                    color: 'white',
                    marginBottom: '32px',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-lg)'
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

                    <div style={{ display: 'flex', alignItems: 'center', gap: '32px', position: 'relative' }}>
                        <div style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '32px',
                            background: 'rgba(255,255,255,0.2)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '48px',
                            fontWeight: 700,
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255,255,255,0.3)',
                            boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
                        }}>
                            {user?.name?.[0]?.toUpperCase()}
                        </div>
                        <div>
                            <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px', letterSpacing: '-0.02em' }}>{user?.name}</h1>
                            <p style={{ opacity: 0.9, fontSize: '16px', marginBottom: '16px' }}>{user?.email}</p>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                <span style={{
                                    background: 'rgba(255,255,255,0.2)',
                                    padding: '6px 14px',
                                    borderRadius: '12px',
                                    fontSize: '13px',
                                    fontWeight: 600,
                                    textTransform: 'capitalize',
                                    backdropFilter: 'blur(4px)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px'
                                }}>
                                    <GraduationCap size={14} /> {user?.role}
                                </span>
                                {user?.department && (
                                    <span style={{
                                        background: 'rgba(255,255,255,0.2)',
                                        padding: '6px 14px',
                                        borderRadius: '12px',
                                        fontSize: '13px',
                                        fontWeight: 600,
                                        backdropFilter: 'blur(4px)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px'
                                    }}>
                                        <BookOpen size={14} /> {user?.department}
                                    </span>
                                )}
                                {user?.graduationYear && (
                                    <span style={{
                                        background: 'rgba(255,255,255,0.2)',
                                        padding: '6px 14px',
                                        borderRadius: '12px',
                                        fontSize: '13px',
                                        fontWeight: 600,
                                        backdropFilter: 'blur(4px)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px'
                                    }}>
                                        <Calendar size={14} /> Class of {user?.graduationYear}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Success/Error Message */}
                {message.text && (
                    <div className="animate-slideIn" style={{
                        background: message.type === 'success' ? 'var(--success)' : 'var(--error)',
                        color: 'white',
                        padding: '16px 24px',
                        borderRadius: '12px',
                        marginBottom: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontSize: '15px',
                        fontWeight: 600,
                        boxShadow: 'var(--shadow-md)'
                    }}>
                        {message.type === 'success' ? <Check size={20} /> : <X size={20} />}
                        {message.text}
                    </div>
                )}

                {/* Navigation Tabs */}
                <div style={{
                    display: 'flex',
                    gap: '4px',
                    marginBottom: '32px',
                    background: 'white',
                    padding: '6px',
                    borderRadius: '16px',
                    boxShadow: 'var(--shadow-sm)',
                    border: '1px solid var(--border)'
                }}>
                    {[
                        { id: 'personal', label: 'Info & Bio', icon: <User size={18} /> },
                        { id: 'professional', label: 'Professional', icon: <Briefcase size={18} /> },
                        { id: 'skills', label: 'Skills', icon: <Target size={18} /> },
                        { id: 'mentorship', label: 'Mentorship', icon: <Handshake size={18} /> }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveSection(tab.id)}
                            style={{
                                flex: 1,
                                padding: '12px 16px',
                                border: 'none',
                                borderRadius: '12px',
                                background: activeSection === tab.id ? 'var(--surface-alt)' : 'transparent',
                                color: activeSection === tab.id ? 'var(--primary)' : 'var(--text-secondary)',
                                fontWeight: activeSection === tab.id ? 700 : 600,
                                fontSize: '14px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px'
                            }}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    <div className="card" style={{ padding: '40px' }}>
                        {activeSection === 'personal' && (
                            <div className="animate-fadeIn">
                                <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-primary)' }}>
                                    <User className="text-primary" /> Personal Information
                                </h2>
                                <div className="grid-2" style={{ gap: '24px' }}>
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
                                        <div style={{ position: 'relative' }}>
                                            <select
                                                className="form-input"
                                                value={formData.department}
                                                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                                style={{ appearance: 'none', background: 'white' }}
                                            >
                                                <option value="">Select Department</option>
                                                {departments.map(d => <option key={d} value={d}>{d}</option>)}
                                            </select>
                                            <ChevronDown size={16} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-tertiary)' }} />
                                        </div>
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
                            </div>
                        )}

                        {activeSection === 'professional' && (
                            <div className="animate-fadeIn">
                                <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-primary)' }}>
                                    <Briefcase className="text-primary" /> Professional Details
                                </h2>
                                <div className="grid-2" style={{ gap: '24px' }}>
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
                                </div>
                            </div>
                        )}

                        {activeSection === 'skills' && (
                            <div className="animate-fadeIn">
                                <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-primary)' }}>
                                    <Target className="text-primary" /> Skills & Interests
                                </h2>
                                <div className="form-group">
                                    <label className="form-label">Skills</label>
                                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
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
                                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '16px' }}>
                                            {formData.skills.split(',').map((skill, i) => skill.trim() && (
                                                <span key={i} className="badge badge-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                                                    {skill.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="form-group" style={{ marginTop: '32px' }}>
                                    <label className="form-label">Interests</label>
                                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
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
                                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '16px' }}>
                                            {formData.interests.split(',').map((interest, i) => interest.trim() && (
                                                <span key={i} className="badge badge-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                                                    {interest.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeSection === 'mentorship' && (
                            <div className="animate-fadeIn">
                                <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-primary)' }}>
                                    <Handshake className="text-primary" /> Mentorship Settings
                                </h2>
                                <div style={{
                                    background: formData.availableForMentorship ? 'rgba(34, 197, 94, 0.05)' : 'var(--surface-alt)',
                                    borderRadius: '20px',
                                    padding: '32px',
                                    border: formData.availableForMentorship ? '2px solid var(--success)' : '1px solid var(--border)',
                                    transition: 'all 0.3s ease'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                                        <div
                                            onClick={() => setFormData({ ...formData, availableForMentorship: !formData.availableForMentorship })}
                                            style={{
                                                width: '64px',
                                                height: '36px',
                                                borderRadius: '20px',
                                                background: formData.availableForMentorship ? 'var(--success)' : 'var(--text-tertiary)',
                                                position: 'relative',
                                                cursor: 'pointer',
                                                transition: 'background 0.2s ease',
                                                flexShrink: 0
                                            }}
                                        >
                                            <div style={{
                                                width: '28px',
                                                height: '28px',
                                                borderRadius: '50%',
                                                background: 'white',
                                                position: 'absolute',
                                                top: '4px',
                                                left: formData.availableForMentorship ? '32px' : '4px',
                                                transition: 'all 0.2s cubic-bezier(0.4, 0.0, 0.2, 1)',
                                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                            }} />
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)' }}>
                                                Available for Mentorship
                                            </h3>
                                            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                                {formData.availableForMentorship
                                                    ? "You're visible to students looking for mentors. They can send you mentorship requests based on skill matching."
                                                    : "Enable this to help students and juniors in their career journey. Your profile will appear in mentor recommendations."
                                                }
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {formData.availableForMentorship && (
                                    <div style={{ marginTop: '24px', padding: '24px', background: 'var(--surface-alt)', borderRadius: '16px' }}>
                                        <h4 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '16px', color: 'var(--text-primary)' }}>
                                            💡 Tips for better mentorship matching:
                                        </h4>
                                        <ul style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '24px' }}>
                                            <li style={{ marginBottom: '8px' }}>Add detailed skills to help match with relevant students</li>
                                            <li style={{ marginBottom: '8px' }}>Write a compelling bio about your career journey</li>
                                            <li style={{ marginBottom: '8px' }}>Keep your current position and company updated</li>
                                            <li>Add interests to connect with like-minded individuals</li>
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Save Button */}
                        <div style={{ marginTop: '40px', display: 'flex', gap: '16px', justifyContent: 'flex-end', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
                            <Link href="/dashboard" className="btn btn-secondary" style={{ padding: '14px 28px' }}>
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={saving}
                                style={{ padding: '14px 40px', minWidth: '180px' }}
                            >
                                {saving ? (
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Loader2 size={18} className="animate-spin" />
                                        Saving...
                                    </span>
                                ) : (
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Save size={18} /> Save Changes
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>
                </form>

                {/* Profile Completion Status */}
                <div className="card" style={{ marginTop: '24px', padding: '32px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', color: 'var(--text-primary)' }}>📊 Profile Completion</h3>
                    <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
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
                                    height: '10px',
                                    borderRadius: '5px',
                                    background: item.filled ? 'var(--primary)' : 'var(--surface-alt)',
                                    transition: 'all 0.3s ease'
                                }}
                                title={item.label}
                            />
                        ))}
                    </div>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                        Complete your profile to get better mentor matches and visibility.
                    </p>
                </div>
            </main>

            <style jsx global>{`
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
            animation: fadeIn 0.4s cubic-bezier(0.4, 0.0, 0.2, 1);
        }
      `}</style>
        </div>
    );
}

export default function ProfilePage() {
    return (
        <Suspense fallback={
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background)' }}>
                <div style={{ textAlign: 'center' }}>
                    <Loader2 className="animate-spin text-primary" size={48} style={{ margin: '0 auto 16px' }} />
                    <p style={{ color: 'var(--text-secondary)' }}>Loading profile...</p>
                </div>
            </div>
        }>
            <ProfileContent />
        </Suspense>
    );
}
