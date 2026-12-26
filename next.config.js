/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,
  // GitHub Pages 是纯静态托管，必须关闭服务端图片优化
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // 部署到 https://<user>.github.io/<repo>/ 时，通过 NEXT_PUBLIC_BASE_PATH=/<repo> 注入
  basePath: basePath || undefined,
};

module.exports = nextConfig;
