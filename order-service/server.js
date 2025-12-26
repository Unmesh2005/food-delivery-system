const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const routes = require('./routes');

const app = express();
const PORT = 4002;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/', routes);

app.listen(PORT, () => {
    console.log(`Order Service running on port ${PORT}`);
});
