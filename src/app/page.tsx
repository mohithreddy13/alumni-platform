'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
  GraduationCap,
  Users,
  Briefcase,
  Calendar,
  ChevronRight,
  Video,
  Shield,
  Target,
  Award
} from 'lucide-react';
import Logo from '@/components/Logo';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main style={{ background: 'var(--background)', color: 'var(--text-primary)' }}>
      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '16px 0',
        background: isScrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'all 0.3s ease'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px', maxWidth: '1200px', margin: '0 auto' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <Logo />
          </Link>
          <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
            <Link href="#features" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}>Features</Link>
            <Link href="#about" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}>About</Link>
            <Link href="/login" className="btn btn-secondary">Sign In</Link>
            <Link href="/register" className="btn btn-primary">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.05) 0%, transparent 50%)',
        paddingTop: '80px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Decorative Elements */}
        <div style={{ position: 'absolute', top: '10%', right: '5%', width: '300px', height: '300px', background: 'var(--primary)', opacity: '0.05', filter: 'blur(80px)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: '400px', height: '400px', background: '#8B5CF6', opacity: '0.05', filter: 'blur(80px)', borderRadius: '50%' }} />

        <div className="container" style={{ padding: '0 24px', maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            <div className="animate-fadeIn">
              <div className="badge badge-primary" style={{ marginBottom: '24px', padding: '8px 16px', fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <GraduationCap size={16} />
                The Future of Alumni Networking
              </div>
              <h1 style={{ fontSize: '56px', fontWeight: 800, lineHeight: '1.1', marginBottom: '24px', letterSpacing: '-0.03em' }}>
                Connect, Grow, and <br />
                <span className="gradient-text" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #8B5CF6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Succeed Together</span>
              </h1>
              <p style={{ fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '32px', maxWidth: '540px', lineHeight: '1.6' }}>
                A centralized platform powered by AI to match students with alumni mentors, discover exclusive job opportunities, and organize impactful networking events.
              </p>
              <div style={{ display: 'flex', gap: '16px' }}>
                <Link href="/register" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '16px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  Join as Alumni <ChevronRight size={18} />
                </Link>
                <Link href="/register?role=student" className="btn btn-outline" style={{ padding: '16px 32px', fontSize: '16px', background: 'white' }}>
                  Student Access
                </Link>
              </div>

              <div style={{ marginTop: '64px', display: 'flex', gap: '48px', borderTop: '1px solid var(--border)', paddingTop: '32px' }}>
                <div>
                  <div style={{ fontSize: '36px', fontWeight: 800, color: 'var(--text-primary)' }}>5k+</div>
                  <div style={{ fontSize: '15px', color: 'var(--text-secondary)', fontWeight: 500 }}>Active Alumni</div>
                </div>
                <div>
                  <div style={{ fontSize: '36px', fontWeight: 800, color: 'var(--text-primary)' }}>500+</div>
                  <div style={{ fontSize: '15px', color: 'var(--text-secondary)', fontWeight: 500 }}>Mentorships</div>
                </div>
                <div>
                  <div style={{ fontSize: '36px', fontWeight: 800, color: 'var(--text-primary)' }}>200+</div>
                  <div style={{ fontSize: '15px', color: 'var(--text-secondary)', fontWeight: 500 }}>Partner Companies</div>
                </div>
              </div>
            </div>

            <div style={{ position: 'relative' }} className="animate-fadeIn">
              <div style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, #4F46E5 100%)',
                borderRadius: '32px',
                padding: '48px',
                color: 'white',
                boxShadow: '0 32px 64px -12px rgba(79, 70, 229, 0.3)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />

                <h3 style={{ fontSize: '24px', marginBottom: '32px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '12px', padding: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Award size={24} color="white" />
                  </span>
                  AI Mentor Match
                </h3>

                <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '20px', padding: '24px', marginBottom: '20px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 900, fontSize: '20px' }}>JD</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '18px' }}>John Doe</div>
                      <div style={{ fontSize: '14px', opacity: 0.9 }}>Senior Engineer at Google</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ background: 'rgba(255,255,255,0.2)', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 500 }}>Machine Learning</span>
                    <span style={{ background: 'rgba(255,255,255,0.2)', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 500 }}>Python</span>
                    <span style={{ background: 'rgba(255,255,255,0.2)', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 500 }}>Scaling</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '1px', fontWeight: 700, opacity: 0.8, marginTop: '32px' }}>
                  <span>Match Score</span>
                  <div style={{ flex: 1, height: '2px', background: 'rgba(255,255,255,0.2)' }} />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'space-between', background: 'white', padding: '16px 20px', borderRadius: '16px', marginTop: '16px', color: 'var(--primary)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ display: 'flex' }}><Target size={24} /></span>
                    <span style={{ fontWeight: 800, fontSize: '18px' }}>92% Match</span>
                  </div>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>Top Recommendation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '120px 0', background: 'white', position: 'relative' }}>
        <div className="container" style={{ padding: '0 24px', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '700px', margin: '0 auto 80px' }}>
            <div className="badge badge-secondary" style={{ marginBottom: '20px', background: 'rgba(37, 99, 235, 0.1)', color: 'var(--primary)' }}>Powerful Features</div>
            <h2 style={{ fontSize: '42px', fontWeight: 800, marginBottom: '20px', letterSpacing: '-0.02em' }}>Everything You Need to Succeed</h2>
            <p style={{ fontSize: '18px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              A comprehensive suite of tools designed to strengthen alumni relationships and create meaningful career opportunities.
            </p>
          </div>
          <div className="grid-3">
            {[
              { icon: <Target className="w-8 h-8" size={32} color="var(--primary)" />, title: 'AI Mentorship Matching', desc: 'Smart algorithms match students with alumni mentors based on skills, interests, and career goals for impactful guidance.' },
              { icon: <Calendar className="w-8 h-8" size={32} color="var(--primary)" />, title: 'Event Management', desc: 'Seamlessly create and manage reunions, webinars, networking sessions, and workshops with integrated registration.' },
              { icon: <Briefcase className="w-8 h-8" size={32} color="var(--primary)" />, title: 'Job & Internship Board', desc: 'Access exclusive job opportunities and internships posted by alumni for students and fellow graduates.' },
              { icon: <Users className="w-8 h-8" size={32} color="var(--primary)" />, title: 'Alumni Directory', desc: 'Powerful searchable database of alumni profiles with advanced filters for department, skills, and graduation year.' },
              { icon: <Video className="w-8 h-8" size={32} color="var(--primary)" />, title: 'Virtual Networking', desc: 'Integrated video conferencing for virtual mentorship sessions and remote networking events.' },
              { icon: <Shield className="w-8 h-8" size={32} color="var(--primary)" />, title: 'Secure Platform', desc: 'Enterprise-grade security with JWT-based authentication and role-based access control to protect sensitive data.' }
            ].map((feature, i) => (
              <div key={i} className="card" style={{
                animationDelay: `${i * 0.1}s`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                padding: '32px',
                background: 'var(--surface-alt)',
                border: 'none'
              }}>
                <div style={{
                  marginBottom: '24px',
                  background: 'white',
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  color: 'var(--primary)'
                }}>{feature.icon}</div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-primary)' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '120px 0', background: 'var(--background)' }}>
        <div className="container" style={{ padding: '0 24px', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <div className="badge badge-success" style={{ marginBottom: '20px' }}>Simple Process</div>
            <h2 style={{ fontSize: '42px', fontWeight: 800, marginBottom: '20px', letterSpacing: '-0.02em' }}>How It Works</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px' }}>
            {[
              { step: '01', title: 'Create Profile', desc: 'Sign up and complete your alumni info' },
              { step: '02', title: 'Get Matched', desc: 'AI finds the best mentor-student matches' },
              { step: '03', title: 'Connect', desc: 'Send requests and start conversations' },
              { step: '04', title: 'Grow', desc: 'Attend events and explore jobs' }
            ].map((item, i) => (
              <div key={i} style={{ textAlign: 'center', position: 'relative' }}>
                <div style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '24px',
                  background: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                  fontSize: '28px',
                  fontWeight: 800,
                  color: 'var(--primary)',
                  boxShadow: 'var(--shadow-md)',
                  border: '1px solid var(--border)',
                  position: 'relative',
                  zIndex: 2
                }}>
                  {item.step}
                </div>
                {i < 3 && (
                  <div style={{
                    position: 'absolute',
                    top: '45px',
                    left: '50%',
                    width: '100%',
                    height: '2px',
                    background: 'var(--border)',
                    zIndex: 1
                  }} />
                )}
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px' }}>{item.title}</h3>
                <p style={{ fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '200px', margin: '0 auto' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '100px 0',
        background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
        color: 'white',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Abstract shapes */}
        <div style={{ position: 'absolute', top: '-100px', left: '-100px', width: '400px', height: '400px', background: 'var(--primary)', opacity: '0.2', borderRadius: '50%', filter: 'blur(80px)' }} />
        <div style={{ position: 'absolute', bottom: '-100px', right: '-100px', width: '400px', height: '400px', background: '#8B5CF6', opacity: '0.2', borderRadius: '50%', filter: 'blur(80px)' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, padding: '0 24px', maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '48px', fontWeight: 800, marginBottom: '24px', letterSpacing: '-0.02em' }}>Ready to Connect?</h2>
          <p style={{ fontSize: '20px', opacity: 0.8, marginBottom: '48px', maxWidth: '600px', margin: '0 auto 48px', lineHeight: '1.6' }}>
            Join a thriving community of thousands of alumni and students building meaningful connections today.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Link href="/register" className="btn" style={{
              background: 'white',
              color: '#0F172A',
              padding: '18px 48px',
              fontSize: '18px',
              fontWeight: 700,
              borderRadius: '16px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
            }}>
              Get Started Free
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '80px 0', background: 'white', color: 'var(--text-primary)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ padding: '0 24px', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '40px' }}>
            <div style={{ maxWidth: '300px' }}>
              <div style={{ fontSize: '24px', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>A</div>
                Alumni<span style={{ color: 'var(--primary)' }}>Connect</span>
              </div>
              <p style={{ opacity: 0.7, fontSize: '15px', lineHeight: '1.6' }}>
                The premier digital platform for alumni engagement, mentorship matching, and professional networking.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '80px', flexWrap: 'wrap' }}>
              <div>
                <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '24px' }}>Platform</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <Link href="/login" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>Login</Link>
                  <Link href="/register" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>Register</Link>
                  <Link href="/events" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>Events</Link>
                  <Link href="/jobs" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>Jobs Board</Link>
                </div>
              </div>
              <div>
                <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '24px' }}>Resources</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <Link href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>About Us</Link>
                  <Link href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>Contact</Link>
                  <Link href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>Privacy Policy</Link>
                  <Link href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>Terms of Service</Link>
                </div>
              </div>
            </div>
          </div>
          <div style={{ marginTop: '80px', paddingTop: '32px', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '14px' }}>
            © {new Date().getFullYear()} AlumniConnect. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}