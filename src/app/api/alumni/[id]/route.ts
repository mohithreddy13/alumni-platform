import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

// Get alumni by ID
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await dbConnect();

        const { id } = await params;
        const alumni = await User.findById(id).select('-password');

        if (!alumni) {
            return NextResponse.json(
                { error: 'Alumni not found' },
                { status: 404 }
            );
        }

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

// Update alumni profile
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await dbConnect();

        const { id } = await params;
        const body = await request.json();

        const alumni = await User.findByIdAndUpdate(
            id,
            { $set: body },
            { new: true, runValidators: true }
        ).select('-password');

        if (!alumni) {
            return NextResponse.json(
                { error: 'Alumni not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ alumni, message: 'Profile updated successfully' });

    } catch (error: unknown) {
        console.error('Update alumni error:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json(
            { error: 'Failed to update profile', details: errorMessage },
            { status: 500 }
        );
    }
}

// Delete alumni (admin only)
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await dbConnect();

        const { id } = await params;
        const alumni = await User.findByIdAndDelete(id);

        if (!alumni) {
            return NextResponse.json(
                { error: 'Alumni not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ message: 'Alumni deleted successfully' });

    } catch (error: unknown) {
        console.error('Delete alumni error:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json(
            { error: 'Failed to delete alumni', details: errorMessage },
            { status: 500 }
        );
    }
}
