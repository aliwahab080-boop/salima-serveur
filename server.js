const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 10000;

// Pour tester que le serveur marche
app.get('/', (req, res) => {
  res.send('Salima Serveur OK - Pi Payment Ready');
});

// Pi - Approve payment
app.post('/api/pi/approve', (req, res) => {
  console.log('Approve:', req.body.paymentId);
  res.json({ approved: true });
});

// Pi - Complete payment
app.post('/api/pi/complete', (req, res) => {
  console.log('Complete:', req.body.paymentId, req.body.txid);
  res.json({ completed: true });
});

// Pi - Cancel payment
app.post('/api/pi/cancel', (req, res) => {
  console.log('Cancel:', req.body.paymentId);
  res.json({ cancelled: true });
});

app.listen(PORT, () => {
  console.log('Serveur Salima sur port ' + PORT);
});
