// Configuración de fuentes para Ecosistema Startup
export const FONTS = {
	heading: {
		family: 'Poppins, sans-serif',
		weights: {
			regular: 400,
			medium: 500,
			semibold: 600,
			bold: 700,
		},
	},
	body: {
		family: 'Roboto, sans-serif',
		weights: {
			regular: 400,
			medium: 500,
			bold: 700,
		},
	},
} as const;

// Tamaños de fuente responsivos (para 1920x1080)
export const FONT_SIZES = {
	xs: 18,
	sm: 24,
	md: 32,
	lg: 48,
	xl: 64,
	'2xl': 80,
	'3xl': 96,
	'4xl': 128,
} as const;
