const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const routes = require('./routes');

const app = express();
const PORT = 4003;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/', routes);

app.listen(PORT, () => {
    console.log(`Delivery Service running on port ${PORT}`);
});
