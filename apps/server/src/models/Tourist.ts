import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITourist extends Document {
  private_key?: string;
  public_key: string;
  name: string;
  email: string;
  dob?: Date;
  gender?: string;
  created_at?: Date;
  trip_status?: string;
  code: number;
  password: string;
  phn_no: string;
  aadhar_no: string;
}

const TouristSchema = new Schema<ITourist>(
  {
    private_key: { type: String },
    public_key: { type: String, required: true },
    name: { type: String, required: true, maxlength: 100 },
    email: { type: String, required: true, unique: true, maxlength: 150 },
    dob: { type: Date },
    gender: { type: String, maxlength: 10 },
    created_at: { type: Date, default: Date.now },
    trip_status: { type: String, maxlength: 50 },
    code: { type: Number, required: true },
    password: { type: String, required: true, maxlength: 255 },
    phn_no: { type: String, required: true },
    aadhar_no: { type: String, required: true, unique: true },
  },
  {
    timestamps: false,
  }
);

const Tourist: Model<ITourist> = mongoose.models.Tourist || mongoose.model<ITourist>('Tourist', TouristSchema);
export default Tourist;
