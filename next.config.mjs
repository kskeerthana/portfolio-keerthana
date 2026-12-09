/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/about', destination: '/#experience', permanent: false },
      { source: '/projects', destination: '/#projects', permanent: false },
      { source: '/skills', destination: '/', permanent: false },
    ];
  },
};

export default nextConfig;
