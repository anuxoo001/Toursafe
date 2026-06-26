import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IEContact extends Document {
  name: string;
  email?: string;
  phn_no?: string;
  gender?: string;
  relation?: string;
  tourist?: mongoose.Types.ObjectId;
  location?: mongoose.Types.ObjectId;
  alert?: mongoose.Types.ObjectId[];
}

const EContactSchema = new Schema<IEContact>({
  name: { type: String, required: true, maxlength: 100 },
  email: { type: String, maxlength: 150 },
  phn_no: { type: String, maxlength: 15 },
  gender: { type: String, maxlength: 10 },
  relation: { type: String, maxlength: 50 },
  tourist: { type: Schema.Types.ObjectId, ref: 'Tourist' },
  location: { type: Schema.Types.ObjectId, ref: 'Location' },
  alert: [{ type: Schema.Types.ObjectId, ref: 'Alert' }],
});

const EContact: Model<IEContact> = mongoose.models.EContact || mongoose.model<IEContact>('EContact', EContactSchema);
export default EContact;
