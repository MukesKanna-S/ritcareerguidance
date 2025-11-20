/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['supabase.co', 'img.clerk.com', 'images.unsplash.com'],
  },
  experimental: {
    serverActions: true,
  },
}

export default nextConfig

