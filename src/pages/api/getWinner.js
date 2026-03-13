import fs from 'fs';
import path from 'path';
import { getRandomWinner } from '@/utils/randomWinner';

const participantsFile = path.join(process.cwd(), 'public', 'data', 'participants.json');

export default function handler(req, res) {
  try {
    if (!fs.existsSync(participantsFile)) {
      return res.status(400).json({ error: 'No participants registered yet' });
    }

    const data = fs.readFileSync(participantsFile, 'utf8');
    const participants = JSON.parse(data);

    if (participants.length === 0) {
      return res.status(400).json({ error: 'No participants registered' });
    }

    const winner = getRandomWinner(participants);
    res.status(200).json(winner);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get winner' });
  }
}

