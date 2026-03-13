import fs from 'fs';
import path from 'path';
import { getRandomWinner } from '@/utils/randomWinner';

const WINNER_FILE = path.join(process.cwd(), 'public', 'data', 'winner.json');

export default function handler(req, res) {
  if (req.method === 'GET') {
    try {
      if (!fs.existsSync(WINNER_FILE)) {
        return res.status(200).json(null);
      }
      const data = fs.readFileSync(WINNER_FILE, 'utf8');
      const winner = JSON.parse(data);
      return res.status(200).json(winner);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to read winner' });
    }
  } else if (req.method === 'POST') {
    try {
      // If request is to pick a winner from participants
      if (req.body && req.body.request === 'pick' && Array.isArray(req.body.participants)) {
        const winner = getRandomWinner(req.body.participants);
        fs.writeFileSync(WINNER_FILE, JSON.stringify(winner));
        return res.status(200).json(winner);
      }
      // Otherwise, just save the provided winner
      const winner = req.body;
      fs.writeFileSync(WINNER_FILE, JSON.stringify(winner));
      return res.status(200).json({ success: true });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to save winner' });
    }
  } else if (req.method === 'DELETE') {
    try {
      if (fs.existsSync(WINNER_FILE)) {
        fs.unlinkSync(WINNER_FILE);
      }
      return res.status(200).json({ success: true });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to delete winner' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST', 'DELETE']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
