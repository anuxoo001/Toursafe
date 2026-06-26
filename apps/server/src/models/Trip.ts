import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITrip extends Document {
  tourist?: mongoose.Types.ObjectId;
  dept?: mongoose.Types.ObjectId;
  start_date: Date;
  end_date?: Date;
  qr_code?: string;
  status?: string;
  location?: mongoose.Types.ObjectId;
}

const TripSchema = new Schema<ITrip>({
  tourist: { type: Schema.Types.ObjectId, ref: 'Tourist' },
  dept: { type: Schema.Types.ObjectId, ref: 'TouristDepartment' },
  start_date: { type: Date, required: true },
  end_date: { type: Date },
  qr_code: { type: String },
  status: { type: String, maxlength: 50 },
  location: { type: Schema.Types.ObjectId, ref: 'Location' },
});

const Trip: Model<ITrip> = mongoose.models.Trip || mongoose.model<ITrip>('Trip', TripSchema);
export default Trip;
