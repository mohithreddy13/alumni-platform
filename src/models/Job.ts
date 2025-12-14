import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IJob extends Document {
    _id: mongoose.Types.ObjectId;
    title: string;
    company: string;
    description: string;
    location: string;
    type: 'fulltime' | 'internship' | 'parttime';
    skills: string[];
    postedBy: mongoose.Types.ObjectId;
    applicationLink: string;
    salary?: string;
    deadline: Date;
    createdAt: Date;
}

const JobSchema = new Schema<IJob>({
    title: { type: String, required: true },
    company: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    type: { type: String, enum: ['fulltime', 'internship', 'parttime'], required: true },
    skills: [{ type: String }],
    postedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    applicationLink: { type: String, required: true },
    salary: { type: String },
    deadline: { type: Date, required: true },
    createdAt: { type: Date, default: Date.now }
});

const Job: Model<IJob> = mongoose.models.Job || mongoose.model<IJob>('Job', JobSchema);

export default Job;
