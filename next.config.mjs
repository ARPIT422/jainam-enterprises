/** Static export, same URL shape as the WordPress site (trailing slashes). */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
