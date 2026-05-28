// ─── THE BOOK RIVER — Node.js Backend Server ───
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const morgan = require('morgan');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'bookriver_secret_key_2026';

// ─── MIDDLEWARE ───
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(express.static('../frontend/public'));

// ─── IN-MEMORY DATABASE ───
const db = {
  users: [
    {
      id: 'admin-001',
      name: 'Admin User',
      email: 'admin@bookriver.in',
      phone: '9999999999',
      password: bcrypt.hashSync('admin123', 10),
      role: 'admin',
      createdAt: new Date('2025-01-01')
    },
    {
      id: 'student-001',
      name: 'Rahul Sharma',
      email: 'rahul@student.in',
      phone: '9876543210',
      password: bcrypt.hashSync('student123', 10),
      role: 'student',
      createdAt: new Date('2025-06-01')
    }
  ],

  books: [
    { id: 'b1', title: 'The God of Small Things', author: 'Arundhati Roy', category: 'Fiction', isbn: '978-0-679-45731-2', language: 'English', totalCopies: 5, availableCopies: 4, rating: 4.6, emoji: '🌺', color: '#0d5c75', addedBy: 'admin-001', addedAt: new Date() },
    { id: 'b2', title: 'Wings of Fire', author: 'A.P.J. Abdul Kalam', category: 'Science & Tech', isbn: '978-8-17-371146-6', language: 'English', totalCopies: 8, availableCopies: 8, rating: 4.9, emoji: '🚀', color: '#f26f21', addedBy: 'admin-001', addedAt: new Date() },
    { id: 'b3', title: 'Gitanjali', author: 'Rabindranath Tagore', category: 'Poetry & Classics', isbn: '978-1-60-459174-3', language: 'Bengali/English', totalCopies: 3, availableCopies: 3, rating: 4.8, emoji: '✍️', color: '#dfb236', addedBy: 'admin-001', addedAt: new Date() },
    { id: 'b4', title: 'The Rozabal Line', author: 'Ashwin Sanghi', category: 'Fiction', isbn: '978-9-38-162634-4', language: 'English', totalCopies: 4, availableCopies: 2, rating: 4.5, emoji: '🔍', color: '#c23b22', addedBy: 'admin-001', addedAt: new Date() },
    { id: 'b5', title: 'Corporate Chanakya', author: 'Radhakrishnan Pillai', category: 'Business & Self-Help', isbn: '978-8-17-992971-1', language: 'Hindi/English', totalCopies: 6, availableCopies: 5, rating: 4.4, emoji: '🌱', color: '#1b7a43', addedBy: 'admin-001', addedAt: new Date() },
    { id: 'b6', title: 'Autobiography of a Yogi', author: 'Paramahansa Yogananda', category: 'Philosophy & Spirituality', isbn: '978-8-18-953551-3', language: 'English', totalCopies: 4, availableCopies: 4, rating: 4.9, emoji: '🧘', color: '#5c1a3a', addedBy: 'admin-001', addedAt: new Date() },
    { id: 'b7', title: 'Train to Pakistan', author: 'Khushwant Singh', category: 'Mythology & History', isbn: '978-0-80-213221-5', language: 'English', totalCopies: 5, availableCopies: 5, rating: 4.7, emoji: '🚂', color: '#6b3a1a', addedBy: 'admin-001', addedAt: new Date() },
    { id: 'b8', title: "Midnight's Children", author: 'Salman Rushdie', category: 'Fiction', isbn: '978-0-81-297653-3', language: 'English', totalCopies: 3, availableCopies: 1, rating: 4.5, emoji: '🕛', color: '#1a3a5c', addedBy: 'admin-001', addedAt: new Date() },
    { id: 'b9', title: 'The Discovery of India', author: 'Jawaharlal Nehru', category: 'Mythology & History', isbn: '978-0-14-303103-1', language: 'English', totalCopies: 4, availableCopies: 4, rating: 4.8, emoji: '🌍', color: '#0d5c75', addedBy: 'admin-001', addedAt: new Date() },
    { id: 'b10', title: 'Scion of Ikshvaku', author: 'Amish Tripathi', category: 'Mythology & History', isbn: '978-9-38-515214-6', language: 'English/Hindi', totalCopies: 6, availableCopies: 6, rating: 4.6, emoji: '🏹', color: '#f26f21', addedBy: 'admin-001', addedAt: new Date() },
    { id: 'b11', title: 'Introduction to Algorithms', author: 'Cormen et al.', category: 'Programming', isbn: '978-0-26-204630-5', language: 'English', totalCopies: 5, availableCopies: 5, rating: 4.7, emoji: '💻', color: '#1a3a5c', addedBy: 'admin-001', addedAt: new Date() },
    { id: 'b12', title: 'A Brief History of Time', author: 'Stephen Hawking', category: 'Science & Tech', isbn: '978-0-55-317521-1', language: 'English', totalCopies: 4, availableCopies: 3, rating: 4.8, emoji: '🌌', color: '#0d5c75', addedBy: 'admin-001', addedAt: new Date() }
  ],

  // Issued books records
  transactions: [
    {
      id: 'txn-001',
      bookId: 'b4',
      userId: 'student-001',
      issueDate: new Date('2026-05-10'),
      dueDate: new Date('2026-05-24'),
      returnDate: null,
      status: 'issued',
      fine: 0
    },
    {
      id: 'txn-002',
      bookId: 'b8',
      userId: 'student-001',
      issueDate: new Date('2026-05-15'),
      dueDate: new Date('2026-05-29'),
      returnDate: null,
      status: 'issued',
      fine: 0
    }
  ],

  // Password reset tokens
  resetTokens: {},

  // OTP store
  otpStore: {}
};

// ─── FINE CALCULATION ───
const FINE_PER_DAY = 5; // ₹5 per day
const ISSUE_DAYS = 14;

function calculateFine(dueDate, returnDate = new Date()) {
  const due = new Date(dueDate);
  const ret = new Date(returnDate);
  const diffMs = ret - due;
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays * FINE_PER_DAY : 0;
}

// ─── AUTH MIDDLEWARE ───
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access denied. Please login.' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
}

function adminOnly(req, res, next) {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access required.' });
  next();
}

// ─── HELPER: Get enriched transaction ───
function enrichTransaction(txn) {
  const book = db.books.find(b => b.id === txn.bookId);
  const user = db.users.find(u => u.id === txn.userId);
  const fine = txn.status === 'issued' ? calculateFine(txn.dueDate) : txn.fine;
  return { ...txn, book, user: user ? { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role } : null, fine };
}

// ════════════════════════════════════════════════════
// AUTH ROUTES
// ════════════════════════════════════════════════════

// POST /api/auth/register
app.post('/api/auth/register', async (req, res) => {
  const { name, email, phone, password, role = 'student' } = req.body;
  if (!name || !email || !phone || !password)
    return res.status(400).json({ error: 'All fields required.' });
  if (db.users.find(u => u.email === email))
    return res.status(400).json({ error: 'Email already registered.' });
  if (db.users.find(u => u.phone === phone))
    return res.status(400).json({ error: 'Phone already registered.' });

  const hashedPass = await bcrypt.hash(password, 10);
  const newUser = {
    id: uuidv4(),
    name, email, phone,
    password: hashedPass,
    role: role === 'admin' ? 'student' : role, // Only admin can create admin
    createdAt: new Date()
  };
  db.users.push(newUser);
  const token = jwt.sign({ id: newUser.id, email: newUser.email, role: newUser.role, name: newUser.name }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ message: 'Registration successful!', token, user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role } });
});

// POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: 'Email and password required.' });

  const user = db.users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid email or password.' });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: 'Invalid email or password.' });

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ message: 'Login successful!', token, user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role } });
});

// POST /api/auth/forgot-password  (simulated OTP)
app.post('/api/auth/forgot-password', (req, res) => {
  const { email } = req.body;
  const user = db.users.find(u => u.email === email);
  if (!user) return res.status(404).json({ error: 'No account found with this email.' });
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  db.otpStore[email] = { otp, expiresAt: Date.now() + 10 * 60 * 1000 };
  console.log(`[OTP for ${email}]: ${otp}`); // In production, send via SMS/email
  res.json({ message: `OTP sent to ${email}. (Simulated: Check server console)`, hint: otp }); // Remove hint in production
});

// POST /api/auth/reset-password
app.post('/api/auth/reset-password', async (req, res) => {
  const { email, otp, newPassword } = req.body;
  const record = db.otpStore[email];
  if (!record || record.otp !== otp || Date.now() > record.expiresAt)
    return res.status(400).json({ error: 'Invalid or expired OTP.' });
  const user = db.users.find(u => u.email === email);
  user.password = await bcrypt.hash(newPassword, 10);
  delete db.otpStore[email];
  res.json({ message: 'Password reset successful. Please login.' });
});

// GET /api/auth/me
app.get('/api/auth/me', authMiddleware, (req, res) => {
  const user = db.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found.' });
  res.json({ id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role, createdAt: user.createdAt });
});

// ════════════════════════════════════════════════════
// BOOK ROUTES
// ════════════════════════════════════════════════════

// GET /api/books  (search + filter)
app.get('/api/books', (req, res) => {
  const { q, category, author, sort } = req.query;
  let results = [...db.books];

  if (q) {
    const query = q.toLowerCase();
    results = results.filter(b =>
      b.title.toLowerCase().includes(query) ||
      b.author.toLowerCase().includes(query) ||
      b.isbn.includes(query) ||
      b.language.toLowerCase().includes(query)
    );
  }
  if (category && category !== 'All') {
    results = results.filter(b => b.category === category);
  }
  if (author) {
    results = results.filter(b => b.author.toLowerCase().includes(author.toLowerCase()));
  }

  if (sort === 'rating') results.sort((a, b) => b.rating - a.rating);
  else if (sort === 'title') results.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === 'newest') results.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));

  res.json({ books: results, total: results.length });
});

// GET /api/books/:id
app.get('/api/books/:id', (req, res) => {
  const book = db.books.find(b => b.id === req.params.id);
  if (!book) return res.status(404).json({ error: 'Book not found.' });
  const currentlyIssued = db.transactions.filter(t => t.bookId === book.id && t.status === 'issued').length;
  res.json({ ...book, currentlyIssued });
});

// POST /api/books  (admin only)
app.post('/api/books', authMiddleware, adminOnly, (req, res) => {
  const { title, author, category, isbn, language, totalCopies, emoji, color } = req.body;
  if (!title || !author || !category) return res.status(400).json({ error: 'Title, author, category required.' });

  const newBook = {
    id: 'b' + uuidv4().split('-')[0],
    title, author,
    category: category || 'Fiction',
    isbn: isbn || '978-81-UNKNOWN',
    language: language || 'English',
    totalCopies: parseInt(totalCopies) || 1,
    availableCopies: parseInt(totalCopies) || 1,
    rating: 5.0,
    emoji: emoji || '📚',
    color: color || '#0d5c75',
    addedBy: req.user.id,
    addedAt: new Date()
  };
  db.books.push(newBook);
  res.status(201).json({ message: 'Book added successfully!', book: newBook });
});

// PUT /api/books/:id  (admin only)
app.put('/api/books/:id', authMiddleware, adminOnly, (req, res) => {
  const idx = db.books.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Book not found.' });
  const { title, author, category, isbn, language, totalCopies, emoji, color, rating } = req.body;
  db.books[idx] = {
    ...db.books[idx],
    ...(title && { title }),
    ...(author && { author }),
    ...(category && { category }),
    ...(isbn && { isbn }),
    ...(language && { language }),
    ...(totalCopies && { totalCopies: parseInt(totalCopies) }),
    ...(emoji && { emoji }),
    ...(color && { color }),
    ...(rating && { rating: parseFloat(rating) })
  };
  res.json({ message: 'Book updated!', book: db.books[idx] });
});

// DELETE /api/books/:id  (admin only)
app.delete('/api/books/:id', authMiddleware, adminOnly, (req, res) => {
  const issuedCheck = db.transactions.find(t => t.bookId === req.params.id && t.status === 'issued');
  if (issuedCheck) return res.status(400).json({ error: 'Cannot delete — book has active issues.' });
  const idx = db.books.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Book not found.' });
  db.books.splice(idx, 1);
  res.json({ message: 'Book deleted successfully.' });
});

// GET /api/categories
app.get('/api/categories', (req, res) => {
  const cats = ['All', 'Fiction', 'Science & Tech', 'Programming', 'Mythology & History',
    'Philosophy & Spirituality', 'Business & Self-Help', 'Poetry & Classics', 'Engineering', 'Novel', 'Science', 'History'];
  const counts = {};
  cats.forEach(c => { counts[c] = c === 'All' ? db.books.length : db.books.filter(b => b.category === c).length; });
  res.json({ categories: cats.map(name => ({ name, count: counts[name] })) });
});

// ════════════════════════════════════════════════════
// ISSUE & RETURN ROUTES
// ════════════════════════════════════════════════════

// POST /api/issue  — Issue a book
app.post('/api/issue', authMiddleware, (req, res) => {
  const { bookId, userId } = req.body;
  const targetUserId = req.user.role === 'admin' && userId ? userId : req.user.id;

  const book = db.books.find(b => b.id === bookId);
  if (!book) return res.status(404).json({ error: 'Book not found.' });
  if (book.availableCopies <= 0) return res.status(400).json({ error: 'No copies available right now.' });

  const alreadyIssued = db.transactions.find(t => t.bookId === bookId && t.userId === targetUserId && t.status === 'issued');
  if (alreadyIssued) return res.status(400).json({ error: 'You already have this book issued.' });

  const issueDate = new Date();
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + ISSUE_DAYS);

  const txn = {
    id: 'txn-' + uuidv4().split('-')[0],
    bookId,
    userId: targetUserId,
    issueDate,
    dueDate,
    returnDate: null,
    status: 'issued',
    fine: 0
  };

  db.transactions.push(txn);
  book.availableCopies--;

  res.status(201).json({
    message: `"${book.title}" issued successfully!`,
    transaction: enrichTransaction(txn)
  });
});

// POST /api/return  — Return a book
app.post('/api/return', authMiddleware, (req, res) => {
  const { transactionId } = req.body;
  const txn = db.transactions.find(t => t.id === transactionId);
  if (!txn) return res.status(404).json({ error: 'Transaction not found.' });
  if (txn.status === 'returned') return res.status(400).json({ error: 'Book already returned.' });
  if (req.user.role !== 'admin' && txn.userId !== req.user.id)
    return res.status(403).json({ error: 'Not authorized to return this transaction.' });

  const returnDate = new Date();
  const fine = calculateFine(txn.dueDate, returnDate);

  txn.returnDate = returnDate;
  txn.status = 'returned';
  txn.fine = fine;

  const book = db.books.find(b => b.id === txn.bookId);
  if (book) book.availableCopies++;

  res.json({
    message: `Book returned! ${fine > 0 ? `Fine: ₹${fine}` : 'No fine — on time!'}`,
    fine,
    transaction: enrichTransaction(txn)
  });
});

// GET /api/transactions  — All transactions (admin) or own (student)
app.get('/api/transactions', authMiddleware, (req, res) => {
  const { status, userId } = req.query;
  let txns = [...db.transactions];

  if (req.user.role !== 'admin') {
    txns = txns.filter(t => t.userId === req.user.id);
  } else if (userId) {
    txns = txns.filter(t => t.userId === userId);
  }

  if (status) txns = txns.filter(t => t.status === status);

  txns.sort((a, b) => new Date(b.issueDate) - new Date(a.issueDate));
  res.json({ transactions: txns.map(enrichTransaction), total: txns.length });
});

// GET /api/transactions/overdue — Overdue books
app.get('/api/transactions/overdue', authMiddleware, adminOnly, (req, res) => {
  const now = new Date();
  const overdue = db.transactions
    .filter(t => t.status === 'issued' && new Date(t.dueDate) < now)
    .map(enrichTransaction);
  res.json({ overdue, total: overdue.length });
});

// ════════════════════════════════════════════════════
// DASHBOARD ROUTES
// ════════════════════════════════════════════════════

// GET /api/dashboard  — Stats
app.get('/api/dashboard', authMiddleware, (req, res) => {
  const now = new Date();
  const totalBooks = db.books.length;
  const totalCopies = db.books.reduce((s, b) => s + b.totalCopies, 0);
  const availableCopies = db.books.reduce((s, b) => s + b.availableCopies, 0);
  const issuedCopies = totalCopies - availableCopies;
  const activeUsers = new Set(db.transactions.filter(t => t.status === 'issued').map(t => t.userId)).size;
  const overdueCount = db.transactions.filter(t => t.status === 'issued' && new Date(t.dueDate) < now).length;
  const totalFinesCollected = db.transactions.filter(t => t.status === 'returned').reduce((s, t) => s + t.fine, 0);
  const totalTransactions = db.transactions.length;

  const recentActivity = db.transactions
    .sort((a, b) => new Date(b.issueDate) - new Date(a.issueDate))
    .slice(0, 5)
    .map(enrichTransaction);

  const categoryBreakdown = {};
  db.books.forEach(b => {
    categoryBreakdown[b.category] = (categoryBreakdown[b.category] || 0) + 1;
  });

  res.json({
    stats: { totalBooks, totalCopies, availableCopies, issuedCopies, activeUsers, overdueCount, totalFinesCollected, totalTransactions },
    recentActivity,
    categoryBreakdown
  });
});

// ════════════════════════════════════════════════════
// USER MANAGEMENT (ADMIN)
// ════════════════════════════════════════════════════

// GET /api/users
app.get('/api/users', authMiddleware, adminOnly, (req, res) => {
  const users = db.users.map(u => ({
    id: u.id, name: u.name, email: u.email, phone: u.phone, role: u.role, createdAt: u.createdAt
  }));
  res.json({ users, total: users.length });
});

// DELETE /api/users/:id
app.delete('/api/users/:id', authMiddleware, adminOnly, (req, res) => {
  if (req.params.id === req.user.id) return res.status(400).json({ error: 'Cannot delete your own account.' });
  const idx = db.users.findIndex(u => u.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'User not found.' });
  db.users.splice(idx, 1);
  res.json({ message: 'User deleted.' });
});

// ─── 404 CATCH ───
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// ─── START SERVER ───
app.listen(PORT, () => {
  console.log(`\n🌊 The Book River Backend running at http://localhost:${PORT}`);
  console.log(`📖 Admin: admin@bookriver.in / admin123`);
  console.log(`🎓 Student: rahul@student.in / student123\n`);
});
