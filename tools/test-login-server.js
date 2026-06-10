const express = require('express');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const app = express();
app.use(express.json());

// Simple CORS for quick local testing
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

const usersFile = path.join(__dirname, '..', 'public', 'data', 'users.json');

app.post('/test-login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

  let users = [];
  try {
    users = JSON.parse(fs.readFileSync(usersFile, 'utf8') || '[]');
  } catch (e) {
    users = [];
  }

  const user = users.find((u) => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  let ok = false;
  try {
    if (typeof user.password === 'string' && user.password.startsWith('$2')) {
      ok = bcrypt.compareSync(password, user.password);
    } else {
      ok = password === user.password;
    }
  } catch (e) {
    ok = false;
  }

  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  return res.json({ ok: true, user: { id: user.id, email: user.email, name: user.name } });
});

const port = process.env.TEST_LOGIN_PORT || 4001;
app.listen(port, () => console.log(`Test login server listening on http://localhost:${port}`));
