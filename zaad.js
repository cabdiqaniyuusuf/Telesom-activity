const express = require('express');
const app = express();
const port = 4000;

app.use(express.json());

let account = {
  balance: 20000
};






app.get('/account', (req, res) => {
  res.send({ message: `Your balance is SLSH ${account.balance}` });
});


app.post('/account', (req, res) => {
  res.send({ message: 'Your balance is not sufficient' });
});

app.listen(port, () => console.log(`Server running on port ${port}`));