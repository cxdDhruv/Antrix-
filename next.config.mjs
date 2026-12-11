/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/antrix-awm", destination: "/antrix-measure#awm", permanent: true }];
  },
};

export default nextConfig;
