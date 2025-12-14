import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IEvent extends Document {
    _id: mongoose.Types.ObjectId;
    title: string;
    description: string;
    date: Date;
    location: string;
    type: 'reunion' | 'webinar' | 'networking' | 'workshop';
    organizer: mongoose.Types.ObjectId;
    attendees: mongoose.Types.ObjectId[];
    maxCapacity: number;
    image?: string;
    createdAt: Date;
}

const EventSchema = new Schema<IEvent>({
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    type: { type: String, enum: ['reunion', 'webinar', 'networking', 'workshop'], required: true },
    organizer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    attendees: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    maxCapacity: { type: Number, default: 100 },
    image: { type: String },
    createdAt: { type: Date, default: Date.now }
});

const Event: Model<IEvent> = mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);

export default Event;
