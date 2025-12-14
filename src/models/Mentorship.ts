import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMentorship extends Document {
    _id: mongoose.Types.ObjectId;
    mentor: mongoose.Types.ObjectId;
    mentee: mongoose.Types.ObjectId;
    status: 'pending' | 'accepted' | 'rejected';
    message: string;
    matchScore: number;
    createdAt: Date;
}

const MentorshipSchema = new Schema<IMentorship>({
    mentor: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    mentee: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
    message: { type: String },
    matchScore: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

const Mentorship: Model<IMentorship> = mongoose.models.Mentorship || mongoose.model<IMentorship>('Mentorship', MentorshipSchema);

export default Mentorship;
