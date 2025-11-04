/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'xzswzeiiyexdtbqiayri.supabase.co'
            }
        ]
    }
};

export default nextConfig;
