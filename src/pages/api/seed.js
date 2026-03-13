import dbConnect from '@/lib/db';
import Entry from '@/lib/models/Entry';
import db from '../../../lib/db'
const MOCK_NAMES = [
  'Ahmed Hassan',
  'Fatima Al-Mansoori',
  'Sultan Al-Kaabi',
  'Layla Mohammed',
  'Hassan Al-Mazrouei',
  'Noor Al-Zeedi',
  'Khalid bin Sultan',
  'Sara Al-Qassimi',
  'Mohammed Al-Nuaimi',
  'Aisha Al-Shamsi',
  'Ibrahim Al-Maktoum',
  'Zainab Al-Khaleej',
  'Rashid Al-Falasi',
  'Hana Al-Suwaidi',
  'Omar Al-Marri',
  ...Array.from({ length: 86 }, (_, i) => `Test User ${i + 1}`),
];

export default async function handler(req, res) {
  // PRODUCTION: Seed endpoint is disabled in production
  if (process.env.NODE_ENV === 'production') {
    return res.status(403).json({ error: 'This endpoint is disabled in production' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await dbConnect();
  } catch (error) {
    return res.status(500).json({ error: 'Database connection failed' });
  }

  try {
    // Clear existing entries
    await Entry.deleteMany({});

    // Add mock entries
    const mockEntries = MOCK_NAMES.map((name) => ({
      name,
      deviceHash: Math.random().toString(36).substring(7),
      status: 'registered',
    }));

    const created = await Entry.insertMany(mockEntries);

    return res.status(200).json({
      success: true,
      count: created.length,
      entries: created,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
