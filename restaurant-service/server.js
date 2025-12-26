const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const routes = require('./routes');

const app = express();
const PORT = 4001;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/', routes);

app.listen(PORT, () => {
    console.log(`Restaurant Service running on port ${PORT}`);
});
