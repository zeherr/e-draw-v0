import mongoose from 'mongoose';

const EntrySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      maxlength: 255,
    },
    deviceHash: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['registered', 'blocked'],
      default: 'registered',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Entry || mongoose.model('Entry', EntrySchema);
