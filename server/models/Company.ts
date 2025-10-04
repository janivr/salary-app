import mongoose, { Schema, Document } from 'mongoose';

export interface ICompany extends Document {
  name: string;
  code: string;
  adminId: string;
}

const companySchema = new Schema<ICompany>({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  adminId: { type: String, required: true }
});

export default mongoose.model<ICompany>('Company', companySchema);