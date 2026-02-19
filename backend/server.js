// Capstone/admin/backend/server.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

// Firebase Admin SDK
const admin = require('firebase-admin');
const serviceAccount = require('./firebase-service-account.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();
db.settings({ ignoreUndefinedProperties: true });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(morgan('tiny'));
app.use(express.json());

app.get('/api/admin', (req, res) => {
  res.json({ message: 'Admin backend is running!' });
});

// GET all patients
app.get('/api/admin/patients', async (req, res) => {
  try {
    const snapshot = await db.collection('patients')
      .orderBy('createdAt', 'desc')
      .get();
    
    const patients = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    res.json(patients);
  } catch (err) {
    console.error('Firestore error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Admin backend running on http://localhost:${PORT}`);
  console.log(`🔥 Connected to Firebase Firestore`);
});