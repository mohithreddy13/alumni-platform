import { GraduationCap } from 'lucide-react';

interface LogoProps {
    collapsed?: boolean;
    dark?: boolean;
}

export default function Logo({ collapsed = false, dark = false }: LogoProps) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
                width: '36px',
                height: '36px',
                background: 'linear-gradient(135deg, var(--primary) 0%, #4F46E5 100%)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.2)'
            }}>
                <GraduationCap size={20} strokeWidth={2.5} />
            </div>
            {!collapsed && (
                <span style={{
                    fontSize: '22px',
                    fontWeight: 800,
                    color: dark ? 'white' : 'var(--text-primary)',
                    letterSpacing: '-0.02em',
                    lineHeight: 1
                }}>
                    Alumni<span style={{ color: 'var(--primary)' }}>Connect</span>
                </span>
            )}
        </div>
    );
}
