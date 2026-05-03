import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Election Guide Backend is running' });
});

// Mock endpoint for verifying eligibility (server-side logic matching frontend)
app.post('/api/verify-eligibility', (req, res) => {
  const { age, isCitizen } = req.body;
  
  if (!isCitizen) {
    return res.json({ eligible: false, reason: 'ineligible_citizen' });
  }
  
  if (age < 18) {
    return res.json({ eligible: false, reason: 'ineligible_age' });
  }
  
  return res.json({ eligible: true });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
