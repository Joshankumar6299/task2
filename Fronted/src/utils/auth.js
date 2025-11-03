// mock authentication logic using localStorage
export function loginMock({ email, password, role }) {
    if (!email) return null;
    const user = { id: Date.now(), name: email.split('@')[0], email, role };
    const token = btoa(JSON.stringify(user));
    localStorage.setItem('joineazy_user', JSON.stringify(user));
    localStorage.setItem('joineazy_token', token);
    return user;
  }
  
  export function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem('joineazy_user')) || null;
    } catch { return null; }
  }
  
  export function logout() {
    localStorage.removeItem('joineazy_user');
    localStorage.removeItem('joineazy_token');
  }
  