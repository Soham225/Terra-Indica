import { useState } from "react";
import { createContext } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
  );

  const arr = JSON.parse(localStorage.getItem("users")) || [];

  function signUp(email, password, name) {
    if (arr.find((user) => user.email === email)) {
      return { success: false, error: "Email already exists" };
    }

    const newUser = { email, password, name };
    arr.push(newUser);
    localStorage.setItem("users", JSON.stringify(arr));

    localStorage.setItem("user", JSON.stringify(name));
    setUser(name);
    return { success: true };
  }

  function logIn(email, password) {
    const arr = JSON.parse(localStorage.getItem("users")) || [];
    const user = arr.find((u) => u.email === email && u.password === password);

    if (!user) {
      return { success: false, error: "Invalid Email or Password" };
    }

    localStorage.setItem("user", JSON.stringify(user.name));
    setUser(user.name);

    return { success: true };
  }

  function logOut() {
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ signUp, user, logOut, logIn }}>
      {children}
    </AuthContext.Provider>
  );
}
