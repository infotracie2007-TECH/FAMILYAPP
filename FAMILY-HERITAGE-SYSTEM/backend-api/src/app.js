const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Load env in dev
try { require('dotenv').config(); } catch (e) {}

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

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
