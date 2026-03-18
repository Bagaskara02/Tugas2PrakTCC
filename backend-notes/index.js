const express = require('express');
const cors = require('cors');
const db = require('./config/database.js');
const noteRoutes = require('./routes/noteRoutes.js');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', noteRoutes);

(async () => {
    try {
        await db.authenticate();
        console.log('Database Connected...');
        await db.sync();
    } catch (error) {
        console.error('Connection error:', error);
    }
})();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server up and running on port ${PORT}`));