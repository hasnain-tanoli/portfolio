import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
    title: string;
    slug: string;
    description: string;
    content: string;
    image: string;
    technologies: string[];
    demoUrl?: string;
    repoUrl?: string;
    createdAt: Date;
}

const ProjectSchema = new Schema<IProject>(
    {
        title: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        description: { type: String, required: true },
        content: { type: String, required: true },
        image: { type: String, required: true },
        technologies: [{ type: String }],
        demoUrl: { type: String },
        repoUrl: { type: String },
    },
    { timestamps: true }
);

export default mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
