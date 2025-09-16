const express = require('express');
const router = express.Router();

// Simple session gate
function requireAuth(req, res, next) {
  if (req.session && req.session.isAdmin) return next();
  return res.redirect('/admin/login');
}

// Login page
router.get('/login', (req, res) => {
  if (req.session && req.session.isAdmin) return res.redirect('/admin/dashboard');
  res.render('login', { error: null });
});

// Login submit
router.post('/login', (req, res) => {
  const { password } = req.body;
  const HARDCODED_PASSWORD = 'jassi is hammad'; // <-- Change password here if needed
  if (password === HARDCODED_PASSWORD) {
    req.session.isAdmin = true;
    return res.redirect('/admin/dashboard');
  }
  res.render('login', { error: 'Invalid password' });
});

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/admin/login');
  });
});

// Dashboard (EJS)
router.get('/dashboard', requireAuth, (req, res) => {
  const data = req.app.locals.readDb();
  res.render('dashboard', { players: data.players || [] });
});

// Players CRUD (EJS page + JSON endpoints)
router.get('/players', requireAuth, (req, res) => {
  const data = req.app.locals.readDb();
  res.render('players', { players: data.players || [] });
});

router.post('/players', requireAuth, (req, res) => {
  const data = req.app.locals.readDb();
  const { username, rank, coins } = req.body;
  const player = {
    id: Date.now(),
    username: String(username || '').trim(),
    rank: String(rank || '').trim(),
    coins: parseInt(coins || 0)
  };
  data.players.push(player);
  req.app.locals.writeDb(data);
  req.app.locals.io.emit('players:update', data.players);
  res.redirect('/admin/players');
});

router.post('/players/:id', requireAuth, (req, res) => {
  const data = req.app.locals.readDb();
  const id = parseInt(req.params.id);
  const idx = (data.players || []).findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).send('Player not found');
  const { username, rank, coins } = req.body;
  data.players[idx] = {
    ...data.players[idx],
    username: String(username || data.players[idx].username).trim(),
    rank: String(rank || data.players[idx].rank).trim(),
    coins: parseInt(coins || data.players[idx].coins)
  };
  req.app.locals.writeDb(data);
  req.app.locals.io.emit('players:update', data.players);
  res.redirect('/admin/players');
});

router.post('/players/:id/delete', requireAuth, (req, res) => {
  const data = req.app.locals.readDb();
  const id = parseInt(req.params.id);
  data.players = (data.players || []).filter(p => p.id !== id);
  req.app.locals.writeDb(data);
  req.app.locals.io.emit('players:update', data.players);
  res.redirect('/admin/players');
});

module.exports = router;


