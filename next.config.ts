import type { NextConfig } from 'next';

type WebpackConfig = { module?: { rules?: unknown[] } };

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // `.wgsl` files import as vgpu ShaderSource modules, under Turbopack (the default) and webpack.
  turbopack: {
    rules: {
      '*.wgsl': {
        loaders: ['@vgpu/wgsl/loader-webpack'],
        as: '*.js',
      },
    },
  },
  webpack(config: WebpackConfig) {
    config.module ??= {};
    config.module.rules ??= [];
    config.module.rules.push({ test: /\.wgsl$/, loader: '@vgpu/wgsl/loader-webpack' });
    return config;
  },
  async redirects() {
    return [{ source: '/resume', destination: '/resume-ryan-valencia.pdf', permanent: false }];
  },
};

export default nextConfig;
