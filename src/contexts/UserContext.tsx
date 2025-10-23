import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

export interface User {
  id: string;
  name: string;
}

interface UserContextType {
  user: User | null;
  users: User[]; // Adicionado: lista de todos os usuários
  login: (name: string, password: string) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>(() => {
    // Para demonstração, vamos criar alguns usuários se não existirem.
    // Em uma aplicação real, isso viria de um banco de dados.
    const storedUsers = localStorage.getItem("users");
    if (storedUsers) return JSON.parse(storedUsers);
    return [
      { id: uuidv4(), name: "Alice" },
      { id: uuidv4(), name: "Bob" },
    ];
  });

  const [user, setUser] = useState<User | null>(() => { // Usuário logado
    const stored = localStorage.getItem("currentUser");
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const login = (name: string, _password: string) => {
    // Lógica de login simplificada: encontra o usuário pelo nome.
    const foundUser = users.find(u => u.name.toLowerCase() === name.toLowerCase());
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
    } else {
      // Em um app real, você não criaria um usuário no login.
      // Isso é apenas para facilitar o teste.
      const newUser = { id: uuidv4(), name };
      setUsers(prev => [...prev, newUser]);
      setUser(newUser);
      localStorage.setItem("currentUser", JSON.stringify(newUser));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <UserContext.Provider value={{ user, users, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within UserProvider");
  return context;
};
