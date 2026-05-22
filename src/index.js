const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(express.json());

const MIMO_API_KEY = process.env.MIMO_API_KEY;
const MIMO_BASE_URL = 'https://api.xiaomimimo.com/v1';

app.post('/api/analyze', async (req, res) => {
  try {
    const { input } = req.body;
    
    const response = await axios.post(`${MIMO_BASE_URL}/chat/completions`, {
      model: 'mimo-v2-pro',
      messages: [{
        role: 'system',
        content: 'Enterprise-grade real-time translation API with context awareness and domain specialization using Xiaomi MiMo API'
      }, {
        role: 'user',
        content: input
      }],
      temperature: 0.7,
      max_tokens: 2000
    }, {
      headers: { 'Authorization': `Bearer ${MIMO_API_KEY}` }
    });

    res.json({ success: true, result: response.data.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log('🚀 Real-time Translation API running on http://localhost:3000');
  console.log('✨ Powered by Xiaomi MiMo API');
});
