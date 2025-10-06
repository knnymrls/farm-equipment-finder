'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { FarmProfile } from '@/lib/farmProfile';

interface FarmProfileContextType {
  profile: FarmProfile | null;
  profileId: string | null;
  setProfile: (profile: FarmProfile) => void;
  clearProfile: () => void;
  isLoading: boolean;
}

const FarmProfileContext = createContext<FarmProfileContextType | undefined>(undefined);

export function FarmProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<FarmProfile | null>(null);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load profile from localStorage on mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedProfileId = localStorage.getItem('farmProfileId');
        const storedProfile = localStorage.getItem('farmProfile');

        if (storedProfileId && storedProfile) {
          setProfileId(storedProfileId);
          setProfileState(JSON.parse(storedProfile));
        }
      } catch (error) {
        console.error('Error loading farm profile:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, []);

  const setProfile = (newProfile: FarmProfile) => {
    setProfileState(newProfile);
    setProfileId(newProfile.id);

    // Save to localStorage
    localStorage.setItem('farmProfileId', newProfile.id);
    localStorage.setItem('farmProfile', JSON.stringify(newProfile));
  };

  const clearProfile = () => {
    setProfileState(null);
    setProfileId(null);
    localStorage.removeItem('farmProfileId');
    localStorage.removeItem('farmProfile');
  };

  return (
    <FarmProfileContext.Provider
      value={{
        profile,
        profileId,
        setProfile,
        clearProfile,
        isLoading,
      }}
    >
      {children}
    </FarmProfileContext.Provider>
  );
}

export function useFarmProfile() {
  const context = useContext(FarmProfileContext);
  if (context === undefined) {
    throw new Error('useFarmProfile must be used within a FarmProfileProvider');
  }
  return context;
}
