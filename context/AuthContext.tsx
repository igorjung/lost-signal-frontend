/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { createContext, ReactNode, useContext, useEffect, useState } from "react";

import { AUTH_KEY } from "@/constants/localStorage";
import getAuthData from "@/helpers/getAuthData";
import { User } from "@/models/user";

interface AuthContextProps {
  userIsLoggedIn: boolean;
  user?: User;
  loading: boolean;
  signOut: () => void;
  signIn: (accessToken: string, userData: User) => void;
  updateLocalUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const authData = getAuthData();

    if (authData?.accessToken && authData?.user) {
      setIsLoggedIn(true);
      setUser(authData.user);
    }

    setLoading(false);
  }, []);

  const signOut = () => {
    localStorage.removeItem(AUTH_KEY);
    setIsLoggedIn(false);
    setUser(undefined);
  };

  const signIn = (accessToken: string, userData: User) => {
    const authData = {
      accessToken,
      user: userData,
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(authData));
    setIsLoggedIn(true);
    setUser(userData);
  };

  const updateLocalUser = (user: User) => {
    const prevAuthData = getAuthData();
    const authData = {
      accessToken: prevAuthData?.accessToken,
      user: user,
    };
    setUser(user);
    localStorage.setItem(AUTH_KEY, JSON.stringify(authData));
  };

  return (
    <AuthContext.Provider
      value={{
        userIsLoggedIn: isLoggedIn,
        loading,
        user,
        signOut,
        signIn,
        updateLocalUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within a AuthProvider");
  return context;
}
