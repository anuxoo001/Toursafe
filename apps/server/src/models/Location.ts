import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ILocation extends Document {
  tourist?: mongoose.Types.ObjectId;
  timestamps?: Date;
  latitude?: number;
  longitude?: number;
  alert?: mongoose.Types.ObjectId[];
  e_fir?: mongoose.Types.ObjectId[];
  trip?: mongoose.Types.ObjectId[];
}

const LocationSchema = new Schema<ILocation>({
  tourist: { type: Schema.Types.ObjectId, ref: 'Tourist' },
  timestamps: { type: Date, default: Date.now },
  latitude: { type: Number },
  longitude: { type: Number },
  alert: [{ type: Schema.Types.ObjectId, ref: 'Alert' }],
  e_fir: [{ type: Schema.Types.ObjectId, ref: 'EFIR' }],
  trip: [{ type: Schema.Types.ObjectId, ref: 'Trip' }],
});

const Location: Model<ILocation> = mongoose.models.Location || mongoose.model<ILocation>('Location', LocationSchema);
export default Location;
