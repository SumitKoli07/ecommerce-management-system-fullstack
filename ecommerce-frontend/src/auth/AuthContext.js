import { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { getCart } from "../api/cartApi";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const storedToken = localStorage.getItem("token");

  const [token, setToken] = useState(storedToken);
  const [user, setUser] = useState(() => {
    try {
      return storedToken ? jwtDecode(storedToken) : null;
    } catch {
      localStorage.removeItem("token");
      return null;
    }
  });

  const [cartCount, setCartCount] = useState(0);

  // 🔹 Load cart count when user logs in
  useEffect(() => {
    if (!user?.userId) {
      setCartCount(0);
      return;
    }

    const loadCartCount = async () => {
      try {
        const cart = await getCart(user.userId);
        setCartCount(cart.totalItems || 0);
      } catch {
        setCartCount(0);
      }
    };

    loadCartCount();
  }, [user]);

  const login = (jwt) => {
    const decoded = jwtDecode(jwt);
    localStorage.setItem("token", jwt);
    setToken(jwt);
    setUser(decoded);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setCartCount(0);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        login,
        logout,
        isAuthenticated: Boolean(token),
        cartCount,
        setCartCount, // 🔥 exposed for cart updates
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
