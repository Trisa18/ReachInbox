/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'lh3.googleusercontent.com',
      'your-backend.railway.app'
    ],
  },
  transpilePackages: ['@reachinbox/types'],
};
export default nextConfig;
