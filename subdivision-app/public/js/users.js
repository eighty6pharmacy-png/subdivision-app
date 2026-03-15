// =============================================
// USERS STORE — shared between admin & resident
// Simulates a backend user database
// =============================================

const DEFAULT_USERS = [
  {
    id: 'u1',
    role: 'admin',
    email: 'admin@althesa.com',
    password: 'admin123',
    name: 'Admin User',
    initials: 'AU',
    color: '#2e7d5e'
  },
  {
    id: 'u2',
    role: 'resident',
    email: 'maria@email.com',
    password: 'maria123',
    name: 'Maria Santos',
    initials: 'MS',
    color: '#3aaa74',
    block: 'Block A',
    lot: 'Lot 5',
    phone: '0917-234-5678',
    status: 'active',
    monthlyDue: 1500,
    joinDate: 'Jan 2024',
    access: { portal: true, billing: true, incidents: true, appointments: true },
    payHistory: ['paid','paid','paid','late','paid','paid','paid','paid','late','paid','paid','paid'],
    balance: 0,
    gcash: '0917-234-5678'
  },
  {
    id: 'u3',
    role: 'resident',
    email: 'juan@email.com',
    password: 'juan123',
    name: 'Juan Dela Cruz',
    initials: 'JD',
    color: '#4a90d9',
    block: 'Block A',
    lot: 'Lot 4',
    phone: '0918-345-6789',
    status: 'active',
    monthlyDue: 1500,
    joinDate: 'Mar 2024',
    access: { portal: true, billing: true, incidents: true, appointments: true },
    payHistory: ['paid','late','overdue','paid','late','paid','overdue','late','paid','late','paid','none'],
    balance: 1500,
    gcash: ''
  },
  {
    id: 'u4',
    role: 'resident',
    email: 'mark@email.com',
    password: 'markjerry123',
    name: 'Mark Gonzales',
    initials: 'MG',
    color: '#7c5cbf',
    block: 'Block B',
    lot: 'Lot 2',
    phone: '0920-567-8901',
    status: 'active',
    monthlyDue: 1500,
    joinDate: 'Jun 2023',
    access: { portal: true, billing: true, incidents: true, appointments: true },
    payHistory: ['paid','paid','paid','paid','paid','paid','paid','paid','paid','paid','paid','paid'],
    balance: 0,
    gcash: '0920-567-8901'
  }
];

const UsersStore = {
  _key: 'vh_users',

  init() {
    if (!localStorage.getItem(this._key)) {
      localStorage.setItem(this._key, JSON.stringify(DEFAULT_USERS));
    }
  },

  getAll() {
    this.init();
    return JSON.parse(localStorage.getItem(this._key));
  },

  getById(id) {
    return this.getAll().find(u => u.id === id) || null;
  },

  getByEmail(email) {
    return this.getAll().find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  },

  save(users) {
    localStorage.setItem(this._key, JSON.stringify(users));
  },

  add(user) {
    const users = this.getAll();
    user.id = 'u' + Date.now();
    users.push(user);
    this.save(users);
    return user;
  },

  update(id, changes) {
    const users = this.getAll();
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return null;
    users[idx] = { ...users[idx], ...changes };
    this.save(users);
    return users[idx];
  },

  delete(id) {
    const users = this.getAll().filter(u => u.id !== id);
    this.save(users);
  },

  login(email, password, role) {
    const user = this.getByEmail(email);
    if (!user) return { ok: false, error: 'No account found with that email.' };
    if (user.password !== password) return { ok: false, error: 'Incorrect password.' };
    if (user.role !== role) return { ok: false, error: `This account is not a ${role} account.` };
    if (user.role === 'resident' && user.status === 'inactive') return { ok: false, error: 'Your account has been deactivated. Contact the management office.' };
    if (user.role === 'resident' && user.status === 'pending') return { ok: false, error: 'Your account is pending approval. Please wait for admin confirmation.' };
    if (user.role === 'resident' && user.access && !user.access.portal) return { ok: false, error: 'Portal access has been disabled for your account.' };
    sessionStorage.setItem('vh_current_user', JSON.stringify(user));
    return { ok: true, user };
  },

  logout() {
    sessionStorage.removeItem('vh_current_user');
  },

  currentUser() {
    const d = sessionStorage.getItem('vh_current_user');
    return d ? JSON.parse(d) : null;
  },

  requireAuth(role) {
    const user = this.currentUser();
    if (!user) { window.location.href = '/login'; return null; }
    if (role && user.role !== role) {
      window.location.href = user.role === 'admin' ? '/admin/dashboard' : '/resident/dashboard';
      return null;
    }
    return user;
  }
};