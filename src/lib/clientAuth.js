const USERS_KEY = 'gazu_auth_users_v1';
const SESSION_KEY = 'gazu_auth_session_v1';
const USER_ORDERS_KEY = 'gazu_auth_orders_v1';
const GUEST_ORDERS_KEY = 'gazu_guest_orders_v1';

export const DEMO_MEMBER = {
  email: 'member@gazu.store',
  name: 'Sidharth Sharma',
  password: 'Password123',
};

const SEED_ORDERS_FOR_DEMO = [
  {
    id: 'GZU-20489',
    date: '2026-12-19',
    items: 'Olive Belted Leather Trench (M)',
    total: 3899,
    status: 'Dispatched · Arriving within 48 hours',
  },
  {
    id: 'GZU-20472',
    date: '2026-12-11',
    items: 'Noir Twill Overshirt (L ×1)',
    total: 1899,
    status: 'Delivered · Signed at reception',
  },
];

function safeReadJson(key, fallback) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteJson(key, value) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode restrictions cleanly.
  }
}

function safeRemove(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage restrictions cleanly.
  }
}

function fallbackDigestHex(input) {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}

async function hashPassword(email, password) {
  const normalized = `${email.trim().toLowerCase()}::gazu-salt-v1::${password}`;
  try {
    if (typeof window !== 'undefined' && window.crypto?.subtle && typeof TextEncoder !== 'undefined') {
      const encoded = new TextEncoder().encode(normalized);
      const buffer = await window.crypto.subtle.digest('SHA-256', encoded);
      return Array.from(new Uint8Array(buffer))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // Fallback below if Web Crypto is unavailable.
  }
  return `fb-${fallbackDigestHex(normalized)}`;
}

function ensureSeededStore() {
  const users = safeReadJson(USERS_KEY, null);
  const seededOrdersMap = safeReadJson(USER_ORDERS_KEY, null);

  if (!Array.isArray(users) || users.length === 0) {
    const defaultUser = {
      id: 'usr_demo_member',
      name: DEMO_MEMBER.name,
      email: DEMO_MEMBER.email,
      passwordHash: null,
      createdAt: '2026-12-01T09:00:00.000Z',
    };
    safeWriteJson(USERS_KEY, [defaultUser]);
    if (!seededOrdersMap || !seededOrdersMap[defaultUser.id]) {
      safeWriteJson(USER_ORDERS_KEY, {
        ...(seededOrdersMap || {}),
        [defaultUser.id]: SEED_ORDERS_FOR_DEMO,
      });
    }
    return [defaultUser];
  }

  return users;
}

export function getActiveAuthState() {
  ensureSeededStore();
  const session = safeReadJson(SESSION_KEY, null);
  if (!session || !session.user?.id) {
    return { user: null, orders: [] };
  }
  const users = safeReadJson(USERS_KEY, []);
  const matched = users.find((u) => u.id === session.user.id);
  if (!matched) {
    safeRemove(SESSION_KEY);
    return { user: null, orders: [] };
  }
  const ordersMap = safeReadJson(USER_ORDERS_KEY, {});
  const orders = Array.isArray(ordersMap[matched.id]) ? ordersMap[matched.id] : [];
  return {
    user: { id: matched.id, name: matched.name, email: matched.email, createdAt: matched.createdAt },
    orders,
  };
}

export async function signUpMember({ name, email, password, confirmPassword }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const rawPassword = String(password || '');

  if (cleanName.length < 2) {
    return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (rawPassword.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters long.' };
  }
  if (confirmPassword !== undefined && rawPassword !== String(confirmPassword)) {
    return { ok: false, error: 'Passwords do not match.' };
  }

  const users = ensureSeededStore();
  if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
    return { ok: false, error: 'An account with this email already exists. Sign in instead.' };
  }

  const passwordHash = await hashPassword(cleanEmail, rawPassword);
  const newUser = {
    id: `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    email: cleanEmail,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  safeWriteJson(USERS_KEY, [...users, newUser]);

  const ordersMap = safeReadJson(USER_ORDERS_KEY, {});
  safeWriteJson(USER_ORDERS_KEY, { ...ordersMap, [newUser.id]: [] });

  const session = {
    token: `gazu_tok_${Math.random().toString(36).slice(2)}`,
    signedInAt: new Date().toISOString(),
    user: { id: newUser.id, name: newUser.name, email: newUser.email, createdAt: newUser.createdAt },
  };
  safeWriteJson(SESSION_KEY, session);

  return { ok: true, user: session.user, orders: [] };
}

export async function signInMember({ email, password }) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const rawPassword = String(password || '');

  if (!cleanEmail || !rawPassword) {
    return { ok: false, error: 'Please enter both your email address and password.' };
  }

  const users = ensureSeededStore();
  const userIndex = users.findIndex((u) => u.email.toLowerCase() === cleanEmail);
  if (userIndex === -1) {
    return { ok: false, error: 'No account found for that email. Switch to Create Account.' };
  }

  const user = users[userIndex];
  const candidateHash = await hashPassword(cleanEmail, rawPassword);

  if (user.email === DEMO_MEMBER.email && user.passwordHash === null) {
    const demoExpectedHash = await hashPassword(DEMO_MEMBER.email, DEMO_MEMBER.password);
    users[userIndex] = { ...user, passwordHash: demoExpectedHash };
    safeWriteJson(USERS_KEY, users);
    if (candidateHash !== demoExpectedHash) {
      return { ok: false, error: 'Incorrect password. Use "Fill Demo Account" or sign up.' };
    }
  } else if (user.passwordHash !== candidateHash) {
    return { ok: false, error: 'Incorrect email or password.' };
  }

  const ordersMap = safeReadJson(USER_ORDERS_KEY, {});
  const orders = Array.isArray(ordersMap[user.id]) ? ordersMap[user.id] : [];

  const session = {
    token: `gazu_tok_${Math.random().toString(36).slice(2)}`,
    signedInAt: new Date().toISOString(),
    user: { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt },
  };
  safeWriteJson(SESSION_KEY, session);

  return {
    ok: true,
    user: { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt },
    orders,
  };
}

export function signOutMember() {
  safeRemove(SESSION_KEY);
}

export function saveMemberOrder(order) {
  const { user } = getActiveAuthState();
  const guestOrders = safeReadJson(GUEST_ORDERS_KEY, []);
  safeWriteJson(
    GUEST_ORDERS_KEY,
    [order, ...guestOrders.filter((o) => o.id !== order.id)].slice(0, 30)
  );

  if (!user) return null;

  const ordersMap = safeReadJson(USER_ORDERS_KEY, {});
  const existing = Array.isArray(ordersMap[user.id]) ? ordersMap[user.id] : [];
  const nextOrders = [order, ...existing.filter((o) => o.id !== order.id)];
  safeWriteJson(USER_ORDERS_KEY, { ...ordersMap, [user.id]: nextOrders });
  return nextOrders;
}

export function lookupOrderById(orderId) {
  const cleanId = String(orderId || '').trim().toUpperCase();
  if (!cleanId) return null;

  const ordersMap = safeReadJson(USER_ORDERS_KEY, {});
  for (const list of Object.values(ordersMap)) {
    if (Array.isArray(list)) {
      const hit = list.find((o) => o.id?.toUpperCase() === cleanId);
      if (hit) return hit;
    }
  }

  const guestOrders = safeReadJson(GUEST_ORDERS_KEY, []);
  return guestOrders.find((o) => o.id?.toUpperCase() === cleanId) || null;
}
