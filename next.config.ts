import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export HTML/CSS/JS so the complete app is bundled inside the APK.
  // No hosted website or remote WebView URL is required.
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
