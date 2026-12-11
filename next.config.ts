import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // خروجی استاتیک برای GitHub Pages
  basePath: '/portfolio', // نام ریپازیتوری شما
  images: {
    unoptimized: true, // بهینه‌سازی تصویر در حالت استاتیک غیرفعال می‌شود
  },
  // تنظیمات قبلی شما (اختیاری - اگر می‌خواهید نگه دارید)
  // cacheComponents: true,
  // partialPrefetching: true,
  // reactCompiler: true,
};

export default nextConfig;