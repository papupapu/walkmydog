'use client';

import { useColorScheme as useRNColorScheme } from 'react-native';
import { useEffect, useState, useRef } from 'react';

export function useColorScheme(): 'light' | 'dark' {
  const systemColorScheme = useRNColorScheme();
  const [colorScheme, setColorScheme] = useState<'light' | 'dark'>('light');
  const prevSystemSchemeRef = useRef<'light' | 'dark' | null>(null);

  useEffect(() => {
    if (systemColorScheme && systemColorScheme !== prevSystemSchemeRef.current) {
      prevSystemSchemeRef.current = systemColorScheme;
      setColorScheme(systemColorScheme);
      // Apply to document for CSS variables
      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(systemColorScheme);
    }
  }, [systemColorScheme]);

  return colorScheme;
}

export function useToggleColorScheme(): () => void {
  const colorScheme = useColorScheme();
  return () => {
    const newScheme = colorScheme === 'light' ? 'dark' : 'light';
    // In a real app, you'd persist this preference
    document.documentElement.classList.remove(colorScheme);
    document.documentElement.classList.add(newScheme);
  };
}