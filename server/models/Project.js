import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ''
    },
    category: {
      type: String,
      enum: ['Web Development', 'Research', 'Design', 'Coursework', 'Other'],
      default: 'Other'
    },
    status: {
      type: String,
      enum: ['Not Started', 'In Progress', 'Completed'],
      default: 'Not Started'
    },
    deadline: Date,
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

projectSchema.index({ owner: 1, status: 1 });
projectSchema.index({ owner: 1, title: 'text', description: 'text' });

export default mongoose.model('Project', projectSchema);
