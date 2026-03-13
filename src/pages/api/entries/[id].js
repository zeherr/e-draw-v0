import dbConnect from '@/lib/db';
import Entry from '@/lib/models/Entry';
import mongoose from 'mongoose';

export default async function handler(req, res) {
  try {
    await dbConnect();
  } catch (error) {
    return res.status(500).json({ error: 'Database connection failed' });
  }

  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'Entry ID is required' });
  }

  if (req.method === 'DELETE') {
    try {
      // Handle both MongoDB ObjectIds and regular IDs
      let query;
      
      if (mongoose.Types.ObjectId.isValid(id)) {
        query = { _id: new mongoose.Types.ObjectId(id) };
      } else {
        query = { id: id };
      }

      const result = await Entry.findOneAndDelete(query);

      if (!result) {
        return res.status(404).json({ error: 'Entry not found' });
      }

      return res.status(200).json({ success: true, message: 'Entry deleted' });
    } catch (error) {
      console.error('Delete error:', error);
      return res.status(500).json({ error: 'Failed to delete entry' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
