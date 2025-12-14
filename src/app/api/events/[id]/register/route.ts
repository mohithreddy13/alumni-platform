import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Event from '@/models/Event';

// Register for event
export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await dbConnect();

        const { id } = await params;
        const body = await request.json();
        const { userId } = body;

        const event = await Event.findById(id);

        if (!event) {
            return NextResponse.json(
                { error: 'Event not found' },
                { status: 404 }
            );
        }

        // Check capacity
        if (event.attendees.length >= event.maxCapacity) {
            return NextResponse.json(
                { error: 'Event is at full capacity' },
                { status: 400 }
            );
        }

        // Check if already registered
        if (event.attendees.includes(userId)) {
            return NextResponse.json(
                { error: 'Already registered for this event' },
                { status: 400 }
            );
        }

        event.attendees.push(userId);
        await event.save();

        return NextResponse.json({ message: 'Successfully registered for event', event });

    } catch (error: unknown) {
        console.error('Register for event error:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json(
            { error: 'Failed to register for event', details: errorMessage },
            { status: 500 }
        );
    }
}
