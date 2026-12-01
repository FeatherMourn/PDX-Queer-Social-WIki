import { createMDX } from 'fumadocs-mdx/next';

const isProd = process.env.NODE_ENV === 'production';
const withMDX = createMDX();

export default withMDX({
  output: 'export',
  basePath: isProd ? '/PDX-Queer-Social-WIki' : '',
  assetPrefix: isProd ? '/PDX-Queer-Social-WIki/' : '',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
});
