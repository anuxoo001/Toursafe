import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IEFIR extends Document {
  tourist?: mongoose.Types.ObjectId;
  filed_at?: Date;
  police_dept?: mongoose.Types.ObjectId;
  description?: string;
  location?: mongoose.Types.ObjectId;
}

const EFIRSchema = new Schema<IEFIR>({
  tourist: { type: Schema.Types.ObjectId, ref: 'Tourist' },
  filed_at: { type: Date, default: Date.now },
  police_dept: { type: Schema.Types.ObjectId, ref: 'Police' },
  description: { type: String },
  location: { type: Schema.Types.ObjectId, ref: 'Location' },
});

const EFIR: Model<IEFIR> = mongoose.models.EFIR || mongoose.model<IEFIR>('EFIR', EFIRSchema);
export default EFIR;
