'use client';

import React, {
	createContext,
	useContext,
	useEffect,
	useState,
	type ReactNode,
} from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
	theme: Theme;
	toggleTheme: () => void;
	setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
	const [theme, setThemeState] = useState<Theme>('light');
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
		// Leer del localStorage o establecer 'light' por defecto
		const stored = localStorage.getItem('theme') as Theme | null;
		if (stored) {
			setThemeState(stored);
		} else {
			// Por defecto, establecer y guardar 'light' en localStorage
			setThemeState('light');
			localStorage.setItem('theme', 'light');
		}
	}, []);

	useEffect(() => {
		if (!mounted) return;

		const root = document.documentElement;
		if (theme === 'dark') {
			root.classList.add('dark');
		} else {
			root.classList.remove('dark');
		}
		localStorage.setItem('theme', theme);
	}, [theme, mounted]);

	const toggleTheme = () => {
		setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
	};

	const setTheme = (newTheme: Theme) => {
		setThemeState(newTheme);
	};

	const contextValue: ThemeContextType = {
		theme,
		toggleTheme,
		setTheme,
	};

	return React.createElement(
		ThemeContext.Provider,
		{ value: contextValue },
		children
	);
}

export function useTheme() {
	const context = useContext(ThemeContext);
	if (context === undefined) {
		throw new Error('useTheme must be used within a ThemeProvider');
	}
	return context;
}
