import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Event from '@/models/Event';

// Get all events
export async function GET() {
    try {
        await dbConnect();

        const events = await Event.find()
            .populate('organizer', 'name email')
            .sort({ date: 1 });

        return NextResponse.json({ events });

    } catch (error: unknown) {
        console.error('Get events error:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json(
            { error: 'Failed to fetch events', details: errorMessage },
            { status: 500 }
        );
    }
}

// Create new event
export async function POST(request: NextRequest) {
    try {
        await dbConnect();

        const body = await request.json();
        const { title, description, date, location, type, organizer, maxCapacity, image } = body;

        const event = await Event.create({
            title,
            description,
            date,
            location,
            type,
            organizer,
            maxCapacity: maxCapacity || 100,
            image,
            attendees: []
        });

        return NextResponse.json({ event, message: 'Event created successfully' }, { status: 201 });

    } catch (error: unknown) {
        console.error('Create event error:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json(
            { error: 'Failed to create event', details: errorMessage },
            { status: 500 }
        );
    }
}
