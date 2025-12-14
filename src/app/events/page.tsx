'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Event {
    _id: string;
    title: string;
    description: string;
    date: string;
    location: string;
    type: string;
    maxCapacity: number;
    attendees: string[];
}

export default function EventsPage() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const res = await fetch('/api/events');
            if (res.ok) {
                const data = await res.json();
                setEvents(data.events || []);
            }
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredEvents = filter === 'all'
        ? events
        : events.filter(e => e.type === filter);

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'reunion': return '#8B5CF6';
            case 'webinar': return '#3B82F6';
            case 'networking': return '#10B981';
            case 'workshop': return '#F59E0B';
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
                    <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>📅 Events</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
                        Discover and join alumni events, webinars, and networking sessions.
                    </p>
                </div>

                {/* Filters */}
                <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
                    {['all', 'reunion', 'webinar', 'networking', 'workshop'].map((type) => (
                        <button
                            key={type}
                            onClick={() => setFilter(type)}
                            className={filter === type ? 'btn btn-primary' : 'btn btn-secondary'}
                            style={{ textTransform: 'capitalize' }}
                        >
                            {type === 'all' ? 'All Events' : type}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '48px' }}>
                        <p style={{ color: 'var(--text-secondary)' }}>Loading events...</p>
                    </div>
                ) : filteredEvents.length > 0 ? (
                    <div className="grid-3">
                        {filteredEvents.map((event) => (
                            <div key={event._id} className="card">
                                <div style={{
                                    display: 'inline-block',
                                    padding: '4px 12px',
                                    borderRadius: '20px',
                                    fontSize: '12px',
                                    fontWeight: 600,
                                    background: `${getTypeColor(event.type)}20`,
                                    color: getTypeColor(event.type),
                                    marginBottom: '16px',
                                    textTransform: 'capitalize'
                                }}>
                                    {event.type}
                                </div>
                                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>{event.title}</h3>
                                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.6 }}>
                                    {event.description?.slice(0, 100)}...
                                </p>
                                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                                    📅 {new Date(event.date).toLocaleDateString('en-US', {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </div>
                                <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                                    📍 {event.location}
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                                        👥 {event.attendees?.length || 0}/{event.maxCapacity}
                                    </span>
                                    <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                                        Register
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="card" style={{ textAlign: 'center', padding: '64px' }}>
                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>📅</div>
                        <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>No Events Found</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            {filter !== 'all' ? `No ${filter} events scheduled. Try a different filter.` : 'No events scheduled yet. Check back later!'}
                        </p>
                    </div>
                )}
            </main>
        </div>
    );
}
