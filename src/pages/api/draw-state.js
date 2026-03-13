import fs from 'fs';
import path from 'path';

const DRAW_STATE_FILE = path.join(process.cwd(), 'public', 'data', 'draw-state.json');

export default function handler(req, res) {
  if (req.method === 'GET') {
    try {
      if (!fs.existsSync(DRAW_STATE_FILE)) {
        return res.status(200).json({ spinning: false, currentName: '', winnerId: '' });
      }
      const data = fs.readFileSync(DRAW_STATE_FILE, 'utf8');
      const state = JSON.parse(data);
      return res.status(200).json(state);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to read draw state' });
    }
  } else if (req.method === 'POST') {
    try {
      const state = req.body;
      fs.writeFileSync(DRAW_STATE_FILE, JSON.stringify(state));
      return res.status(200).json({ success: true });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to save draw state' });
    }
  } else if (req.method === 'DELETE') {
    try {
      if (fs.existsSync(DRAW_STATE_FILE)) {
        fs.unlinkSync(DRAW_STATE_FILE);
      }
      return res.status(200).json({ success: true });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to delete draw state' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST', 'DELETE']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
