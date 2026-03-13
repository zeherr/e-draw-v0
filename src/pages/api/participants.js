import fs from 'fs';
import path from 'path';

const participantsFile = path.join(process.cwd(), 'public', 'data', 'participants.json');

export default function handler(req, res) {
  try {
    if (fs.existsSync(participantsFile)) {
      const data = fs.readFileSync(participantsFile, 'utf8');
      const participants = JSON.parse(data);
      return res.status(200).json(participants);
    }
    res.status(200).json([]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch participants' });
  }
}
