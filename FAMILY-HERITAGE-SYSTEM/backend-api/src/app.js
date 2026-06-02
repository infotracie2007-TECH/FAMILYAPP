const express = require('express');
const cors = require('cors');

try { require('dotenv').config(); } catch (e) {}
const { port, env } = require('./config/server');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const familyRoutes = require('./routes/familyRoutes');

app.use('/auth', authRoutes);
app.use('/user', userRoutes);
app.use('/family', familyRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Family Heritage API' });
});

app.use((err, req, res, next) => {
  console.error(err);
  return res.status(500).json({ error: 'Internal server error' });
});

app.get('/health', (req, res) => res.json({ status: 'ok', env }));

app.listen(port, () => console.log(`Server running in ${env} mode on port ${port}`));
