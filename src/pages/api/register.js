import fs from 'fs';
import path from 'path';

// Store participants in a JSON file
const participantsFile = path.join(process.cwd(), 'public', 'data', 'participants.json');

function ensureDirectoryExists() {
  const dir = path.dirname(participantsFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function getParticipants() {
  ensureDirectoryExists();
  try {
    if (fs.existsSync(participantsFile)) {
      const data = fs.readFileSync(participantsFile, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    // Silent fail - return empty array
  }
  return [];
}

function saveParticipants(participants) {
  ensureDirectoryExists();
  fs.writeFileSync(participantsFile, JSON.stringify(participants, null, 2));
}

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, phoneNumber } = req.body;

    // Validate input
    if (!name || !phoneNumber) {
      return res.status(400).json({ error: 'Name and phone number are required' });
    }

    const participants = getParticipants();

    // Check if already registered with same phone
    if (participants.some(p => p.phoneNumber === phoneNumber)) {
      return res.status(400).json({ error: 'This phone number is already registered' });
    }

    // Check max participants
    if (participants.length >= 150) {
      return res.status(400).json({ error: 'Maximum 150 participants reached' });
    }

    // Add new participant
    const newParticipant = {
      id: participants.length + 1,
      name: name.trim(),
      phoneNumber: phoneNumber.trim(),
      registeredAt: new Date().toISOString(),
    };

    participants.push(newParticipant);
    saveParticipants(participants);

    res.status(200).json({
      success: true,
      participantId: newParticipant.id,
      message: `Welcome ${name}! You are participant #${newParticipant.id}`,
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
}
