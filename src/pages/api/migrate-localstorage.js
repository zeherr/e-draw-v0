import { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'public', 'data');
const ENTRIES_FILE = path.join(DATA_DIR, 'entries.json');
const BLOCKED_FILE = path.join(DATA_DIR, 'blocked.json');
const WINNERS_HISTORY_FILE = path.join(DATA_DIR, 'winners_history.json');
const DRAW_STATE_FILE = path.join(DATA_DIR, 'draw_state.json');
const REGISTERED_FILE = path.join(DATA_DIR, 'registered_devices.json');

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const { entries, blocked, winnersHistory, drawState, registeredDevices } = req.body;
    if (entries) fs.writeFileSync(ENTRIES_FILE, JSON.stringify(entries));
    if (blocked !== undefined) fs.writeFileSync(BLOCKED_FILE, JSON.stringify(blocked));
    if (winnersHistory) fs.writeFileSync(WINNERS_HISTORY_FILE, JSON.stringify(winnersHistory));
    if (drawState) fs.writeFileSync(DRAW_STATE_FILE, JSON.stringify(drawState));
    if (registeredDevices) fs.writeFileSync(REGISTERED_FILE, JSON.stringify(registeredDevices));
    return res.status(200).json({ success: true });
  } catch (e) {
    return res.status(500).json({ error: 'Failed to save data' });
  }
}
