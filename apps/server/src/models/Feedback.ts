import mongoose, { Schema, Document, Model } from 'mongoose';
import { ITourist } from './Tourist';

export interface IFeedback extends Document {
  tourist?: ITourist['_id'];
  rating?: number;
  comments?: string;
  suggestion?: string;
  created_at?: Date;
}

const FeedbackSchema = new Schema<IFeedback>({
  tourist: { type: Schema.Types.ObjectId, ref: 'Tourist' },
  rating: { type: Number },
  comments: { type: String },
  suggestion: { type: String },
  created_at: { type: Date, default: Date.now },
});

const Feedback: Model<IFeedback> = mongoose.models.Feedback || mongoose.model<IFeedback>('Feedback', FeedbackSchema);
export default Feedback;
