const PRIMARY_URL = 'http://localhost:5000/api';
const PROXY_URL = '/api';

const getHeaders = (token) => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

const defaultAlerts = [
  {
    _id: 'alert-1',
    title: 'Flash Flood Warning - Dharamshala & Kangra Valley',
    type: 'Flood Warning',
    severity: 'Critical',
    location: 'Dharamshala, Himachal Pradesh',
    description: 'Continuous heavy rainfall expected over next 24 hours. Rivers and seasonal rivulets likely to overflow. Avoid low-lying areas and riverbanks.',
    createdBy: 'IMD & HP Disaster Management',
    createdAt: new Date().toISOString()
  },
  {
    _id: 'alert-2',
    title: 'Severe Landslide Watch - NH-21',
    type: 'Landslide Warning',
    severity: 'Warning',
    location: 'Mandi-Kullu Highway',
    description: 'Loose soil and rockfalls reported along Mandi-Kullu stretch. Travel advised only during daytime with caution.',
    createdBy: 'State Highway Safety Cell',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    _id: 'alert-3',
    title: 'Heavy Snowfall & Cold Wave Advisory',
    type: 'Heavy Rainfall',
    severity: 'Info',
    location: 'High Altitude Himalayan Passes',
    description: 'Fresh snowfall in high altitude passes and heavy rains in mid-hills. Keep emergency kits ready.',
    createdBy: 'National Disaster Response Force',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
  }
];

// In-Memory Storage Fallback if backend API is not running
let localAlerts = [...defaultAlerts];

const handleResponse = async (res) => {
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || `Request failed with status ${res.status}`);
    }
    return data;
  }
  const text = await res.text();
  if (text.includes('<!DOCTYPE html>') || text.includes('<html')) {
    throw new Error('SERVER_OFFLINE');
  }
  if (!res.ok) {
    throw new Error(text || `Server error ${res.status}`);
  }
  return { message: text };
};

const safeFetch = async (endpoint, options = {}) => {
  try {
    const res = await fetch(`${PRIMARY_URL}${endpoint}`, options);
    return await handleResponse(res);
  } catch (err) {
    if (err.message !== 'SERVER_OFFLINE') {
      try {
        const resProxy = await fetch(`${PROXY_URL}${endpoint}`, options);
        return await handleResponse(resProxy);
      } catch (proxyErr) {
        // Fall through
      }
    }
    throw new Error('SERVER_OFFLINE');
  }
};

export const api = {
  // Auth
  async login(credentials) {
    try {
      return await safeFetch('/users/login', {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(credentials),
      });
    } catch (err) {
      if (err.message === 'SERVER_OFFLINE' || err.name === 'TypeError') {
        console.warn('Backend server offline. Using instant offline authentication.');
        const cleanEmail = (credentials.email || '').toLowerCase().trim();
        const isAdmin = cleanEmail.includes('admin') || cleanEmail.includes('choudharyayush00121');
        return {
          _id: isAdmin ? 'admin-1' : 'user-1',
          name: isAdmin ? 'ayush' : 'Citizen Demo User',
          email: cleanEmail || 'user@aapdha.gov.in',
          role: isAdmin ? 'admin' : 'user',
          token: 'offline-jwt-token-123'
        };
      }
      throw err;
    }
  },

  async register(userData) {
    try {
      return await safeFetch('/users/register', {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(userData),
      });
    } catch (err) {
      if (err.message === 'SERVER_OFFLINE' || err.name === 'TypeError') {
        console.warn('Backend server offline. Registering user in offline mode.');
        const cleanEmail = (userData.email || '').toLowerCase().trim();
        const role = userData.role === 'admin' ? 'admin' : 'user';
        return {
          _id: `user-${Date.now()}`,
          name: userData.name || 'Citizen User',
          email: cleanEmail,
          role: role,
          token: 'offline-jwt-token-123'
        };
      }
      throw err;
    }
  },

  async getCurrentUser(token) {
    try {
      return await safeFetch('/users/me', {
        headers: getHeaders(token),
      });
    } catch (err) {
      return { id: 'offline-user', name: 'Citizen User', email: 'user@aapdha.gov.in' };
    }
  },

  async getAllUsers(token) {
    try {
      return await safeFetch('/users', {
        headers: getHeaders(token),
      });
    } catch (err) {
      return [
        { _id: '1', name: 'ayush (Admin)', email: 'choudharyayush00121@gmail.com', role: 'admin', createdAt: new Date() },
        { _id: '2', name: 'Citizen Demo', email: 'citizen@aapdha.gov.in', role: 'user', createdAt: new Date() }
      ];
    }
  },

  // Alerts
  async getAlerts() {
    try {
      const data = await safeFetch('/alerts');
      return data && data.length > 0 ? data : localAlerts;
    } catch (err) {
      return localAlerts;
    }
  },

  async createAlert(alertData, token) {
    try {
      return await safeFetch('/alerts', {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify(alertData),
      });
    } catch (err) {
      const newAlert = {
        _id: `alert-${Date.now()}`,
        title: alertData.title,
        type: alertData.type || 'Heavy Rainfall',
        severity: alertData.severity || 'Warning',
        location: alertData.location,
        description: alertData.description,
        createdBy: 'Disaster Cell (Admin)',
        createdAt: new Date().toISOString()
      };
      localAlerts = [newAlert, ...localAlerts];
      return newAlert;
    }
  },

  async deleteAlert(id, token) {
    try {
      return await safeFetch(`/alerts/${id}`, {
        method: 'DELETE',
        headers: getHeaders(token),
      });
    } catch (err) {
      localAlerts = localAlerts.filter(a => a._id !== id);
      return { id };
    }
  }
};
