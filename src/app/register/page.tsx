'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Logo from '@/components/Logo';

function RegisterForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const defaultRole = searchParams.get('role') || 'alumni';

    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: defaultRole,
        graduationYear: '',
        department: '',
        skills: '',
        interests: '',
        currentPosition: '',
        company: '',
        bio: '',
        linkedIn: '',
        github: '',
        subject: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    role: formData.role,
                    graduationYear: formData.graduationYear ? parseInt(formData.graduationYear) : null,
                    department: formData.department,
                    skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
                    interests: formData.interests.split(',').map(s => s.trim()).filter(Boolean),
                    currentPosition: formData.role === 'teacher' ? formData.subject : formData.currentPosition,
                    company: formData.company,
                    bio: formData.bio,
                    linkedIn: formData.linkedIn,
                    github: formData.role === 'student' ? formData.github : undefined
                })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Registration failed');
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            router.push('/dashboard');
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'An error occurred';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(180deg, #F8FAFC 0%, #EEF2FF 100%)',
            padding: '40px 20px'
        }}>
            <div style={{
                background: 'white',
                borderRadius: '24px',
                padding: '48px',
                width: '100%',
                maxWidth: '520px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <Link href="/" style={{ textDecoration: 'none', display: 'inline-block' }}>
                        <Logo />
                    </Link>
                    <h1 style={{ fontSize: '24px', fontWeight: 700, marginTop: '24px', marginBottom: '8px' }}>
                        Create Your Account
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                        Join our alumni network and start connecting
                    </p>
                </div>

                {/* Progress Steps */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '32px' }}>
                    {[1, 2, 3].map((s) => (
                        <div
                            key={s}
                            style={{
                                width: '40px',
                                height: '4px',
                                borderRadius: '2px',
                                background: step >= s ? 'var(--primary)' : 'var(--border)',
                                transition: 'background 0.3s'
                            }}
                        />
                    ))}
                </div>

                {error && (
                    <div style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        color: 'var(--error)',
                        padding: '12px 16px',
                        borderRadius: '10px',
                        marginBottom: '24px',
                        fontSize: '14px'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {step === 1 && (
                        <>
                            <div className="form-group">
                                <label className="form-label">I am a...</label>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                                    {[
                                        { value: 'alumni', label: '🎓 Alumni', desc: 'Graduate' },
                                        { value: 'student', label: '📚 Student', desc: 'Current' },
                                        { value: 'teacher', label: '👨‍🏫 Teacher', desc: 'Faculty' }
                                    ].map((role) => (
                                        <button
                                            key={role.value}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, role: role.value })}
                                            style={{
                                                padding: '16px 12px',
                                                borderRadius: '12px',
                                                border: formData.role === role.value ? '2px solid var(--primary)' : '1px solid var(--border)',
                                                background: formData.role === role.value ? 'rgba(79, 70, 229, 0.05)' : 'white',
                                                cursor: 'pointer',
                                                fontWeight: 600,
                                                color: formData.role === role.value ? 'var(--primary)' : 'var(--text-primary)',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                gap: '4px'
                                            }}
                                        >
                                            <span style={{ fontSize: '15px' }}>{role.label}</span>
                                            <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: 400 }}>{role.desc}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Email Address</label>
                                <input
                                    type="email"
                                    className="form-input"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div className="form-group">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        className="form-input"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Confirm Password</label>
                                    <input
                                        type="password"
                                        className="form-input"
                                        placeholder="••••••••"
                                        value={formData.confirmPassword}
                                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setStep(formData.role === 'teacher' ? 3 : 2)}
                                className="btn btn-primary"
                                style={{ width: '100%', marginTop: '8px', padding: '14px' }}
                            >
                                Continue →
                            </button>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div className="form-group">
                                    <label className="form-label">Graduation Year</label>
                                    <input
                                        type="number"
                                        className="form-input"
                                        placeholder="2024"
                                        min="1950"
                                        max="2030"
                                        value={formData.graduationYear}
                                        onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Department</label>
                                    <select
                                        className="form-input"
                                        value={formData.department}
                                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                    >
                                        <option value="">Select...</option>
                                        {departments.map(d => <option key={d} value={d}>{d}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Skills (comma separated)</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Python, Machine Learning, Data Science"
                                    value={formData.skills}
                                    onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Interests (comma separated)</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="AI, Startups, Web Development"
                                    value={formData.interests}
                                    onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="btn btn-secondary"
                                    style={{ flex: 1, padding: '14px' }}
                                >
                                    ← Back
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setStep(3)}
                                    className="btn btn-primary"
                                    style={{ flex: 1, padding: '14px' }}
                                >
                                    Continue →
                                </button>
                            </div>
                        </>
                    )}

                    {step === 3 && (
                        <>
                            {formData.role === 'alumni' && (
                                <>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                        <div className="form-group">
                                            <label className="form-label">Current Position</label>
                                            <input
                                                type="text"
                                                className="form-input"
                                                placeholder="Software Engineer"
                                                value={formData.currentPosition}
                                                onChange={(e) => setFormData({ ...formData, currentPosition: e.target.value })}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Company</label>
                                            <input
                                                type="text"
                                                className="form-input"
                                                placeholder="Google"
                                                value={formData.company}
                                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </>
                            )}

                            {formData.role === 'teacher' && (
                                <div className="form-group">
                                    <label className="form-label">Subject / Area of Expertise</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="e.g., Data Structures, Machine Learning, Database Systems"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    />
                                    <p style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '6px' }}>
                                        Enter the subjects you teach or your area of expertise
                                    </p>
                                </div>
                            )}

                            {formData.role === 'teacher' && (
                                <div className="form-group">
                                    <label className="form-label">Department</label>
                                    <select
                                        className="form-input"
                                        value={formData.department}
                                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                        required
                                    >
                                        <option value="">Select Department</option>
                                        {departments.map((dept) => (
                                            <option key={dept} value={dept}>{dept}</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            {formData.role !== 'teacher' && (
                                <div className="form-group">
                                    <label className="form-label">Bio</label>
                                    <textarea
                                        className="form-input"
                                        rows={4}
                                        placeholder="Tell us about yourself..."
                                        value={formData.bio}
                                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                        style={{ resize: 'none' }}
                                    />
                                </div>
                            )}

                            {formData.role !== 'teacher' && (
                                <div className="form-group">
                                    <label className="form-label">LinkedIn Profile URL</label>
                                    <input
                                        type="url"
                                        className="form-input"
                                        placeholder="https://linkedin.com/in/yourprofile"
                                        value={formData.linkedIn}
                                        onChange={(e) => setFormData({ ...formData, linkedIn: e.target.value })}
                                    />
                                    <p style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '6px' }}>
                                        Add your LinkedIn profile so others can connect with you
                                    </p>
                                </div>
                            )}

                            {formData.role === 'student' && (
                                <div className="form-group">
                                    <label className="form-label">GitHub Profile URL</label>
                                    <input
                                        type="url"
                                        className="form-input"
                                        placeholder="https://github.com/yourusername"
                                        value={formData.github}
                                        onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                                    />
                                    <p style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '6px' }}>
                                        Share your projects and code with potential mentors
                                    </p>
                                </div>
                            )}

                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="btn btn-secondary"
                                    style={{ flex: 1, padding: '14px' }}
                                >
                                    ← Back
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={loading}
                                    style={{ flex: 1, padding: '14px' }}
                                >
                                    {loading ? 'Creating...' : 'Create Account'}
                                </button>
                            </div>
                        </>
                    )}
                </form>

                <div style={{ marginTop: '32px', textAlign: 'center' }}>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                        Already have an account?{' '}
                        <Link href="/login" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function RegisterPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <RegisterForm />
        </Suspense>
    );
}
