import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITouristDepartment extends Document {
  name?: string;
  region?: string;
  phn_no?: string;
  password?: string;
  tourist?: mongoose.Types.ObjectId;
}

const TouristDepartmentSchema = new Schema<ITouristDepartment>({
  name: { type: String, maxlength: 100 },
  region: { type: String, maxlength: 100 },
  phn_no: { type: String, maxlength: 15 },
  password: { type: String, maxlength: 255 },
  tourist: { type: Schema.Types.ObjectId, ref: 'Tourist' },
});

TouristDepartmentSchema.index({ name: 1, region: 1 }, { unique: true });

const TouristDepartment: Model<ITouristDepartment> = mongoose.models.TouristDepartment || mongoose.model<ITouristDepartment>('TouristDepartment', TouristDepartmentSchema);
export default TouristDepartment;
