import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { join } from 'node:path';
import fs from 'node:fs/promises';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

/**
 * Serve static files from /public
 */
const publicFolder = join(import.meta.dirname, '../public');
app.use(
  express.static(publicFolder, {
    maxAge: '1d',
    index: false,
    redirect: false,
  }),
);

// Simple JSON-file "database" for users
const usersFile = join(import.meta.dirname, '../public/data/users.json');
const JWT_SECRET = process.env['JWT_SECRET'] || 'dev-secret-change-me';

app.use(express.json());

async function readUsers() {
  try {
    const raw = await fs.readFile(usersFile, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (e) {
    return [];
  }
}

async function writeUsers(users: any[]) {
  await fs.mkdir(join(import.meta.dirname, '../public/data'), { recursive: true });
  await fs.writeFile(usersFile, JSON.stringify(users, null, 2), 'utf8');
}

function createToken(payload: object) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

interface AuthRequest extends Request {
  user?: any;
}

function authMiddleware(req: AuthRequest, res: Response, next: NextFunction): void {
  const auth = req.headers['authorization'];
  if (!auth) {
    res.status(401).json({ error: 'Missing authorization' });
    return;
  }
  const parts = (auth as string).split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    res.status(401).json({ error: 'Invalid authorization' });
    return;
  }
  try {
    const payload = jwt.verify(parts[1], JWT_SECRET) as any;
    req.user = payload;
    next();
    return;
  } catch (e) {
    res.status(401).json({ error: 'Invalid token' });
    return;
  }
}

// Register endpoint
app.post('/api/register', async (req: Request, res: Response): Promise<void> => {
  const { email, password, name } = req.body || {};
  if (!email || !password) {
    res.status(400).json({ error: 'Email and password required' });
    return;
  }
  const users = await readUsers();
  if (users.find((u: any) => u.email === email)) {
    res.status(409).json({ error: 'User exists' });
    return;
  }
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  const newUser = { id: Date.now(), email, password: hash, name: name || '' };
  users.push(newUser);
  await writeUsers(users);
  const token = createToken({ id: newUser.id, email: newUser.email });
  res.json({ token, user: { id: newUser.id, email: newUser.email, name: newUser.name } });
  return;
});

// Login endpoint
app.post('/api/login', async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    res.status(400).json({ error: 'Email and password required' });
    return;
  }
  const users = await readUsers();
  const user = users.find((u: any) => u.email === email);
  if (!user) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }
  let ok = false;
  // Support both bcrypt-hashed passwords and plain-text (for seeded/test users)
  try {
    if (typeof user.password === 'string' && user.password.startsWith('$2')) {
      ok = await bcrypt.compare(password, user.password);
    } else {
      ok = password === user.password;
    }
  } catch (e) {
    ok = false;
  }
  if (!ok) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }
  const token = createToken({ id: user.id, email: user.email });
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  return;
});

// Profile (protected)
app.get('/api/profile', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  const users = await readUsers();
  const user = users.find((u: any) => u.id === req.user?.id);
  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  res.json({ id: user.id, email: user.email, name: user.name });
  return;
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
