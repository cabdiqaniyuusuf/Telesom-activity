const express = require('express');
const router = express.Router();

let account = {
  balance: 20000
};

// Router-level middleware: wuxuu shaqeeyaa dhammaan /account requests
router.use((req, res, next) => {
  console.log('Account router middleware la gaadhay');
  next();
});

// Router-level middleware: hubi amount-ka (POST oo kaliya)
const checkAmount = (req, res, next) => {
  const { amount } = req.body;
  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).send({ message: 'Amount sax ah geli' });
  }
  next();
};

// GET /account
router.get('/', (req, res) => {
  res.send({ message: `Your balance is SLSH ${account.balance}` });
});

// POST /account  (body: { "amount": 25000 })
router.post('/', checkAmount, (req, res) => {
  const { amount } = req.body;

  if (amount > account.balance) {
    return res.send({ message: 'Your balance is not sufficient' });
  }

  account.balance -= amount;
  res.send({ message: `Waa la bixiyey. Haraagaagu waa SLSH ${account.balance}` });
});

module.exports = router;