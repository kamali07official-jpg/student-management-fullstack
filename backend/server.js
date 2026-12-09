require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const db = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', require('./routes/students'));
app.use('/api', (req, res) => res.status(404).json({ success: false, message: 'Route not found' }));

// In production the built React app is served by this same server (one deployment = one live demo link)
const dist = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

const PORT = process.env.PORT || 5000;
db.init()
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch((e) => { console.error('Database connection failed:', e.message); process.exit(1); });
