import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Mentorship from '@/models/Mentorship';

// Respond to mentorship request (accept/reject)
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await dbConnect();

        const { id } = await params;
        const body = await request.json();
        const { status } = body;

        if (!['accepted', 'rejected'].includes(status)) {
            return NextResponse.json(
                { error: 'Invalid status. Must be "accepted" or "rejected"' },
                { status: 400 }
            );
        }

        const mentorship = await Mentorship.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        )
            .populate('mentor', 'name email')
            .populate('mentee', 'name email');

        if (!mentorship) {
            return NextResponse.json(
                { error: 'Mentorship request not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            mentorship,
            message: `Mentorship request ${status}`
        });

    } catch (error: unknown) {
        console.error('Respond to mentorship error:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json(
            { error: 'Failed to respond to mentorship request', details: errorMessage },
            { status: 500 }
        );
    }
}
