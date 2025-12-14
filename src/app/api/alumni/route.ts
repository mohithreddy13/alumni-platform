import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

// Get all alumni
export async function GET(request: NextRequest) {
    try {
        await dbConnect();

        const { searchParams } = new URL(request.url);
        const department = searchParams.get('department');
        const skill = searchParams.get('skill');
        const year = searchParams.get('year');

        // Build query
        interface AlumniQuery {
            role: string;
            department?: string;
            skills?: { $in: string[] };
            graduationYear?: number;
        }

        const query: AlumniQuery = { role: 'alumni' };

        if (department) query.department = department;
        if (skill) query.skills = { $in: [skill] };
        if (year) query.graduationYear = parseInt(year);

        const alumni = await User.find(query)
            .select('-password')
            .sort({ createdAt: -1 });

        return NextResponse.json({ alumni });

    } catch (error: unknown) {
        console.error('Get alumni error:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json(
            { error: 'Failed to fetch alumni', details: errorMessage },
            { status: 500 }
        );
    }
}
