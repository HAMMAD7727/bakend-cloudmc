// Express + EJS + Session + Socket.IO admin panel with file-based DB
const path = require('path');
const fs = require('fs');
const express = require('express');
const session = require('express-session');
const http = require('http');
const socketio = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketio(server);

const PORT = process.env.PORT || 3000;

// ===== File DB helpers =====
// Location of local DB file used by admin. Change path if needed.
const DB_FILE = path.join(__dirname, 'db.json'); // <-- db.json path

function readDb() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify({ players: [] }, null, 2));
    }
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw || '{"players": []}');
  } catch (e) {
    console.error('Failed to read db.json:', e);
    return { players: [] };
  }
}

function writeDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (e) {
    console.error('Failed to write db.json:', e);
    return false;
  }
}

// Expose db helpers to routes via app locals
app.locals.readDb = readDb;
app.locals.writeDb = writeDb;
app.locals.io = io;

// ===== App setup =====
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Sessions (single hardcoded password used on login)
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'cloudmc-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 8 },
  })
);

// Simple index points to existing static site
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Admin routes (Express + EJS + Sessions)
const adminRoutes = require('./routes/admin');
app.use('/admin', adminRoutes);

// Socket.IO: broadcast current players on connection
io.on('connection', (socket) => {
  const data = readDb();
  socket.emit('players:update', data.players || []);
});

// Start server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Admin panel: http://localhost:${PORT}/admin/login`);
});
