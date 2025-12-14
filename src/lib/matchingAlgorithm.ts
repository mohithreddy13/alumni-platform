/**
 * AI-Powered Mentorship Matching Algorithm
 * Uses content-based filtering with Jaccard similarity for matching
 * students with alumni mentors based on skills, interests, and department.
 */

export interface UserProfile {
    _id: string;
    name: string;
    skills: string[];
    interests: string[];
    department?: string;
    graduationYear?: number;
    currentPosition?: string;
    company?: string;
    availableForMentorship: boolean;
}

export interface MatchResult {
    mentor: UserProfile;
    matchScore: number;
    matchReasons: string[];
}

/**
 * Calculate Jaccard Similarity between two sets
 * J(A,B) = |A ∩ B| / |A ∪ B|
 */
function jaccardSimilarity(setA: string[], setB: string[]): number {
    if (setA.length === 0 && setB.length === 0) return 0;

    const a = new Set(setA.map(s => s.toLowerCase().trim()));
    const b = new Set(setB.map(s => s.toLowerCase().trim()));

    const intersection = new Set([...a].filter(x => b.has(x)));
    const union = new Set([...a, ...b]);

    return intersection.size / union.size;
}

/**
 * Calculate cosine similarity for weighted features
 */
function cosineSimilarity(vecA: number[], vecB: number[]): number {
    if (vecA.length !== vecB.length) return 0;

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i];
        normA += vecA[i] * vecA[i];
        normB += vecB[i] * vecB[i];
    }

    const denominator = Math.sqrt(normA) * Math.sqrt(normB);
    return denominator === 0 ? 0 : dotProduct / denominator;
}

/**
 * Find common elements between two arrays
 */
function findCommonElements(arr1: string[], arr2: string[]): string[] {
    const set1 = new Set(arr1.map(s => s.toLowerCase().trim()));
    return arr2.filter(item => set1.has(item.toLowerCase().trim()));
}

/**
 * Calculate comprehensive match score between a student and potential mentor
 */
export function calculateMatchScore(student: UserProfile, mentor: UserProfile): MatchResult {
    const matchReasons: string[] = [];

    // Skill matching (40% weight)
    const skillScore = jaccardSimilarity(student.skills, mentor.skills);
    const commonSkills = findCommonElements(student.skills, mentor.skills);
    if (commonSkills.length > 0) {
        matchReasons.push(`Matching skills: ${commonSkills.join(', ')}`);
    }

    // Interest matching (30% weight)
    const interestScore = jaccardSimilarity(student.interests, mentor.interests);
    const commonInterests = findCommonElements(student.interests, mentor.interests);
    if (commonInterests.length > 0) {
        matchReasons.push(`Shared interests: ${commonInterests.join(', ')}`);
    }

    // Department matching (20% weight)
    const departmentScore = student.department && mentor.department &&
        student.department.toLowerCase() === mentor.department.toLowerCase() ? 1 : 0;
    if (departmentScore === 1) {
        matchReasons.push(`Same department: ${mentor.department}`);
    }

    // Experience bonus (10% weight) - prefer mentors with current positions
    const experienceScore = mentor.currentPosition && mentor.company ? 1 : 0.5;
    if (mentor.currentPosition && mentor.company) {
        matchReasons.push(`${mentor.currentPosition} at ${mentor.company}`);
    }

    // Calculate weighted final score
    const finalScore = (
        skillScore * 0.4 +
        interestScore * 0.3 +
        departmentScore * 0.2 +
        experienceScore * 0.1
    );

    return {
        mentor,
        matchScore: Math.round(finalScore * 100) / 100,
        matchReasons
    };
}

/**
 * Find top mentor matches for a student
 * @param student - The student profile
 * @param mentors - Array of potential mentors
 * @param limit - Maximum number of matches to return
 */
export function findTopMentorMatches(
    student: UserProfile,
    mentors: UserProfile[],
    limit: number = 5
): MatchResult[] {
    // Filter only available mentors
    const availableMentors = mentors.filter(m =>
        m.availableForMentorship && m._id !== student._id
    );

    // Calculate match scores for all mentors
    const matches = availableMentors.map(mentor => calculateMatchScore(student, mentor));

    // Sort by match score (descending) and return top results
    return matches
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, limit);
}

/**
 * TF-IDF based text similarity for bio/description matching
 */
export function calculateTextSimilarity(text1: string, text2: string): number {
    if (!text1 || !text2) return 0;

    const words1 = text1.toLowerCase().split(/\s+/);
    const words2 = text2.toLowerCase().split(/\s+/);

    return jaccardSimilarity(words1, words2);
}
