import mongoose, { Schema, Document, Model } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
    _id: mongoose.Types.ObjectId;
    name: string;
    email: string;
    password: string;
    role: 'alumni' | 'admin' | 'student' | 'teacher';
    graduationYear?: number;
    department?: string;
    skills: string[];
    interests: string[];
    currentPosition?: string;
    company?: string;
    location?: string;
    bio?: string;
    linkedIn?: string;
    github?: string;
    availableForMentorship: boolean;
    profileImage?: string;
    createdAt: Date;
    comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ['alumni', 'admin', 'student', 'teacher'], default: 'alumni' },
    graduationYear: { type: Number },
    department: { type: String },
    skills: [{ type: String }],
    interests: [{ type: String }],
    currentPosition: { type: String },
    company: { type: String },
    location: { type: String },
    bio: { type: String },
    linkedIn: { type: String },
    github: { type: String },
    availableForMentorship: { type: Boolean, default: false },
    profileImage: { type: String },
    createdAt: { type: Date, default: Date.now }
});

// Hash password before saving
UserSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 12);
});

// Compare password method
UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
    return bcrypt.compare(candidatePassword, this.password);
};

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
