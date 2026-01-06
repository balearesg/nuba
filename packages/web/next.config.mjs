/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    // VITAL: Genera una versión mínima para producción (ahorra mucha RAM)
    output: 'standalone', 
    images: {
        unoptimized: true, 
    },
    experimental: {
        serverActions: {
            // Reemplaza '*' por tu dominio real en producción para mayor seguridad
            allowedOrigins: ['*'],
        },
    },
};

export default nextConfig;