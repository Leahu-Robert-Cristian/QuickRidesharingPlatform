import { create } from 'zustand';
import { jwtDecode } from 'jwt-decode';

const useAuthStore = create((set, get) => ({
  token: localStorage.getItem('jwt_token') || null,
  user: localStorage.getItem('user_info') ? JSON.parse(localStorage.getItem('user_info')) : null,
  isLoggedIn: !!localStorage.getItem('jwt_token'),

  login: (token) => {
    try {
      const decodedUser = jwtDecode(token);
      let role = "PASSENGER";

      if (decodedUser.role) role = decodedUser.role;
      else if (decodedUser.authorities?.[0]) role = typeof decodedUser.authorities[0] === 'string' ? decodedUser.authorities[0] : decodedUser.authorities[0].authority;
      role = role.replace('ROLE_', '');

      const name = decodedUser.name || decodedUser.sub.split('@')[0];

      const userInfo = { 
          email: decodedUser.sub,
          name: name, 
          role: role 
      };

      localStorage.setItem('jwt_token', token);
      localStorage.setItem('user_info', JSON.stringify(userInfo));
      
      set({ token: token, user: userInfo, isLoggedIn: true });
    } catch (error) {
      console.error("Eroare la decodarea token-ului:", error);
    }
  },

  logout: () => {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_info');
    set({ token: null, user: null, isLoggedIn: false });
  },

  updateUser: (updatedData) => {
    const currentUser = get().user;
    const newUser = { ...currentUser, ...updatedData };

    localStorage.setItem('user_info', JSON.stringify(newUser));
    set({ user: newUser });
  }
}));

export default useAuthStore;