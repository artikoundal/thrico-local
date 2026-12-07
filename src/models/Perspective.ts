import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IPerspectiveTag {
  icon: string;
  text: string;
}

export interface IPerspective {
  firstName: string;
  fullName: string;
  role: string;
  desc: string;
  img: string;
  video: string;
  tags: IPerspectiveTag[];
  order: number;
}

export interface IPerspectiveDocument extends IPerspective, Document {
  createdAt: Date;
  updatedAt: Date;
}

const TagSchema = new Schema<IPerspectiveTag>(
  {
    icon: { type: String, default: '✨' },
    text: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const PerspectiveSchema = new Schema<IPerspectiveDocument>(
  {
    firstName: { type: String, required: true, trim: true },
    fullName: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    desc: { type: String, required: true, trim: true },
    img: { type: String, required: true, trim: true },
    video: { type: String, required: true, trim: true },
    tags: { type: [TagSchema], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Perspective: Model<IPerspectiveDocument> =
  mongoose.models.Perspective ||
  mongoose.model<IPerspectiveDocument>('Perspective', PerspectiveSchema);

export default Perspective;

