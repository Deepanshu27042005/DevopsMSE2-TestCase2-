const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Node.js API is running successfully'
  });
});

app.get('/api/status', (req, res) => {
  res.json({
    success: true,
    message: 'API working correctly'
  });
});

app.post('/api/data', (req, res) => {
  const body = req.body;

  res.json({
    message: 'Data received successfully',
    data: body
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});