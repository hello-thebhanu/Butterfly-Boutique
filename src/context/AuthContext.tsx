"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CustomerProfile, CustomerAddress } from "@/types";
import { getStoredProfile, saveStoredProfile } from "@/lib/store";

interface AuthContextType {
  user: CustomerProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginWithGoogle: (customEmail?: string, customName?: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updated: Partial<CustomerProfile>) => void;
  saveAddress: (address: CustomerAddress) => void;
  isProfileComplete: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<CustomerProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = getStoredProfile();
    setUser(stored);
    setIsLoading(false);
  }, []);

  const loginWithGoogle = async (customEmail?: string, customName?: string) => {
    setIsLoading(true);
    // Simulates standard Google OAuth handshake
    const googleUser: CustomerProfile = {
      id: `usr_${Date.now()}`,
      email: customEmail || "priya.sharma@gmail.com",
      fullName: customName || "Priya Sharma",
      avatarUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      primaryPhone: "9876543210",
      alternativePhone1: "",
      alternativePhone2: "",
      address: {
        houseFlat: "Flat 302, Sai Residency",
        street: "Beach Road, MVP Colony",
        area: "MVP Colony Sector 4",
        cityTownVillage: "Visakhapatnam",
        district: "Visakhapatnam",
        state: "Andhra Pradesh",
        pincode: "530017",
        landmark: "Near AS Raja Grounds",
      },
    };

    // If an existing user was already stored with customized fields, keep them
    const existing = getStoredProfile();
    const finalProfile = existing && existing.email === googleUser.email ? existing : googleUser;

    setUser(finalProfile);
    saveStoredProfile(finalProfile);
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    saveStoredProfile(null);
  };

  const updateProfile = (updated: Partial<CustomerProfile>) => {
    if (!user) return;
    const newProfile = { ...user, ...updated };
    setUser(newProfile);
    saveStoredProfile(newProfile);
  };

  const saveAddress = (address: CustomerAddress) => {
    if (!user) return;
    const newProfile = { ...user, address };
    setUser(newProfile);
    saveStoredProfile(newProfile);
  };

  const isProfileComplete = Boolean(
    user &&
      user.fullName &&
      user.primaryPhone &&
      user.primaryPhone.length >= 10 &&
      user.address &&
      user.address.houseFlat &&
      user.address.district &&
      user.address.pincode
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        loginWithGoogle,
        logout,
        updateProfile,
        saveAddress,
        isProfileComplete,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
