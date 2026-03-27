const express = require('express');
const app = express();

app.all('*', (req, res) => {
  res.json(req.headers);
});

app.listen(3000, () => {
  console.log('Server running');
});
