const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const PI_API_KEY = process.env.PI_API_KEY;
const PI_API = "https://api.minepi.com/v2/payments";

app.get('/', (req, res) => { res.send('Salima Serveur OK'); });

app.post('/approve', async (req, res) => {
  const { paymentId } = req.body;
  console.log('Approve:', paymentId);
  try {
    const r = await fetch(`${PI_API}/${paymentId}/approve`, {
      method: 'POST',
      headers: { 'Authorization': `Key ${PI_API_KEY}`, 'Content-Type': 'application/json' }
    });
    const data = await r.json();
    console.log('Pi approve:', data);
    res.json(data);
  } catch(e){ console.log(e); res.status(500).json({error: e.message}); }
});

app.post('/complete', async (req, res) => {
  const { paymentId, txid } = req.body;
  console.log('Complete:', paymentId, txid);
  try {
    const r = await fetch(`${PI_API}/${paymentId}/complete`, {
      method: 'POST',
      headers: { 'Authorization': `Key ${PI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ txid })
    });
    const data = await r.json();
    console.log('Pi complete:', data);
    res.json(data);
  } catch(e){ console.log(e); res.status(500).json({error: e.message}); }
});

app.post('/api/pi/approve', async (req,res)=>{ req.url='/approve'; app.handle(req,res); });
app.post('/api/pi/complete', async (req,res)=>{ req.url='/complete'; app.handle(req,res); });

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log('Salima sur port ' + PORT));
