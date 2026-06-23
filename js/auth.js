/* ============================================
   DONGPENG PRODUCT SHOWCASE · AUTH
   登录认证 + 会话管理
   ============================================ */

const AuthStore = {
  _key: 'dp_showcase_auth',
  _usersKey: 'dp_showcase_users',
  _users: null,

  init() {
    const raw = localStorage.getItem(this._usersKey);
    this._users = raw ? JSON.parse(raw) : [
      { email: 'admin@dongpeng.com', password: 'dp2026', name: '管理员', role: 'admin' },
      { email: 'designer@dongpeng.com', password: 'dp2026', name: '陈设计师', role: 'designer' },
    ];
  },

  getSession() {
    const raw = localStorage.getItem(this._key);
    return raw ? JSON.parse(raw) : null;
  },

  saveSession(user) {
    localStorage.setItem(this._key, JSON.stringify({
      email: user.email,
      name: user.name,
      role: user.role,
      loginAt: new Date().toISOString()
    }));
  },

  clearSession() {
    localStorage.removeItem(this._key);
  },

  login(email, password) {
    this.init();
    const user = this._users.find(u => u.email === email && u.password === password);
    if (!user) return { ok: false, error: '邮箱或密码错误，请重试' };
    this.saveSession(user);
    return { ok: true, user };
  },

  guestLogin() {
    this.saveSession({ email: 'guest', name: '访客', role: 'guest' });
    return { ok: true, user: { email: 'guest', name: '访客', role: 'guest' } };
  }
};

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  const errEl = document.getElementById('authError');

  const result = AuthStore.login(email, password);
  if (!result.ok) {
    errEl.textContent = result.error;
    errEl.classList.add('show');
    return false;
  }

  showApp(result.user);
  return false;
}

function handleGuestLogin() {
  const result = AuthStore.guestLogin();
  showApp(result.user);
}

function handleLogout() {
  AuthStore.clearSession();
  document.getElementById('app').style.display = 'none';
  document.getElementById('authOverlay').classList.remove('hidden');
}

function checkAuth() {
  const session = AuthStore.getSession();
  if (session) {
    const user = { email: session.email, name: session.name, role: session.role };
    showApp(user);
    return true;
  }
  return false;
}

function showApp(user) {
  document.getElementById('authOverlay').classList.add('hidden');
  document.getElementById('app').style.display = 'block';
  document.getElementById('userDisplayName').textContent = user.name;
  document.getElementById('userDisplayRole').textContent =
    user.role === 'admin' ? '管理员' : user.role === 'designer' ? '设计师' : '访客';

  // Hide loading screen
  setTimeout(() => {
    document.getElementById('loadingScreen').classList.add('hidden');
  }, 400);
}
