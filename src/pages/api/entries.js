import dbConnect from '@/lib/db';
import Entry from '@/lib/models/Entry';
import crypto from 'crypto';

export default async function handler(req, res) {
  try {
    await dbConnect();
  } catch (error) {
    return res.status(500).json({ error: 'Database connection failed' });
  }

  if (req.method === 'GET') {
    try {
      // Get entries and compute a hash for caching
      const entries = await Entry.find({}).sort({ createdAt: -1 }).lean();
      const hash = crypto.createHash('md5').update(JSON.stringify(entries)).digest('hex');
      
      // Check if client has the same version
      const clientHash = req.headers['if-none-match'];
      if (clientHash === hash) {
        return res.status(304).end(); // Not Modified
      }
      
      // Set ETag for caching
      res.setHeader('ETag', hash);
      res.setHeader('Cache-Control', 'private, max-age=1');
      return res.status(200).json(entries);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch entries' });
    }
  }

  if (req.method === 'POST') {
    try {
      const { name, deviceHash } = req.body;

      if (!name || !deviceHash) {
        return res.status(400).json({ error: 'Name and deviceHash are required' });
      }

      const entry = new Entry({ name, deviceHash });
      await entry.save();
      return res.status(201).json(entry);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to create entry' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
