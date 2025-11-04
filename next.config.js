/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["www.sapotacorp.vn", "biddingpost-001-site4.btempurl.com"],
  },
  env:{
    NEXTAUTH_SECRET: process.env.NEXTAUTH_URL,
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/quote",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
