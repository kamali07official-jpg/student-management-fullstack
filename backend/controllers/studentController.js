const db = require('../config/db');

function validate(b) {
  const e = [];
  if (!b.roll_no || !String(b.roll_no).trim()) e.push('Roll number is required');
  if (!b.name || String(b.name).trim().length < 2) e.push('Name must be at least 2 characters');
  if (!b.email || !/^\S+@\S+\.\S+$/.test(b.email)) e.push('Enter a valid email');
  if (!b.phone || !/^\d{10}$/.test(String(b.phone))) e.push('Phone must be 10 digits');
  if (!b.department || !String(b.department).trim()) e.push('Department is required');
  if (![1, 2, 3, 4].includes(Number(b.year))) e.push('Year must be 1, 2, 3 or 4');
  return e;
}
const pick = (b) => [b.roll_no.trim(), b.name.trim(), b.email.trim(), String(b.phone), b.department.trim(), Number(b.year), (b.city || '').trim() || null];

const wrap = (fn) => async (req, res) => {
  try { await fn(req, res); }
  catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ success: false, message: 'Roll number or email already exists' });
    console.error(e);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.register = wrap(async (req, res) => {
  const errors = validate(req.body);
  if (errors.length) return res.status(400).json({ success: false, message: 'Please fix these details', errors });
  const [r] = await db.query('INSERT INTO students (roll_no,name,email,phone,department,year,city) VALUES (?,?,?,?,?,?,?)', pick(req.body));
  const [rows] = await db.query('SELECT * FROM students WHERE id=?', [r.insertId]);
  res.status(201).json({ success: true, message: 'Student registered', data: rows[0] });
});

// Search + filter + sort in one endpoint: GET /api/students?q=&department=&year=&sort=
exports.getAll = wrap(async (req, res) => {
  const { q = '', department = '', year = '', sort = 'newest' } = req.query;
  const where = [], params = [];
  if (q.trim()) { where.push('(name LIKE ? OR roll_no LIKE ? OR email LIKE ? OR city LIKE ?)'); params.push(...Array(4).fill(`%${q.trim()}%`)); }
  if (department) { where.push('department = ?'); params.push(department); }
  if (year) { where.push('year = ?'); params.push(Number(year)); }
  const order = { newest: 'id DESC', oldest: 'id ASC', name: 'name ASC', year: 'year ASC, name ASC' }[sort] || 'id DESC';
  const [rows] = await db.query(`SELECT * FROM students ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY ${order}`, params);
  res.json({ success: true, count: rows.length, data: rows });
});

exports.getOne = wrap(async (req, res) => {
  const [rows] = await db.query('SELECT * FROM students WHERE id=?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ success: false, message: 'Student not found' });
  res.json({ success: true, data: rows[0] });
});

exports.update = wrap(async (req, res) => {
  const errors = validate(req.body);
  if (errors.length) return res.status(400).json({ success: false, message: 'Please fix these details', errors });
  const [r] = await db.query('UPDATE students SET roll_no=?,name=?,email=?,phone=?,department=?,year=?,city=? WHERE id=?', [...pick(req.body), req.params.id]);
  if (!r.affectedRows) return res.status(404).json({ success: false, message: 'Student not found' });
  const [rows] = await db.query('SELECT * FROM students WHERE id=?', [req.params.id]);
  res.json({ success: true, message: 'Student updated', data: rows[0] });
});

exports.remove = wrap(async (req, res) => {
  const [r] = await db.query('DELETE FROM students WHERE id=?', [req.params.id]);
  if (!r.affectedRows) return res.status(404).json({ success: false, message: 'Student not found' });
  res.json({ success: true, message: 'Student deleted' });
});

exports.stats = wrap(async (req, res) => {
  const [[{ total, cities }]] = await db.query('SELECT COUNT(*) AS total, COUNT(DISTINCT city) AS cities FROM students');
  const [byDepartment] = await db.query('SELECT department, COUNT(*) AS count FROM students GROUP BY department ORDER BY count DESC');
  const [byYear] = await db.query('SELECT year, COUNT(*) AS count FROM students GROUP BY year ORDER BY year');
  const [recent] = await db.query('SELECT id,name,roll_no,department,year,city FROM students ORDER BY id DESC LIMIT 5');
  res.json({ success: true, data: { total, cities, byDepartment, byYear, recent } });
});

exports.health = wrap(async (req, res) => {
  await db.query('SELECT 1');
  res.json({ success: true, status: 'ok', database: 'connected' });
});
