const express = require('express');
const accountRouter = require('./routes/account');

const app = express();
const port = 4000;

// Application-level middleware: JSON parser
app.use(express.json());

// Application-level middleware: logger (codsi kasta wuu maraa)
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} | ${req.method} ${req.url}`);
  next();
});

// Router-ka ku xir path-ka /account
app.use('/account', accountRouter);

// Application-level middleware: 404 (route aan jirin)
app.use((req, res) => {
  res.status(404).send({ message: 'Route not found' });
});

app.listen(port, () => console.log(`Server running on port ${port}`));