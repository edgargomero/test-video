// Paleta de colores para Ecosistema Startup
export const COLORS = {
	// Colores principales
	orange: '#FF6600',
	black: '#222222',
	white: '#FFFFFF',

	// Variantes
	orangeLight: '#FF8533',
	orangeDark: '#CC5200',
	grayLight: '#F5F5F5',
	grayMedium: '#888888',
	grayDark: '#444444',

	// Fondos
	backgroundDark: '#1A1A1A',
	backgroundLight: '#FAFAFA',

	// Acentos
	success: '#22C55E',
	warning: '#F59E0B',
	error: '#EF4444',
} as const;

export type ColorKey = keyof typeof COLORS;
