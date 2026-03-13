import dbConnect from '@/lib/db';
import Settings from '@/lib/models/Settings';
import crypto from 'crypto';

export default async function handler(req, res) {
  try {
    await dbConnect();
  } catch (error) {
    return res.status(500).json({ error: 'Database connection failed' });
  }

  const { key } = req.query;

  if (!key) {
    return res.status(400).json({ error: 'Key is required' });
  }

  if (req.method === 'GET') {
    try {
      const setting = await Settings.findOne({ key }).lean();
      const hash = crypto.createHash('md5').update(JSON.stringify(setting?.value)).digest('hex');
      
      // Check if client has same version
      const clientHash = req.headers['if-none-match'];
      if (clientHash === hash) {
        return res.status(304).end(); // Not Modified
      }
      
      res.setHeader('ETag', hash);
      res.setHeader('Cache-Control', 'private, max-age=1');
      return res.status(200).json({ value: setting?.value || null });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch setting' });
    }
  }

  if (req.method === 'POST') {
    try {
      const { value } = req.body;

      const setting = await Settings.findOneAndUpdate(
        { key },
        { value },
        { upsert: true, new: true }
      );

      return res.status(200).json(setting);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to update setting' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
