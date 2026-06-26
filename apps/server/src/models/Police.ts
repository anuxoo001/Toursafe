import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPolice extends Document {
  name?: string;
  area?: string;
  tourist?: mongoose.Types.ObjectId;
  phn_no?: string;
  region?: string;
  password?: string;
  alert?: mongoose.Types.ObjectId[];
  e_fir?: mongoose.Types.ObjectId[];
}

const PoliceSchema = new Schema<IPolice>({
  name: { type: String, maxlength: 100 },
  area: { type: String, maxlength: 100 },
  tourist: { type: Schema.Types.ObjectId, ref: 'Tourist' },
  phn_no: { type: String, maxlength: 15 },
  region: { type: String, maxlength: 100 },
  password: { type: String, maxlength: 255 },
  alert: [{ type: Schema.Types.ObjectId, ref: 'Alert' }],
  e_fir: [{ type: Schema.Types.ObjectId, ref: 'EFIR' }],
});

const Police: Model<IPolice> = mongoose.models.Police || mongoose.model<IPolice>('Police', PoliceSchema);
export default Police;
