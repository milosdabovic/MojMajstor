// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname,'uploads'))); // omogucavamo pristup uploads folderu

// Povezivanje sa MongoDB
mongoose.connect(process.env.MONGO_URI).then(() => console.log('MongoDB povezan...')).catch(err => console.log(err));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/profile', require('./routes/profile'));
app.use('/api/masters', require('./routes/masters'));

app.get('/', (req, res) => {
  res.send('API radi...');
});

app.listen(PORT, () => console.log(`Server radi na portu ${PORT}`));