import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { findTopMentorMatches, UserProfile } from '@/lib/matchingAlgorithm';

// Get AI-recommended mentors for a user
export async function GET(request: NextRequest) {
    try {
        await dbConnect();

        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');
        const limit = parseInt(searchParams.get('limit') || '5');

        if (!userId) {
            return NextResponse.json(
                { error: 'User ID is required' },
                { status: 400 }
            );
        }

        // Get the student/user requesting mentorship
        const student = await User.findById(userId).select('-password');
        if (!student) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        // Get all potential mentors (alumni who are available for mentorship)
        const mentors = await User.find({
            role: 'alumni',
            availableForMentorship: true,
            _id: { $ne: userId }
        }).select('-password');

        // Convert to UserProfile format
        const studentProfile: UserProfile = {
            _id: student._id.toString(),
            name: student.name,
            skills: student.skills || [],
            interests: student.interests || [],
            department: student.department,
            graduationYear: student.graduationYear,
            currentPosition: student.currentPosition,
            company: student.company,
            availableForMentorship: student.availableForMentorship
        };

        const mentorProfiles: UserProfile[] = mentors.map(m => ({
            _id: m._id.toString(),
            name: m.name,
            skills: m.skills || [],
            interests: m.interests || [],
            department: m.department,
            graduationYear: m.graduationYear,
            currentPosition: m.currentPosition,
            company: m.company,
            availableForMentorship: m.availableForMentorship
        }));

        // Find top matches using AI algorithm
        const matches = findTopMentorMatches(studentProfile, mentorProfiles, limit);

        return NextResponse.json({
            matches,
            message: `Found ${matches.length} mentor matches based on skills and interests`
        });

    } catch (error: unknown) {
        console.error('Get mentor matches error:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json(
            { error: 'Failed to find mentor matches', details: errorMessage },
            { status: 500 }
        );
    }
}
