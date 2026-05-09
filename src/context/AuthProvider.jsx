import { useEffect, useMemo, useState } from "react";
import { AuthContext } from "./AuthContext.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("bookstoreUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("bookstoreUser", JSON.stringify(user));
      return;
    }

    localStorage.removeItem("bookstoreUser");
  }, [user]);

  const value = useMemo(
    () => ({
      user,
      isLoggedIn: Boolean(user),
      login: (userInfo) => setUser(userInfo),
      logout: () => setUser(null),
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
