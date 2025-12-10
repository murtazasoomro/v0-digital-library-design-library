/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // helpful for static hosting
  },
};

export default nextConfig;
