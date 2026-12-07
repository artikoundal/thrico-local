import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IEcosystemAgentItem {
  text: string;
  icon: string;
}

export interface IEcosystem {
  tabId: string;
  tabLabel: string;
  bgClass: string;
  heading: string;
  desc: string;
  bestFor: string[];
  targetPage: string;
  agentItems: IEcosystemAgentItem[];
  order: number;
}

export interface IEcosystemDocument extends IEcosystem, Document {
  createdAt: Date;
  updatedAt: Date;
}

const AgentItemSchema = new Schema<IEcosystemAgentItem>(
  {
    text: { type: String, required: true, trim: true },
    icon: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const EcosystemSchema = new Schema<IEcosystemDocument>(
  {
    tabId: { type: String, required: true, trim: true },
    tabLabel: { type: String, required: true, trim: true },
    bgClass: { type: String, default: 'startups-bg', trim: true },
    heading: { type: String, required: true, trim: true },
    desc: { type: String, required: true, trim: true },
    bestFor: { type: [String], default: [] },
    targetPage: { type: String, default: 'built-for/d2c-brands', trim: true },
    agentItems: { type: [AgentItemSchema], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Ecosystem: Model<IEcosystemDocument> =
  mongoose.models.Ecosystem ||
  mongoose.model<IEcosystemDocument>('Ecosystem', EcosystemSchema);

export default Ecosystem;

