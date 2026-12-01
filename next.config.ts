import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Hai root layout (trang công khai theo ngôn ngữ + khu quản trị) → cần 404 toàn cục riêng: app/global-not-found.tsx
    globalNotFound: true,
  },
};

export default nextConfig;
