import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  description: String,
  rating: { type: Number, min: 1, max: 5 },
}, { timestamps: true });

export default mongoose.model('Task', taskSchema);
