/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	// Removido: output: 'export' - incompatible con Server Actions en Vercel
	images: {
		unoptimized: false, // Vercel optimiza imágenes automáticamente
	},
	experimental: {
		serverActions: {
			allowedOrigins: ['*'],
		},
	},
};

export default nextConfig;
