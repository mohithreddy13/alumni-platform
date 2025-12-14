import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Job from '@/models/Job';

// Get all jobs
export async function GET(request: NextRequest) {
    try {
        await dbConnect();

        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type');
        const skill = searchParams.get('skill');

        interface JobQuery {
            type?: string;
            skills?: { $in: string[] };
        }

        const query: JobQuery = {};

        if (type) query.type = type;
        if (skill) query.skills = { $in: [skill] };

        const jobs = await Job.find(query)
            .populate('postedBy', 'name email company')
            .sort({ createdAt: -1 });

        return NextResponse.json({ jobs });

    } catch (error: unknown) {
        console.error('Get jobs error:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json(
            { error: 'Failed to fetch jobs', details: errorMessage },
            { status: 500 }
        );
    }
}

// Create new job
export async function POST(request: NextRequest) {
    try {
        await dbConnect();

        const body = await request.json();
        const { title, company, description, location, type, skills, postedBy, applicationLink, salary, deadline } = body;

        const job = await Job.create({
            title,
            company,
            description,
            location,
            type,
            skills: skills || [],
            postedBy,
            applicationLink,
            salary,
            deadline
        });

        return NextResponse.json({ job, message: 'Job posted successfully' }, { status: 201 });

    } catch (error: unknown) {
        console.error('Create job error:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json(
            { error: 'Failed to post job', details: errorMessage },
            { status: 500 }
        );
    }
}
