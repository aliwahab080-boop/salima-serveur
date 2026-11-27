const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => { res.send('Salima Serveur OK'); });

function approveHandler(req, res) {
  console.log('Approve:', req.body.paymentId);
  res.json({ approved: true });
}
function completeHandler(req, res) {
  console.log('Complete:', req.body.paymentId);
  res.json({ completed: true });
}

app.post('/api/pi/approve', approveHandler);
app.post('/api/pi/complete', completeHandler);
app.post('/approve', approveHandler);
app.post('/complete', completeHandler);

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log('Serveur sur port ' + PORT));
