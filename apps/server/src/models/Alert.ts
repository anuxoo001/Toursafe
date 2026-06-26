import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAlert extends Document {
  tourist?: mongoose.Types.ObjectId;
  location?: mongoose.Types.ObjectId;
  alert_type?: string;
  status?: string;
  created_at?: Date;
  notified_police?: mongoose.Types.ObjectId;
  notified_econtact?: mongoose.Types.ObjectId;
  dept_id?: number;
}

const AlertSchema = new Schema<IAlert>({
  tourist: { type: Schema.Types.ObjectId, ref: 'Tourist' },
  location: { type: Schema.Types.ObjectId, ref: 'Location' },
  alert_type: { type: String, maxlength: 50 },
  status: { type: String, maxlength: 50 },
  created_at: { type: Date, default: Date.now },
  notified_police: { type: Schema.Types.ObjectId, ref: 'Police' },
  notified_econtact: { type: Schema.Types.ObjectId, ref: 'EContact' },
  dept_id: { type: Number },
});

const Alert: Model<IAlert> = mongoose.models.Alert || mongoose.model<IAlert>('Alert', AlertSchema);
export default Alert;
