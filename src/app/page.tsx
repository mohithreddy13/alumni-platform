'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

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
    <main>
      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '16px 0',
        background: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--border)' : 'none',
        transition: 'all 0.3s ease'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ fontSize: '24px', fontWeight: 800, color: 'var(--primary)', textDecoration: 'none' }}>
            Alumni<span style={{ color: 'var(--text-primary)' }}>Connect</span>
          </Link>
          <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
            <Link href="#features" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, fontSize: '14px' }}>Features</Link>
            <Link href="#about" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, fontSize: '14px' }}>About</Link>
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
        background: 'linear-gradient(180deg, #F8FAFC 0%, #EEF2FF 100%)',
        paddingTop: '80px'
      }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div className="animate-fadeIn">
              <div className="badge badge-primary" style={{ marginBottom: '24px' }}>
                🎓 AI-Powered Alumni Platform
              </div>
              <h1 style={{ fontSize: '56px', fontWeight: 800, lineHeight: '1.1', marginBottom: '24px' }}>
                Connect, Grow, and <span className="gradient-text">Succeed Together</span>
              </h1>
              <p style={{ fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '32px', maxWidth: '500px' }}>
                The centralized platform for alumni engagement featuring AI-powered mentorship matching,
                networking events, and career opportunities.
              </p>
              <div style={{ display: 'flex', gap: '16px' }}>
                <Link href="/register" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '16px' }}>
                  Join as Alumni →
                </Link>
                <Link href="/register?role=student" className="btn btn-outline" style={{ padding: '16px 32px', fontSize: '16px' }}>
                  Student Access
                </Link>
              </div>
              <div style={{ marginTop: '48px', display: 'flex', gap: '40px' }}>
                <div>
                  <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--primary)' }}>5000+</div>
                  <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Active Alumni</div>
                </div>
                <div>
                  <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--secondary)' }}>500+</div>
                  <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Mentorships</div>
                </div>
                <div>
                  <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--accent)' }}>200+</div>
                  <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Job Postings</div>
                </div>
              </div>
            </div>
            <div style={{ position: 'relative' }} className="animate-fadeIn">
              <div style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, #8B5CF6 100%)',
                borderRadius: '24px',
                padding: '40px',
                color: 'white',
                boxShadow: '0 25px 50px -12px rgba(79, 70, 229, 0.25)'
              }}>
                <h3 style={{ fontSize: '20px', marginBottom: '24px', fontWeight: 600 }}>🤖 AI Mentor Matching</h3>
                <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '16px', padding: '20px', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>JD</div>
                    <div>
                      <div style={{ fontWeight: 600 }}>John Doe</div>
                      <div style={{ fontSize: '13px', opacity: 0.8 }}>Senior Engineer at Google</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ background: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '12px', fontSize: '12px' }}>Machine Learning</span>
                    <span style={{ background: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '12px', fontSize: '12px' }}>Python</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', background: 'rgba(34, 197, 94, 0.2)', padding: '12px', borderRadius: '12px' }}>
                  <span style={{ fontSize: '20px' }}>✨</span>
                  <span style={{ fontWeight: 600 }}>92% Match Score</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '120px 0', background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div className="badge badge-primary" style={{ marginBottom: '16px' }}>Features</div>
            <h2 style={{ fontSize: '40px', fontWeight: 800, marginBottom: '16px' }}>Everything You Need</h2>
            <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
              A comprehensive platform designed to strengthen alumni relationships and create opportunities.
            </p>
          </div>
          <div className="grid-3">
            {[
              { icon: '🤖', title: 'AI Mentorship Matching', desc: 'Smart algorithm matches students with alumni mentors based on skills, interests, and career goals.' },
              { icon: '📅', title: 'Event Management', desc: 'Create and manage reunions, webinars, networking sessions, and workshops with easy registration.' },
              { icon: '💼', title: 'Job & Internship Board', desc: 'Alumni can post exclusive job opportunities and internships for students and fellow alumni.' },
              { icon: '👥', title: 'Alumni Directory', desc: 'Searchable database of alumni profiles with filters for department, skills, and graduation year.' },
              { icon: '📊', title: 'Admin Dashboard', desc: 'Comprehensive analytics and management tools for institution administrators.' },
              { icon: '🔐', title: 'Secure Platform', desc: 'JWT-based authentication with role-based access control for data security.' }
            ].map((feature, i) => (
              <div key={i} className="card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div style={{ fontSize: '40px', marginBottom: '16px' }}>{feature.icon}</div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '120px 0', background: 'var(--background)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div className="badge badge-success" style={{ marginBottom: '16px' }}>Process</div>
            <h2 style={{ fontSize: '40px', fontWeight: 800, marginBottom: '16px' }}>How It Works</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }}>
            {[
              { step: '01', title: 'Create Profile', desc: 'Sign up and complete your alumni profile with skills and interests' },
              { step: '02', title: 'Get Matched', desc: 'Our AI analyzes profiles to find the best mentor-student matches' },
              { step: '03', title: 'Connect', desc: 'Send mentorship requests and start building relationships' },
              { step: '04', title: 'Grow Together', desc: 'Attend events, explore jobs, and expand your network' }
            ].map((item, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  fontSize: '24px',
                  fontWeight: 800,
                  color: 'white'
                }}>
                  {item.step}
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '100px 0',
        background: 'linear-gradient(135deg, var(--primary) 0%, #8B5CF6 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h2 style={{ fontSize: '40px', fontWeight: 800, marginBottom: '16px' }}>Ready to Connect?</h2>
          <p style={{ fontSize: '18px', opacity: 0.9, marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
            Join thousands of alumni and students building meaningful connections.
          </p>
          <Link href="/register" className="btn" style={{
            background: 'white',
            color: 'var(--primary)',
            padding: '16px 40px',
            fontSize: '16px',
            fontWeight: 700
          }}>
            Get Started Free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '60px 0', background: 'var(--text-primary)', color: 'white' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 800, marginBottom: '8px' }}>
                Alumni<span style={{ opacity: 0.7 }}>Connect</span>
              </div>
              <p style={{ opacity: 0.6, fontSize: '14px' }}>Digital Platform for Alumni Engagement</p>
            </div>
            <div style={{ display: 'flex', gap: '32px' }}>
              <Link href="/login" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '14px' }}>Login</Link>
              <Link href="/register" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '14px' }}>Register</Link>
              <Link href="/events" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '14px' }}>Events</Link>
              <Link href="/jobs" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '14px' }}>Jobs</Link>
            </div>
          </div>
          <div style={{ marginTop: '40px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center', opacity: 0.5, fontSize: '14px' }}>
            © 2024 AlumniConnect. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
