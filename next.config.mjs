/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  //https://images.unsplash.com/photo-1614729939124-032f0b56c9ce

  reactCompiler: true,
   images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '**',
        search: '',
      },
    ],
  },
};

export default nextConfig;
