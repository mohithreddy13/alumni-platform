import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Mentorship from '@/models/Mentorship';

// Get all mentorship requests for a user
export async function GET(request: NextRequest) {
    try {
        await dbConnect();

        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');
        const role = searchParams.get('role'); // 'mentor' or 'mentee'

        if (!userId) {
            return NextResponse.json(
                { error: 'User ID is required' },
                { status: 400 }
            );
        }

        interface MentorshipQuery {
            mentor?: string;
            mentee?: string;
        }

        const query: MentorshipQuery = {};
        if (role === 'mentor') {
            query.mentor = userId;
        } else {
            query.mentee = userId;
        }

        const requests = await Mentorship.find(query)
            .populate('mentor', 'name email currentPosition company')
            .populate('mentee', 'name email department')
            .sort({ createdAt: -1 });

        return NextResponse.json({ requests });

    } catch (error: unknown) {
        console.error('Get mentorship requests error:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json(
            { error: 'Failed to fetch mentorship requests', details: errorMessage },
            { status: 500 }
        );
    }
}

// Create new mentorship request
export async function POST(request: NextRequest) {
    try {
        await dbConnect();

        const body = await request.json();
        const { mentor, mentee, message, matchScore } = body;

        // Check if request already exists
        const existingRequest = await Mentorship.findOne({ mentor, mentee });
        if (existingRequest) {
            return NextResponse.json(
                { error: 'Mentorship request already exists' },
                { status: 400 }
            );
        }

        const mentorship = await Mentorship.create({
            mentor,
            mentee,
            message,
            matchScore: matchScore || 0,
            status: 'pending'
        });

        return NextResponse.json({
            mentorship,
            message: 'Mentorship request sent successfully'
        }, { status: 201 });

    } catch (error: unknown) {
        console.error('Create mentorship request error:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json(
            { error: 'Failed to send mentorship request', details: errorMessage },
            { status: 500 }
        );
    }
}
