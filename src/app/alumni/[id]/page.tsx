'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
    ArrowLeft,
    GraduationCap,
    BookOpen,
    Calendar,
    Briefcase,
    Target,
    Handshake,
    MapPin,
    Loader2,
    Mail,
    Linkedin,
    Github,
    User as UserIcon,
    Building
} from 'lucide-react';

interface AlumniProfile {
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
    github?: string;
    availableForMentorship: boolean;
}

function AlumniProfileContent() {
    const params = useParams();
    const router = useRouter();
    const [profile, setProfile] = useState<AlumniProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/login');
            return;
        }

        if (params?.id) {
            fetchProfile(params.id as string, token);
        }
    }, [params, router]);

    const fetchProfile = async (id: string, token: string) => {
        try {
            const res = await fetch(`/api/alumni/${id}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                const data = await res.json();
                setProfile(data.alumni);
            } else {
                setError('Profile not found');
            }
        } catch (err) {
            setError('Failed to load profile');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background)' }}>
                <div style={{ textAlign: 'center' }}>
                    <Loader2 className="animate-spin text-primary" size={48} style={{ margin: '0 auto 16px' }} />
                    <p style={{ color: 'var(--text-secondary)' }}>Loading profile...</p>
                </div>
            </div>
        );
    }

    if (error || !profile) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: 700 }}>{error || 'Profile not found'}</h2>
                <Link href="/alumni" className="btn btn-primary">Back to Directory</Link>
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
                        <Link href="/alumni" className="btn btn-secondary" style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <ArrowLeft size={16} /> Back to Directory
                        </Link>
                    </div>
                </div>
            </header>

            <main className="container animate-fadeIn" style={{ padding: '40px 24px', maxWidth: '1000px', margin: '0 auto' }}>
                {/* Profile Header */}
                <div style={{
                    background: 'white',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-md)',
                    marginBottom: '32px'
                }}>
                    <div style={{
                        height: '160px',
                        background: 'linear-gradient(135deg, var(--primary) 0%, #4F46E5 100%)',
                        position: 'relative'
                    }}>
                        {profile.availableForMentorship && (
                            <div style={{
                                position: 'absolute',
                                top: '24px',
                                right: '24px',
                                background: 'rgba(255,255,255,0.2)',
                                backdropFilter: 'blur(4px)',
                                color: 'white',
                                padding: '8px 16px',
                                borderRadius: '20px',
                                fontSize: '14px',
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}>
                                <Handshake size={16} /> Open for Mentorship
                            </div>
                        )}
                    </div>

                    <div style={{ padding: '0 40px 40px', marginTop: '-60px' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
                            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '24px' }}>
                                <div style={{
                                    width: '120px',
                                    height: '120px',
                                    borderRadius: '32px',
                                    background: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '48px',
                                    fontWeight: 700,
                                    border: '4px solid white',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                    color: 'var(--primary)'
                                }}>
                                    {profile.name?.[0]?.toUpperCase()}
                                </div>
                                <div style={{ paddingBottom: '12px' }}>
                                    <h1 style={{ fontSize: '32px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>{profile.name}</h1>
                                    <p style={{ fontSize: '16px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        {profile.currentPosition && profile.company ? (
                                            <>
                                                <Briefcase size={16} /> {profile.currentPosition} at {profile.company}
                                            </>
                                        ) : (
                                            profile.role
                                        )}
                                    </p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '12px', paddingBottom: '12px' }}>
                                <a href={`mailto:${profile.email}`} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Mail size={18} /> Contact
                                </a>
                                {profile.linkedIn && (
                                    <a href={profile.linkedIn} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Linkedin size={18} /> LinkedIn
                                    </a>
                                )}
                                {profile.github && profile.role === 'student' && (
                                    <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#333', color: 'white', border: 'none' }}>
                                        <Github size={18} /> GitHub
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid-3" style={{ gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
                    {/* Main Content */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        {/* About */}
                        {profile.bio && (
                            <div className="card" style={{ padding: '32px' }}>
                                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <UserIcon size={20} className="text-primary" /> About
                                </h3>
                                <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>{profile.bio}</p>
                            </div>
                        )}

                        {/* Professional Info */}
                        <div className="card" style={{ padding: '32px' }}>
                            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Building size={20} className="text-primary" /> Professional & Academic
                            </h3>

                            <div className="grid-2" style={{ gap: '24px' }}>
                                <div>
                                    <div style={{ fontSize: '13px', color: 'var(--text-tertiary)', marginBottom: '4px' }}>Department</div>
                                    <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <BookOpen size={16} className="text-primary" /> {profile.department}
                                    </div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '13px', color: 'var(--text-tertiary)', marginBottom: '4px' }}>Class Of</div>
                                    <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <GraduationCap size={16} className="text-primary" /> {profile.graduationYear}
                                    </div>
                                </div>
                                {profile.location && (
                                    <div style={{ gridColumn: '1 / -1' }}>
                                        <div style={{ fontSize: '13px', color: 'var(--text-tertiary)', marginBottom: '4px' }}>Location</div>
                                        <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <MapPin size={16} className="text-primary" /> {profile.location}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        {/* Skills */}
                        <div className="card" style={{ padding: '24px' }}>
                            <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Target size={18} className="text-primary" /> Skills
                            </h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {profile.skills?.map((skill, i) => (
                                    <span key={i} className="badge badge-primary">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Interests */}
                        {profile.interests?.length > 0 && (
                            <div className="card" style={{ padding: '24px' }}>
                                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Target size={18} className="text-secondary" /> Interests
                                </h3>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {profile.interests.map((interest, i) => (
                                        <span key={i} className="badge badge-secondary">
                                            {interest}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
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

export default function PublicProfilePage() {
    return (
        <Suspense fallback={
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background)' }}>
                <Loader2 className="animate-spin text-primary" size={32} />
            </div>
        }>
            <AlumniProfileContent />
        </Suspense>
    );
}
